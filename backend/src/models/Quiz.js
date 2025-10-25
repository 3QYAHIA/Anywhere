const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Quiz title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Quiz description is required'],
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  instructor: {
    type: String,
    required: [true, 'Instructor is required'],
    trim: true,
    maxlength: [100, 'Instructor name cannot exceed 100 characters']
  },
  course: {
    type: String,
    required: [true, 'Course is required'],
    trim: true,
    maxlength: [100, 'Course name cannot exceed 100 characters']
  },
  courseCode: {
    type: String,
    required: [true, 'Course code is required'],
    trim: true,
    uppercase: true,
    maxlength: [20, 'Course code cannot exceed 20 characters']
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
  type: {
    type: String,
    enum: ['quiz', 'midterm', 'final', 'assignment', 'project'],
    default: 'quiz'
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'active', 'completed', 'cancelled'],
    default: 'draft'
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium'
  },
  duration: {
    type: Number,
    required: [true, 'Duration is required'],
    min: [1, 'Duration must be at least 1 minute'],
    max: [300, 'Duration cannot exceed 300 minutes']
  },
  totalPoints: {
    type: Number,
    required: [true, 'Total points is required'],
    min: [1, 'Total points must be at least 1'],
    max: [1000, 'Total points cannot exceed 1000']
  },
  passingScore: {
    type: Number,
    required: [true, 'Passing score is required'],
    min: [0, 'Passing score cannot be negative'],
    validate: {
      validator: function(value) {
        return value <= this.totalPoints;
      },
      message: 'Passing score cannot exceed total points'
    }
  },
  maxAttempts: {
    type: Number,
    default: 1,
    min: [1, 'Max attempts must be at least 1'],
    max: [10, 'Max attempts cannot exceed 10']
  },
  instructions: {
    type: String,
    trim: true,
    maxlength: [2000, 'Instructions cannot exceed 2000 characters']
  },
  questions: [{
    questionText: {
      type: String,
      required: true,
      trim: true,
      maxlength: [1000, 'Question text cannot exceed 1000 characters']
    },
    questionType: {
      type: String,
      enum: ['multiple-choice', 'true-false', 'short-answer', 'essay', 'fill-blank'],
      required: true
    },
    points: {
      type: Number,
      required: true,
      min: [0.5, 'Points must be at least 0.5'],
      max: [100, 'Points cannot exceed 100']
    },
    options: [{
      text: {
        type: String,
        required: true,
        trim: true,
        maxlength: [500, 'Option text cannot exceed 500 characters']
      },
      isCorrect: {
        type: Boolean,
        default: false
      }
    }],
    correctAnswer: {
      type: String,
      trim: true,
      maxlength: [1000, 'Correct answer cannot exceed 1000 characters']
    },
    explanation: {
      type: String,
      trim: true,
      maxlength: [1000, 'Explanation cannot exceed 1000 characters']
    },
    tags: [{
      type: String,
      trim: true,
      maxlength: [50, 'Tag cannot exceed 50 characters']
    }]
  }],
  scheduledStart: {
    type: Date,
    required: [true, 'Scheduled start time is required']
  },
  scheduledEnd: {
    type: Date,
    required: [true, 'Scheduled end time is required'],
    validate: {
      validator: function(value) {
        return value > this.scheduledStart;
      },
      message: 'End time must be after start time'
    }
  },
  timeLimit: {
    type: Number,
    required: [true, 'Time limit is required'],
    min: [1, 'Time limit must be at least 1 minute'],
    max: [300, 'Time limit cannot exceed 300 minutes']
  },
  isTimed: {
    type: Boolean,
    default: true
  },
  allowReview: {
    type: Boolean,
    default: true
  },
  showCorrectAnswers: {
    type: Boolean,
    default: false
  },
  randomizeQuestions: {
    type: Boolean,
    default: false
  },
  randomizeOptions: {
    type: Boolean,
    default: false
  },
  requirePassword: {
    type: Boolean,
    default: false
  },
  password: {
    type: String,
    trim: true,
    maxlength: [50, 'Password cannot exceed 50 characters']
  },
  targetAudience: {
    type: [String],
    enum: ['all', 'students', 'specific-year', 'specific-major', 'specific-course'],
    default: ['students']
  },
  prerequisites: [{
    type: String,
    trim: true,
    maxlength: [200, 'Prerequisite cannot exceed 200 characters']
  }],
  tags: [{
    type: String,
    trim: true,
    maxlength: [50, 'Tag cannot exceed 50 characters']
  }],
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
  submissions: [{
    studentId: {
      type: String,
      required: true,
      trim: true
    },
    studentName: {
      type: String,
      required: true,
      trim: true
    },
    answers: [{
      questionId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
      },
      answer: {
        type: String,
        required: true,
        trim: true
      },
      isCorrect: {
        type: Boolean,
        default: false
      },
      pointsEarned: {
        type: Number,
        default: 0
      }
    }],
    score: {
      type: Number,
      default: 0
    },
    percentage: {
      type: Number,
      default: 0
    },
    timeSpent: {
      type: Number,
      default: 0
    },
    submittedAt: {
      type: Date,
      default: Date.now
    },
    attemptNumber: {
      type: Number,
      default: 1
    },
    status: {
      type: String,
      enum: ['in-progress', 'submitted', 'graded'],
      default: 'submitted'
    }
  }],
  statistics: {
    totalSubmissions: {
      type: Number,
      default: 0
    },
    averageScore: {
      type: Number,
      default: 0
    },
    passRate: {
      type: Number,
      default: 0
    },
    averageTimeSpent: {
      type: Number,
      default: 0
    },
    questionStats: [{
      questionId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
      },
      correctCount: {
        type: Number,
        default: 0
      },
      incorrectCount: {
        type: Number,
        default: 0
      },
      averageTime: {
        type: Number,
        default: 0
      }
    }]
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for better performance
quizSchema.index({ courseCode: 1, semester: 1, academicYear: 1 });
quizSchema.index({ scheduledStart: -1 });
quizSchema.index({ status: 1, scheduledStart: -1 });
quizSchema.index({ type: 1, scheduledStart: -1 });
quizSchema.index({ instructor: 1, scheduledStart: -1 });
quizSchema.index({ isActive: 1, scheduledStart: -1 });

