const express = require('express');
const { body, param, query, validationResult } = require('express-validator');
const Quiz = require('../models/Quiz');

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

// @route   GET /api/quizzes
// @desc    Get all quizzes with filtering and pagination
// @access  Public
router.get('/', [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  query('courseCode').optional().isString().trim().withMessage('Course code must be a string'),
  query('semester').optional().isString().trim().withMessage('Semester must be a string'),
  query('academicYear').optional().isString().trim().withMessage('Academic year must be a string'),
  query('type').optional().isIn(['quiz', 'midterm', 'final', 'assignment', 'project']).withMessage('Invalid quiz type'),
  query('status').optional().isIn(['draft', 'published', 'active', 'completed', 'cancelled']).withMessage('Invalid status'),
  query('difficulty').optional().isIn(['easy', 'medium', 'hard']).withMessage('Invalid difficulty'),
  query('instructor').optional().isString().trim().withMessage('Instructor must be a string'),
  query('search').optional().isString().trim().withMessage('Search term must be a string'),
  query('sortBy').optional().isIn(['scheduledStart', 'title', 'totalPoints', 'difficulty']).withMessage('Invalid sort field'),
  query('sortOrder').optional().isIn(['asc', 'desc']).withMessage('Sort order must be asc or desc'),
  handleValidationErrors
], async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      courseCode,
      semester,
      academicYear,
      type,
      status,
      difficulty,
      instructor,
      search,
      sortBy = 'scheduledStart',
      sortOrder = 'asc'
    } = req.query;

    // Build filter object
    const filter = {};

    if (courseCode) filter.courseCode = courseCode.toUpperCase();
    if (semester) filter.semester = semester;
    if (academicYear) filter.academicYear = academicYear;
    if (type) filter.type = type;
    if (status) filter.status = status;
    if (difficulty) filter.difficulty = difficulty;
    if (instructor) filter.instructor = { $regex: instructor, $options: 'i' };

    // Add search functionality
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { course: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const quizzes = await Quiz.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    // Get total count for pagination
    const total = await Quiz.countDocuments(filter);

    // Calculate pagination info
    const totalPages = Math.ceil(total / parseInt(limit));
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    res.json({
      status: 'success',
      data: {
        quizzes,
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
    console.error('Error fetching quizzes:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch quizzes'
    });
  }
});

// @route   GET /api/quizzes/upcoming
// @desc    Get upcoming quizzes
// @access  Public
router.get('/upcoming', async (req, res) => {
  try {
    const upcomingQuizzes = await Quiz.getUpcoming();
    
    res.json({
      status: 'success',
      data: {
        quizzes: upcomingQuizzes,
        count: upcomingQuizzes.length
      }
    });
  } catch (error) {
    console.error('Error fetching upcoming quizzes:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch upcoming quizzes'
    });
  }
});

// @route   GET /api/quizzes/active
// @desc    Get currently active quizzes
// @access  Public
router.get('/active', async (req, res) => {
  try {
    const activeQuizzes = await Quiz.getActive();
    
    res.json({
      status: 'success',
      data: {
        quizzes: activeQuizzes,
        count: activeQuizzes.length
      }
    });
  } catch (error) {
    console.error('Error fetching active quizzes:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch active quizzes'
    });
  }
});

// @route   GET /api/quizzes/course/:courseCode/:semester/:academicYear
// @desc    Get quizzes by course, semester, and academic year
// @access  Public
router.get('/course/:courseCode/:semester/:academicYear', [
  param('courseCode').isString().trim().withMessage('Course code must be a string'),
  param('semester').isString().trim().withMessage('Semester must be a string'),
  param('academicYear').isString().trim().withMessage('Academic year must be a string'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { courseCode, semester, academicYear } = req.params;
    
    const quizzes = await Quiz.getByCourse(courseCode.toUpperCase(), semester, academicYear);
    
    res.json({
      status: 'success',
      data: {
        quizzes,
        count: quizzes.length,
        courseCode: courseCode.toUpperCase(),
        semester,
        academicYear
      }
    });
  } catch (error) {
    console.error('Error fetching course quizzes:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch course quizzes'
    });
  }
});

