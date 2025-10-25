const express = require('express');
const { body, param, query, validationResult } = require('express-validator');
const Announcement = require('../models/Announcement');

const router = express.Router();

// Validation middleware
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: 'error',
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

// @route   GET /api/announcements
// @desc    Get all announcements with filtering and pagination
// @access  Public
router.get('/', [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  query('semester').optional().isString().trim().withMessage('Semester must be a string'),
  query('academicYear').optional().isString().trim().withMessage('Academic year must be a string'),
  query('category').optional().isIn(['general', 'academic', 'exam', 'event', 'maintenance', 'emergency']).withMessage('Invalid category'),
  query('priority').optional().isIn(['low', 'medium', 'high', 'urgent']).withMessage('Invalid priority'),
  query('search').optional().isString().trim().withMessage('Search term must be a string'),
  query('sortBy').optional().isIn(['publishedAt', 'priority', 'views', 'likes']).withMessage('Invalid sort field'),
  query('sortOrder').optional().isIn(['asc', 'desc']).withMessage('Sort order must be asc or desc'),
  handleValidationErrors
], async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      semester,
      academicYear,
      category,
      priority,
      search,
      sortBy = 'publishedAt',
      sortOrder = 'desc'
    } = req.query;

    // Build filter object
    const filter = { isActive: true };

    if (semester) filter.semester = semester;
    if (academicYear) filter.academicYear = academicYear;
    if (category) filter.category = category;
    if (priority) filter.priority = priority;

    // Add search functionality
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'asc' ? 1 : -1;
    
    // Always prioritize pinned announcements
    if (sortBy === 'publishedAt') {
      sort.isPinned = -1;
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const announcements = await Announcement.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    // Get total count for pagination
    const total = await Announcement.countDocuments(filter);

    // Calculate pagination info
    const totalPages = Math.ceil(total / parseInt(limit));
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    res.json({
      status: 'success',
      data: {
        announcements,
        pagination: {
          currentPage: parseInt(page),
          totalPages,
          totalItems: total,
          itemsPerPage: parseInt(limit),
          hasNextPage,
          hasPrevPage
        }
      }
    });
  } catch (error) {
    console.error('Error fetching announcements:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch announcements'
    });
  }
});

// @route   GET /api/announcements/urgent
// @desc    Get urgent announcements
// @access  Public
router.get('/urgent', async (req, res) => {
  try {
    const urgentAnnouncements = await Announcement.getUrgent();
    
    res.json({
      status: 'success',
      data: {
        announcements: urgentAnnouncements,
        count: urgentAnnouncements.length
      }
    });
  } catch (error) {
    console.error('Error fetching urgent announcements:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch urgent announcements'
    });
  }
});

// @route   GET /api/announcements/semester/:semester/:academicYear
// @desc    Get announcements by semester and academic year
// @access  Public
router.get('/semester/:semester/:academicYear', [
  param('semester').isString().trim().withMessage('Semester must be a string'),
  param('academicYear').isString().trim().withMessage('Academic year must be a string'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { semester, academicYear } = req.params;
    
    const announcements = await Announcement.getBySemester(semester, academicYear);
    
    res.json({
      status: 'success',
      data: {
        announcements,
        count: announcements.length,
        semester,
        academicYear
      }
    });
  } catch (error) {
    console.error('Error fetching semester announcements:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch semester announcements'
    });
  }
});

// @route   GET /api/announcements/categories
// @desc    Get available categories and their counts
// @access  Public
router.get('/categories', async (req, res) => {
  try {
    const categories = await Announcement.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    res.json({
      status: 'success',
      data: {
        categories: categories.map(cat => ({
          name: cat._id,
          count: cat.count,
          icon: getCategoryIcon(cat._id)
        }))
      }
    });
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch categories'
    });
  }
});

// @route   GET /api/announcements/:id
// @desc    Get single announcement by ID
// @access  Public
router.get('/:id', [
  param('id').isMongoId().withMessage('Invalid announcement ID'),
  handleValidationErrors
], async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({
        status: 'error',
        message: 'Announcement not found'
      });
    }

    if (!announcement.isActive) {
      return res.status(404).json({
        status: 'error',
        message: 'Announcement is no longer active'
      });
    }

    // Increment view count
    await announcement.incrementViews();

    res.json({
      status: 'success',
      data: {
        announcement
      }
    });
  } catch (error) {
    console.error('Error fetching announcement:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch announcement'
    });
  }
});

