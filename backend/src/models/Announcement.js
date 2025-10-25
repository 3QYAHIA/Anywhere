const mongoose = require('mongoose');

const announcementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Announcement title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  content: {
    type: String,
    required: [true, 'Announcement content is required'],
    trim: true,
    maxlength: [2000, 'Content cannot exceed 2000 characters']
  },
  author: {
    type: String,
    required: [true, 'Author is required'],
    trim: true,
    maxlength: [100, 'Author name cannot exceed 100 characters']
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['general', 'academic', 'exam', 'event', 'maintenance', 'emergency'],
    default: 'general'
  },
  semester: {
    type: String,
    required: [true, 'Semester is required'],
    trim: true
  },
  academicYear: {
    type: String,
    required: [true, 'Academic year is required'],
    trim: true
  },
  targetAudience: {
    type: [String],
    enum: ['all', 'students', 'faculty', 'staff', 'specific-year', 'specific-major'],
    default: ['all']
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isPinned: {
    type: Boolean,
    default: false
  },
  attachments: [{
    filename: {
      type: String,
      required: true
    },
    url: {
      type: String,
      required: true
    },
    fileType: {
      type: String,
      required: true
    },
    fileSize: {
      type: Number,
      required: true
    }
  }],
  tags: [{
    type: String,
    trim: true,
    maxlength: [50, 'Tag cannot exceed 50 characters']
  }],
  publishedAt: {
    type: Date,
    default: Date.now
  },
  expiresAt: {
    type: Date,
    validate: {
      validator: function(value) {
        return !value || value > this.publishedAt;
      },
      message: 'Expiration date must be after publication date'
    }
  },
  views: {
    type: Number,
    default: 0
  },
  likes: {
    type: Number,
    default: 0
  },
  comments: [{
    author: {
      type: String,
      required: true,
      trim: true
    },
    content: {
      type: String,
      required: true,
      trim: true,
      maxlength: [500, 'Comment cannot exceed 500 characters']
    },
    createdAt: {
      type: Date,
      default: Date.now
    },
    isApproved: {
      type: Boolean,
      default: false
    }
  }]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for better performance
announcementSchema.index({ semester: 1, academicYear: 1 });
announcementSchema.index({ publishedAt: -1 });
announcementSchema.index({ priority: 1, publishedAt: -1 });
announcementSchema.index({ category: 1, publishedAt: -1 });
announcementSchema.index({ isActive: 1, isPinned: 1, publishedAt: -1 });

// Virtual for formatted publication date
announcementSchema.virtual('formattedPublishedAt').get(function() {
  return this.publishedAt.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
});

// Virtual for time since publication
announcementSchema.virtual('timeSincePublished').get(function() {
  const now = new Date();
  const diffInMs = now - this.publishedAt;
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
  
  if (diffInDays === 0) return 'Today';
  if (diffInDays === 1) return 'Yesterday';
  if (diffInDays < 7) return `${diffInDays} days ago`;
  if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
  if (diffInDays < 365) return `${Math.floor(diffInDays / 30)} months ago`;
  return `${Math.floor(diffInDays / 365)} years ago`;
});

// Virtual for priority color
announcementSchema.virtual('priorityColor').get(function() {
  const colors = {
    low: '#10b981',      // green
    medium: '#f59e0b',   // yellow
    high: '#f97316',     // orange
    urgent: '#ef4444'    // red
  };
  return colors[this.priority] || colors.medium;
});

// Virtual for category icon
announcementSchema.virtual('categoryIcon').get(function() {
  const icons = {
    general: '📢',
    academic: '📚',
    exam: '📝',
    event: '🎉',
    maintenance: '🔧',
    emergency: '🚨'
  };
  return icons[this.category] || icons.general;
});

// Instance method to increment views
announcementSchema.methods.incrementViews = function() {
  this.views += 1;
  return this.save();
};

// Instance method to add like
announcementSchema.methods.addLike = function() {
  this.likes += 1;
  return this.save();
};

// Instance method to add comment
announcementSchema.methods.addComment = function(author, content) {
  this.comments.push({
    author,
    content,
    createdAt: new Date()
  });
  return this.save();
};

// Static method to get announcements by semester
announcementSchema.statics.getBySemester = function(semester, academicYear) {
  return this.find({
    semester,
    academicYear,
    isActive: true
  }).sort({ isPinned: -1, publishedAt: -1 });
};

// Static method to get urgent announcements
announcementSchema.statics.getUrgent = function() {
  return this.find({
    priority: 'urgent',
    isActive: true,
    $or: [
      { expiresAt: { $exists: false } },
      { expiresAt: { $gt: new Date() } }
    ]
  }).sort({ publishedAt: -1 });
};

// Pre-save middleware to validate expiration date
announcementSchema.pre('save', function(next) {
  if (this.expiresAt && this.expiresAt <= this.publishedAt) {
    next(new Error('Expiration date must be after publication date'));
  } else {
    next();
  }
});

// Pre-save middleware to update isActive based on expiration
announcementSchema.pre('save', function(next) {
  if (this.expiresAt && this.expiresAt <= new Date()) {
    this.isActive = false;
  }
  next();
});

const Announcement = mongoose.model('Announcement', announcementSchema);

module.exports = Announcement;