// Virtual for formatted scheduled start time
quizSchema.virtual('formattedScheduledStart').get(function() {
  return this.scheduledStart.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
});

// Virtual for formatted scheduled end time
quizSchema.virtual('formattedScheduledEnd').get(function() {
  return this.scheduledEnd.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
});

// Virtual for time until start
quizSchema.virtual('timeUntilStart').get(function() {
  const now = new Date();
  const diffInMs = this.scheduledStart - now;
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
  const diffInHours = Math.floor((diffInMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  
  if (diffInMs < 0) return 'Started';
  if (diffInDays > 0) return `${diffInDays} days, ${diffInHours} hours`;
  if (diffInHours > 0) return `${diffInHours} hours`;
  return 'Starting soon';
});

// Virtual for quiz status
quizSchema.virtual('currentStatus').get(function() {
  const now = new Date();
  
  if (this.status === 'cancelled') return 'cancelled';
  if (this.status === 'completed') return 'completed';
  if (now < this.scheduledStart) return 'upcoming';
  if (now >= this.scheduledStart && now <= this.scheduledEnd) return 'active';
  if (now > this.scheduledEnd) return 'ended';
  
  return this.status;
});

// Virtual for difficulty color
quizSchema.virtual('difficultyColor').get(function() {
  const colors = {
    easy: '#10b981',    // green
    medium: '#f59e0b',  // yellow
    hard: '#ef4444'     // red
  };
  return colors[this.difficulty] || colors.medium;
});

// Virtual for type icon
quizSchema.virtual('typeIcon').get(function() {
  const icons = {
    quiz: '📝',
    midterm: '📊',
    final: '🎯',
    assignment: '📋',
    project: '📁'
  };
  return icons[this.type] || icons.quiz;
});

// Virtual for total questions count
quizSchema.virtual('totalQuestions').get(function() {
  return this.questions.length;
});

// Instance method to add submission
quizSchema.methods.addSubmission = function(studentId, studentName, answers) {
  const submission = {
    studentId,
    studentName,
    answers,
    submittedAt: new Date(),
    attemptNumber: this.getAttemptNumber(studentId) + 1
  };
  
  // Calculate score
  let totalScore = 0;
  answers.forEach(answer => {
    const question = this.questions.id(answer.questionId);
    if (question && answer.isCorrect) {
      totalScore += question.points;
      answer.pointsEarned = question.points;
    }
  });
  
  submission.score = totalScore;
  submission.percentage = (totalScore / this.totalPoints) * 100;
  submission.status = submission.percentage >= (this.passingScore / this.totalPoints) * 100 ? 'passed' : 'failed';
  
  this.submissions.push(submission);
  this.statistics.totalSubmissions += 1;
  
  return this.save();
};

// Instance method to get attempt number for student
quizSchema.methods.getAttemptNumber = function(studentId) {
  return this.submissions.filter(sub => sub.studentId === studentId).length;
};

// Instance method to calculate statistics
quizSchema.methods.calculateStatistics = function() {
  if (this.submissions.length === 0) return;
  
  const scores = this.submissions.map(sub => sub.score);
  const percentages = this.submissions.map(sub => sub.percentage);
  const timeSpent = this.submissions.map(sub => sub.timeSpent);
  
  this.statistics.averageScore = scores.reduce((a, b) => a + b, 0) / scores.length;
  this.statistics.passRate = percentages.filter(p => p >= (this.passingScore / this.totalPoints) * 100).length / percentages.length * 100;
  this.statistics.averageTimeSpent = timeSpent.reduce((a, b) => a + b, 0) / timeSpent.length;
  
  return this.save();
};

// Static method to get quizzes by course
quizSchema.statics.getByCourse = function(courseCode, semester, academicYear) {
  return this.find({
    courseCode,
    semester,
    academicYear,
    status: { $in: ['published', 'active'] }
  }).sort({ scheduledStart: 1 });
};

// Static method to get upcoming quizzes
quizSchema.statics.getUpcoming = function() {
  return this.find({
    status: 'published',
    scheduledStart: { $gt: new Date() }
  }).sort({ scheduledStart: 1 });
};

// Static method to get active quizzes
quizSchema.statics.getActive = function() {
  const now = new Date();
  return this.find({
    status: 'published',
    scheduledStart: { $lte: now },
    scheduledEnd: { $gte: now }
  }).sort({ scheduledStart: 1 });
};

// Pre-save middleware to validate end time
quizSchema.pre('save', function(next) {
  if (this.scheduledEnd <= this.scheduledStart) {
    next(new Error('End time must be after start time'));
  } else {
    next();
  }
});

// Pre-save middleware to validate passing score
quizSchema.pre('save', function(next) {
  if (this.passingScore > this.totalPoints) {
    next(new Error('Passing score cannot exceed total points'));
  } else {
    next();
  }
});

const Quiz = mongoose.model('Quiz', quizSchema);

module.exports = Quiz;