// @route   GET /api/quizzes/types
// @desc    Get available quiz types and their counts
// @access  Public
router.get('/types', async (req, res) => {
  try {
    const types = await Quiz.aggregate([
      { $group: { _id: '$type', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    res.json({
      status: 'success',
      data: {
        types: types.map(type => ({
          name: type._id,
          count: type.count,
          icon: getTypeIcon(type._id)
        }))
      }
    });
  } catch (error) {
    console.error('Error fetching quiz types:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch quiz types'
    });
  }
});

// @route   GET /api/quizzes/difficulties
// @desc    Get available difficulties and their counts
// @access  Public
router.get('/difficulties', async (req, res) => {
  try {
    const difficulties = await Quiz.aggregate([
      { $group: { _id: '$difficulty', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    res.json({
      status: 'success',
      data: {
        difficulties: difficulties.map(diff => ({
          name: diff._id,
          count: diff.count,
          color: getDifficultyColor(diff._id)
        }))
      }
    });
  } catch (error) {
    console.error('Error fetching difficulties:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch difficulties'
    });
  }
});

// @route   GET /api/quizzes/:id
// @desc    Get single quiz by ID
// @access  Public
router.get('/:id', [
  param('id').isMongoId().withMessage('Invalid quiz ID'),
  handleValidationErrors
], async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({
        status: 'error',
        message: 'Quiz not found'
      });
    }

    res.json({
      status: 'success',
      data: {
        quiz
      }
    });
  } catch (error) {
    console.error('Error fetching quiz:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch quiz'
    });
  }
});

// @route   POST /api/quizzes/:id/submit
// @desc    Submit quiz answers
// @access  Public
router.post('/:id/submit', [
  param('id').isMongoId().withMessage('Invalid quiz ID'),
  body('studentId').isString().trim().isLength({ min: 1, max: 50 }).withMessage('Student ID is required'),
  body('studentName').isString().trim().isLength({ min: 1, max: 100 }).withMessage('Student name is required'),
  body('answers').isArray().withMessage('Answers must be an array'),
  body('answers.*.questionId').isMongoId().withMessage('Invalid question ID'),
  body('answers.*.answer').isString().trim().isLength({ min: 1, max: 1000 }).withMessage('Answer is required'),
  body('timeSpent').optional().isInt({ min: 0 }).withMessage('Time spent must be a positive integer'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { studentId, studentName, answers, timeSpent = 0 } = req.body;
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({
        status: 'error',
        message: 'Quiz not found'
      });
    }

    // Check if quiz is active
    const now = new Date();
    if (now < quiz.scheduledStart || now > quiz.scheduledEnd) {
      return res.status(400).json({
        status: 'error',
        message: 'Quiz is not currently active'
      });
    }

    // Check attempt limit
    const currentAttempts = quiz.getAttemptNumber(studentId);
    if (currentAttempts >= quiz.maxAttempts) {
      return res.status(400).json({
        status: 'error',
        message: 'Maximum attempts exceeded'
      });
    }

    // Process answers and check correctness
    const processedAnswers = answers.map(answer => {
      const question = quiz.questions.id(answer.questionId);
      if (!question) {
        return { ...answer, isCorrect: false, pointsEarned: 0 };
      }

      let isCorrect = false;
      
      if (question.questionType === 'multiple-choice') {
        const correctOption = question.options.find(opt => opt.isCorrect);
        isCorrect = correctOption && answer.answer === correctOption.text;
      } else if (question.questionType === 'true-false') {
        isCorrect = answer.answer.toLowerCase() === question.correctAnswer.toLowerCase();
      } else if (question.questionType === 'short-answer' || question.questionType === 'essay') {
        // For short answer and essay, we'll mark as correct for now
        // In a real system, this would require manual grading
        isCorrect = answer.answer.trim().length > 0;
      }

      return {
        ...answer,
        isCorrect,
        pointsEarned: isCorrect ? question.points : 0
      };
    });

    // Add submission
    await quiz.addSubmission(studentId, studentName, processedAnswers);

    // Calculate final score
    const totalScore = processedAnswers.reduce((sum, answer) => sum + answer.pointsEarned, 0);
    const percentage = (totalScore / quiz.totalPoints) * 100;
    const passed = percentage >= (quiz.passingScore / quiz.totalPoints) * 100;

    res.json({
      status: 'success',
      message: 'Quiz submitted successfully',
      data: {
        score: totalScore,
        percentage: Math.round(percentage * 100) / 100,
        passed,
        totalPoints: quiz.totalPoints,
        passingScore: quiz.passingScore,
        attemptNumber: currentAttempts + 1,
        maxAttempts: quiz.maxAttempts
      }
    });
  } catch (error) {
    console.error('Error submitting quiz:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to submit quiz'
    });
  }
});

