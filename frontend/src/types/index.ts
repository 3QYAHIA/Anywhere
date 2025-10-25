export interface Question {
  _id?: string;
  questionText: string;
  questionType: 'multiple-choice' | 'true-false' | 'short-answer' | 'essay' | 'fill-blank';
  points: number;
  options?: Array<{
    text: string;
    isCorrect: boolean;
  }>;
  correctAnswer?: string;
  explanation?: string;
  tags?: string[];
}

export interface Quiz {
  _id?: string;
  title: string;
  description: string;
  instructor: string;
  course: string;
  courseCode: string;
  semester: string;
  academicYear: string;
  type: 'quiz' | 'midterm' | 'final' | 'assignment' | 'project';
  status: 'draft' | 'published' | 'active' | 'completed' | 'cancelled';
  difficulty: 'easy' | 'medium' | 'hard';
  duration: number;
  totalPoints: number;
  passingScore: number;
  maxAttempts: number;
  instructions?: string;
  questions: Question[];
  scheduledStart: string;
  scheduledEnd: string;
  timeLimit: number;
  isTimed: boolean;
  allowReview: boolean;
  showCorrectAnswers: boolean;
  randomizeQuestions: boolean;
  randomizeOptions: boolean;
  requirePassword: boolean;
  password?: string;
  targetAudience: string[];
  prerequisites: string[];
  tags: string[];
  submissions?: any[];
  statistics?: {
    totalSubmissions: number;
    averageScore: number;
    passRate: number;
    averageTimeSpent: number;
  };
}

export interface Announcement {
  _id?: string;
  title: string;
  content: string;
  author: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: 'general' | 'academic' | 'exam' | 'event' | 'maintenance' | 'emergency';
  semester: string;
  academicYear: string;
  targetAudience: string[];
  isActive: boolean;
  isPinned: boolean;
  publishedAt: string;
  expiresAt?: string;
  views: number;
  likes: number;
  tags: string[];
}