// @route   POST /api/announcements/:id/like
// @desc    Like an announcement
// @access  Public
router.post('/:id/like', [
  param('id').isMongoId().withMessage('Invalid announcement ID'),
  handleValidationErrors
], async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({
        status: 'error',
        message: 'Announcement not found'
      });
    }

    if (!announcement.isActive) {
      return res.status(404).json({
        status: 'error',
        message: 'Announcement is no longer active'
      });
    }

    await announcement.addLike();

    res.json({
      status: 'success',
      message: 'Announcement liked successfully',
      data: {
        likes: announcement.likes
      }
    });
  } catch (error) {
    console.error('Error liking announcement:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to like announcement'
    });
  }
});

// @route   POST /api/announcements/:id/comment
// @desc    Add comment to announcement
// @access  Public
router.post('/:id/comment', [
  param('id').isMongoId().withMessage('Invalid announcement ID'),
  body('author').isString().trim().isLength({ min: 1, max: 100 }).withMessage('Author name is required and must be less than 100 characters'),
  body('content').isString().trim().isLength({ min: 1, max: 500 }).withMessage('Comment content is required and must be less than 500 characters'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { author, content } = req.body;
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({
        status: 'error',
        message: 'Announcement not found'
      });
    }

    if (!announcement.isActive) {
      return res.status(404).json({
        status: 'error',
        message: 'Announcement is no longer active'
      });
    }

    await announcement.addComment(author, content);

    res.json({
      status: 'success',
      message: 'Comment added successfully',
      data: {
        comments: announcement.comments
      }
    });
  } catch (error) {
    console.error('Error adding comment:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to add comment'
    });
  }
});

// @route   POST /api/announcements
// @desc    Create a new announcement
// @access  Public (in real app, this would be protected)
router.post('/', [
  body('title').isString().trim().isLength({ min: 1, max: 200 }).withMessage('Title is required and must be less than 200 characters'),
  body('content').isString().trim().isLength({ min: 1, max: 2000 }).withMessage('Content is required and must be less than 2000 characters'),
  body('author').isString().trim().isLength({ min: 1, max: 100 }).withMessage('Author is required and must be less than 100 characters'),
  body('priority').optional().isIn(['low', 'medium', 'high', 'urgent']).withMessage('Invalid priority'),
  body('category').optional().isIn(['general', 'academic', 'exam', 'event', 'maintenance', 'emergency']).withMessage('Invalid category'),
  body('semester').isString().trim().isLength({ min: 1 }).withMessage('Semester is required'),
  body('academicYear').isString().trim().isLength({ min: 1 }).withMessage('Academic year is required'),
  body('targetAudience').optional().isArray().withMessage('Target audience must be an array'),
  body('targetAudience.*').optional().isIn(['all', 'students', 'faculty', 'staff', 'specific-year', 'specific-major']).withMessage('Invalid target audience'),
  body('isPinned').optional().isBoolean().withMessage('isPinned must be a boolean'),
  body('expiresAt').optional().isISO8601().withMessage('Expiration date must be a valid date'),
  body('tags').optional().isArray().withMessage('Tags must be an array'),
  body('tags.*').optional().isString().trim().isLength({ max: 50 }).withMessage('Tag must be less than 50 characters'),
  handleValidationErrors
], async (req, res) => {
  try {
    const announcementData = {
      ...req.body,
      publishedAt: new Date()
    };

    const announcement = new Announcement(announcementData);
    await announcement.save();

    res.status(201).json({
      status: 'success',
      message: 'Announcement created successfully',
      data: {
        announcement
      }
    });
  } catch (error) {
    console.error('Error creating announcement:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to create announcement',
      error: error.message
    });
  }
});