// @route   GET /api/quizzes/:id/statistics
// @desc    Get quiz statistics
// @access  Public
router.get('/:id/statistics', [
  param('id').isMongoId().withMessage('Invalid quiz ID'),
  handleValidationErrors
], async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({
        status: 'error',
        message: 'Quiz not found'
      });
    }

    // Calculate statistics if not already done
    if (quiz.submissions.length > 0) {
      await quiz.calculateStatistics();
    }

    res.json({
      status: 'success',
      data: {
        statistics: quiz.statistics,
        totalSubmissions: quiz.submissions.length,
        totalQuestions: quiz.totalQuestions,
        totalPoints: quiz.totalPoints,
        passingScore: quiz.passingScore
      }
    });
  } catch (error) {
    console.error('Error fetching quiz statistics:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch quiz statistics'
    });
  }
});

// @route   POST /api/quizzes
// @desc    Create a new quiz
// @access  Public (in real app, this would be protected)
router.post('/', [
  body('title').isString().trim().isLength({ min: 1, max: 200 }).withMessage('Title is required and must be less than 200 characters'),
  body('description').isString().trim().isLength({ min: 1, max: 1000 }).withMessage('Description is required and must be less than 1000 characters'),
  body('instructor').isString().trim().isLength({ min: 1, max: 100 }).withMessage('Instructor is required and must be less than 100 characters'),
  body('course').isString().trim().isLength({ min: 1, max: 100 }).withMessage('Course is required and must be less than 100 characters'),
  body('courseCode').isString().trim().isLength({ min: 1, max: 20 }).withMessage('Course code is required and must be less than 20 characters'),
  body('semester').isString().trim().isLength({ min: 1 }).withMessage('Semester is required'),
  body('academicYear').isString().trim().isLength({ min: 1 }).withMessage('Academic year is required'),
  body('type').optional().isIn(['quiz', 'midterm', 'final', 'assignment', 'project']).withMessage('Invalid quiz type'),
  body('difficulty').optional().isIn(['easy', 'medium', 'hard']).withMessage('Invalid difficulty'),
  body('duration').isInt({ min: 1, max: 300 }).withMessage('Duration must be between 1 and 300 minutes'),
  body('totalPoints').isInt({ min: 1, max: 1000 }).withMessage('Total points must be between 1 and 1000'),
  body('passingScore').isInt({ min: 0 }).withMessage('Passing score must be a non-negative integer'),
  body('maxAttempts').optional().isInt({ min: 1, max: 10 }).withMessage('Max attempts must be between 1 and 10'),
  body('instructions').optional().isString().trim().isLength({ max: 2000 }).withMessage('Instructions must be less than 2000 characters'),
  body('questions').isArray().withMessage('Questions must be an array'),
  body('questions.*.questionText').isString().trim().isLength({ min: 1, max: 1000 }).withMessage('Question text is required and must be less than 1000 characters'),
  body('questions.*.questionType').isIn(['multiple-choice', 'true-false', 'short-answer', 'essay', 'fill-blank']).withMessage('Invalid question type'),
  body('questions.*.points').isFloat({ min: 0.5, max: 100 }).withMessage('Points must be between 0.5 and 100'),
  body('scheduledStart').isISO8601().withMessage('Scheduled start time must be a valid date'),
  body('scheduledEnd').isISO8601().withMessage('Scheduled end time must be a valid date'),
  body('timeLimit').isInt({ min: 1, max: 300 }).withMessage('Time limit must be between 1 and 300 minutes'),
  body('isTimed').optional().isBoolean().withMessage('isTimed must be a boolean'),
  body('allowReview').optional().isBoolean().withMessage('allowReview must be a boolean'),
  body('showCorrectAnswers').optional().isBoolean().withMessage('showCorrectAnswers must be a boolean'),
  body('randomizeQuestions').optional().isBoolean().withMessage('randomizeQuestions must be a boolean'),
  body('randomizeOptions').optional().isBoolean().withMessage('randomizeOptions must be a boolean'),
  body('requirePassword').optional().isBoolean().withMessage('requirePassword must be a boolean'),
  body('password').optional().isString().trim().isLength({ max: 50 }).withMessage('Password must be less than 50 characters'),
  body('targetAudience').optional().isArray().withMessage('Target audience must be an array'),
  body('targetAudience.*').optional().isIn(['all', 'students', 'specific-year', 'specific-major', 'specific-course']).withMessage('Invalid target audience'),
  body('prerequisites').optional().isArray().withMessage('Prerequisites must be an array'),
  body('prerequisites.*').optional().isString().trim().isLength({ max: 200 }).withMessage('Prerequisite must be less than 200 characters'),
  body('tags').optional().isArray().withMessage('Tags must be an array'),
  body('tags.*').optional().isString().trim().isLength({ max: 50 }).withMessage('Tag must be less than 50 characters'),
  handleValidationErrors
], async (req, res) => {
  try {
    const quizData = {
      ...req.body,
      courseCode: req.body.courseCode.toUpperCase()
    };

    // Validate passing score doesn't exceed total points
    if (quizData.passingScore > quizData.totalPoints) {
      return res.status(400).json({
        status: 'error',
        message: 'Passing score cannot exceed total points'
      });
    }

    // Validate scheduled end is after start
    if (new Date(quizData.scheduledEnd) <= new Date(quizData.scheduledStart)) {
      return res.status(400).json({
        status: 'error',
        message: 'Scheduled end time must be after start time'
      });
    }

    const quiz = new Quiz(quizData);
    await quiz.save();

    res.status(201).json({
      status: 'success',
      message: 'Quiz created successfully',
      data: {
        quiz
      }
    });
  } catch (error) {
    console.error('Error creating quiz:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to create quiz',
      error: error.message
    });
  }
});

// @route   PUT /api/quizzes/:id
// @desc    Update a quiz
// @access  Public (in real app, this would be protected)
router.put('/:id', [
  param('id').isMongoId().withMessage('Invalid quiz ID'),
  body('title').optional().isString().trim().isLength({ min: 1, max: 200 }).withMessage('Title must be less than 200 characters'),
  body('description').optional().isString().trim().isLength({ min: 1, max: 1000 }).withMessage('Description must be less than 1000 characters'),
  body('instructor').optional().isString().trim().isLength({ min: 1, max: 100 }).withMessage('Instructor must be less than 100 characters'),
  body('course').optional().isString().trim().isLength({ min: 1, max: 100 }).withMessage('Course must be less than 100 characters'),
  body('courseCode').optional().isString().trim().isLength({ min: 1, max: 20 }).withMessage('Course code must be less than 20 characters'),
  body('semester').optional().isString().trim().isLength({ min: 1 }).withMessage('Semester is required'),
  body('academicYear').optional().isString().trim().isLength({ min: 1 }).withMessage('Academic year is required'),
  body('type').optional().isIn(['quiz', 'midterm', 'final', 'assignment', 'project']).withMessage('Invalid quiz type'),
  body('status').optional().isIn(['draft', 'published', 'active', 'completed', 'cancelled']).withMessage('Invalid status'),
  body('difficulty').optional().isIn(['easy', 'medium', 'hard']).withMessage('Invalid difficulty'),
  body('duration').optional().isInt({ min: 1, max: 300 }).withMessage('Duration must be between 1 and 300 minutes'),
  body('totalPoints').optional().isInt({ min: 1, max: 1000 }).withMessage('Total points must be between 1 and 1000'),
  body('passingScore').optional().isInt({ min: 0 }).withMessage('Passing score must be a non-negative integer'),
  body('maxAttempts').optional().isInt({ min: 1, max: 10 }).withMessage('Max attempts must be between 1 and 10'),
  body('instructions').optional().isString().trim().isLength({ max: 2000 }).withMessage('Instructions must be less than 2000 characters'),
  body('questions').optional().isArray().withMessage('Questions must be an array'),
  body('scheduledStart').optional().isISO8601().withMessage('Scheduled start time must be a valid date'),
  body('scheduledEnd').optional().isISO8601().withMessage('Scheduled end time must be a valid date'),
  body('timeLimit').optional().isInt({ min: 1, max: 300 }).withMessage('Time limit must be between 1 and 300 minutes'),
  body('isTimed').optional().isBoolean().withMessage('isTimed must be a boolean'),
  body('allowReview').optional().isBoolean().withMessage('allowReview must be a boolean'),
  body('showCorrectAnswers').optional().isBoolean().withMessage('showCorrectAnswers must be a boolean'),
  body('randomizeQuestions').optional().isBoolean().withMessage('randomizeQuestions must be a boolean'),
  body('randomizeOptions').optional().isBoolean().withMessage('randomizeOptions must be a boolean'),
  body('requirePassword').optional().isBoolean().withMessage('requirePassword must be a boolean'),
  body('password').optional().isString().trim().isLength({ max: 50 }).withMessage('Password must be less than 50 characters'),
  body('targetAudience').optional().isArray().withMessage('Target audience must be an array'),
  body('prerequisites').optional().isArray().withMessage('Prerequisites must be an array'),
  body('tags').optional().isArray().withMessage('Tags must be an array'),
  handleValidationErrors
], async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({
        status: 'error',
        message: 'Quiz not found'
      });
    }

    // Update fields
    Object.keys(req.body).forEach(key => {
      if (req.body[key] !== undefined) {
        if (key === 'courseCode') {
          quiz[key] = req.body[key].toUpperCase();
        } else {
          quiz[key] = req.body[key];
        }
      }
    });

    // Validate passing score doesn't exceed total points
    if (quiz.passingScore > quiz.totalPoints) {
      return res.status(400).json({
        status: 'error',
        message: 'Passing score cannot exceed total points'
      });
    }

    // Validate scheduled end is after start
    if (quiz.scheduledEnd <= quiz.scheduledStart) {
      return res.status(400).json({
        status: 'error',
        message: 'Scheduled end time must be after start time'
      });
    }

    await quiz.save();

    res.json({
      status: 'success',
      message: 'Quiz updated successfully',
      data: {
        quiz
      }
    });
  } catch (error) {
    console.error('Error updating quiz:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to update quiz',
      error: error.message
    });
  }
});