// @route   PUT /api/announcements/:id
// @desc    Update an announcement
// @access  Public (in real app, this would be protected)
router.put('/:id', [
  param('id').isMongoId().withMessage('Invalid announcement ID'),
  body('title').optional().isString().trim().isLength({ min: 1, max: 200 }).withMessage('Title must be less than 200 characters'),
  body('content').optional().isString().trim().isLength({ min: 1, max: 2000 }).withMessage('Content must be less than 2000 characters'),
  body('author').optional().isString().trim().isLength({ min: 1, max: 100 }).withMessage('Author must be less than 100 characters'),
  body('priority').optional().isIn(['low', 'medium', 'high', 'urgent']).withMessage('Invalid priority'),
  body('category').optional().isIn(['general', 'academic', 'exam', 'event', 'maintenance', 'emergency']).withMessage('Invalid category'),
  body('semester').optional().isString().trim().isLength({ min: 1 }).withMessage('Semester is required'),
  body('academicYear').optional().isString().trim().isLength({ min: 1 }).withMessage('Academic year is required'),
  body('targetAudience').optional().isArray().withMessage('Target audience must be an array'),
  body('targetAudience.*').optional().isIn(['all', 'students', 'faculty', 'staff', 'specific-year', 'specific-major']).withMessage('Invalid target audience'),
  body('isActive').optional().isBoolean().withMessage('isActive must be a boolean'),
  body('isPinned').optional().isBoolean().withMessage('isPinned must be a boolean'),
  body('expiresAt').optional().isISO8601().withMessage('Expiration date must be a valid date'),
  body('tags').optional().isArray().withMessage('Tags must be an array'),
  body('tags.*').optional().isString().trim().isLength({ max: 50 }).withMessage('Tag must be less than 50 characters'),
  handleValidationErrors
], async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({
        status: 'error',
        message: 'Announcement not found'
      });
    }

    // Update fields
    Object.keys(req.body).forEach(key => {
      if (req.body[key] !== undefined) {
        announcement[key] = req.body[key];
      }
    });

    await announcement.save();

    res.json({
      status: 'success',
      message: 'Announcement updated successfully',
      data: {
        announcement
      }
    });
  } catch (error) {
    console.error('Error updating announcement:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to update announcement',
      error: error.message
    });
  }
});

// @route   DELETE /api/announcements/:id
// @desc    Delete an announcement
// @access  Public (in real app, this would be protected)
router.delete('/:id', [
  param('id').isMongoId().withMessage('Invalid announcement ID'),
  handleValidationErrors
], async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({
        status: 'error',
        message: 'Announcement not found'
      });
    }

    await Announcement.findByIdAndDelete(req.params.id);

    res.json({
      status: 'success',
      message: 'Announcement deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting announcement:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to delete announcement'
    });
  }
});

// @route   PATCH /api/announcements/:id/toggle-pin
// @desc    Toggle pin status of an announcement
// @access  Public (in real app, this would be protected)
router.patch('/:id/toggle-pin', [
  param('id').isMongoId().withMessage('Invalid announcement ID'),
  handleValidationErrors
], async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({
        status: 'error',
        message: 'Announcement not found'
      });
    }

    announcement.isPinned = !announcement.isPinned;
    await announcement.save();

    res.json({
      status: 'success',
      message: `Announcement ${announcement.isPinned ? 'pinned' : 'unpinned'} successfully`,
      data: {
        announcement
      }
    });
  } catch (error) {
    console.error('Error toggling pin status:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to toggle pin status'
    });
  }
});

// @route   PATCH /api/announcements/:id/toggle-active
// @desc    Toggle active status of an announcement
// @access  Public (in real app, this would be protected)
router.patch('/:id/toggle-active', [
  param('id').isMongoId().withMessage('Invalid announcement ID'),
  handleValidationErrors
], async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({
        status: 'error',
        message: 'Announcement not found'
      });
    }

    announcement.isActive = !announcement.isActive;
    await announcement.save();

    res.json({
      status: 'success',
      message: `Announcement ${announcement.isActive ? 'activated' : 'deactivated'} successfully`,
      data: {
        announcement
      }
    });
  } catch (error) {
    console.error('Error toggling active status:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to toggle active status'
    });
  }
});

// Helper function to get category icon
function getCategoryIcon(category) {
  const icons = {
    general: '📢',
    academic: '📚',
    exam: '📝',
    event: '🎉',
    maintenance: '🔧',
    emergency: '🚨'
  };
  return icons[category] || icons.general;
}

module.exports = router;