// @route   DELETE /api/quizzes/:id
// @desc    Delete a quiz
// @access  Public (in real app, this would be protected)
router.delete('/:id', [
  param('id').isMongoId().withMessage('Invalid quiz ID'),
  handleValidationErrors
], async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({
        status: 'error',
        message: 'Quiz not found'
      });
    }

    await Quiz.findByIdAndDelete(req.params.id);

    res.json({
      status: 'success',
      message: 'Quiz deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting quiz:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to delete quiz'
    });
  }
});

// @route   PATCH /api/quizzes/:id/status
// @desc    Update quiz status
// @access  Public (in real app, this would be protected)
router.patch('/:id/status', [
  param('id').isMongoId().withMessage('Invalid quiz ID'),
  body('status').isIn(['draft', 'published', 'active', 'completed', 'cancelled']).withMessage('Invalid status'),
  handleValidationErrors
], async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({
        status: 'error',
        message: 'Quiz not found'
      });
    }

    quiz.status = req.body.status;
    await quiz.save();

    res.json({
      status: 'success',
      message: 'Quiz status updated successfully',
      data: {
        quiz
      }
    });
  } catch (error) {
    console.error('Error updating quiz status:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to update quiz status'
    });
  }
});

// @route   POST /api/quizzes/:id/questions
// @desc    Add a question to a quiz
// @access  Public (in real app, this would be protected)
router.post('/:id/questions', [
  param('id').isMongoId().withMessage('Invalid quiz ID'),
  body('questionText').isString().trim().isLength({ min: 1, max: 1000 }).withMessage('Question text is required and must be less than 1000 characters'),
  body('questionType').isIn(['multiple-choice', 'true-false', 'short-answer', 'essay', 'fill-blank']).withMessage('Invalid question type'),
  body('points').isFloat({ min: 0.5, max: 100 }).withMessage('Points must be between 0.5 and 100'),
  body('options').optional().isArray().withMessage('Options must be an array'),
  body('options.*.text').optional().isString().trim().isLength({ min: 1, max: 500 }).withMessage('Option text must be less than 500 characters'),
  body('options.*.isCorrect').optional().isBoolean().withMessage('isCorrect must be a boolean'),
  body('correctAnswer').optional().isString().trim().isLength({ max: 1000 }).withMessage('Correct answer must be less than 1000 characters'),
  body('explanation').optional().isString().trim().isLength({ max: 1000 }).withMessage('Explanation must be less than 1000 characters'),
  body('tags').optional().isArray().withMessage('Tags must be an array'),
  handleValidationErrors
], async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({
        status: 'error',
        message: 'Quiz not found'
      });
    }

    const question = {
      ...req.body,
      _id: new require('mongoose').Types.ObjectId()
    };

    quiz.questions.push(question);
    
    // Update total points
    quiz.totalPoints += question.points;
    
    await quiz.save();

    res.json({
      status: 'success',
      message: 'Question added successfully',
      data: {
        quiz,
        question
      }
    });
  } catch (error) {
    console.error('Error adding question:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to add question'
    });
  }
});

// @route   DELETE /api/quizzes/:id/questions/:questionId
// @desc    Remove a question from a quiz
// @access  Public (in real app, this would be protected)
router.delete('/:id/questions/:questionId', [
  param('id').isMongoId().withMessage('Invalid quiz ID'),
  param('questionId').isMongoId().withMessage('Invalid question ID'),
  handleValidationErrors
], async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({
        status: 'error',
        message: 'Quiz not found'
      });
    }

    const question = quiz.questions.id(req.params.questionId);
    
    if (!question) {
      return res.status(404).json({
        status: 'error',
        message: 'Question not found'
      });
    }

    // Update total points
    quiz.totalPoints -= question.points;
    
    // Remove the question
    quiz.questions.pull(req.params.questionId);
    
    await quiz.save();

    res.json({
      status: 'success',
      message: 'Question removed successfully',
      data: {
        quiz
      }
    });
  } catch (error) {
    console.error('Error removing question:', error);
    res.status(500).json({
      status: 'error',
      message: 'Failed to remove question'
    });
  }
});

// Helper functions
function getTypeIcon(type) {
  const icons = {
    quiz: '📝',
    midterm: '📊',
    final: '🎯',
    assignment: '📋',
    project: '📁'
  };
  return icons[type] || icons.quiz;
}

function getDifficultyColor(difficulty) {
  const colors = {
    easy: '#10b981',    // green
    medium: '#f59e0b',  // yellow
    hard: '#ef4444'     // red
  };
  return colors[difficulty] || colors.medium;
}

module.exports = router;
