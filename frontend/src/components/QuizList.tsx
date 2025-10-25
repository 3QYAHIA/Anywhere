import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Card from './Card';
import Button from './Button';
import Container from './Container';
import QuizForm from './QuizForm';
import { Quiz, Question } from '../types';
import './QuizList.css';

interface QuizListProps {
  onEdit?: (quiz: Quiz) => void;
  onDelete?: (id: string) => void;
  showActions?: boolean;
  activeTab?: 'announcements' | 'quizzes';
  onTabChange?: (tab: 'announcements' | 'quizzes') => void;
}

const QuizList: React.FC<QuizListProps> = ({ 
  onEdit, 
  onDelete, 
  showActions = false,
  activeTab = 'quizzes',
  onTabChange
}) => {
  const { t } = useLanguage();
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingQuiz, setEditingQuiz] = useState<Quiz | null>(null);
  const [filters, setFilters] = useState({
    courseCode: '',
    type: '',
    status: '',
    difficulty: '',
    instructor: '',
    search: ''
  });

  useEffect(() => {
    fetchQuizzes();
  }, [filters]);

  const fetchQuizzes = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams();
      
      if (filters.courseCode) queryParams.append('courseCode', filters.courseCode);
      if (filters.type) queryParams.append('type', filters.type);
      if (filters.status) queryParams.append('status', filters.status);
      if (filters.difficulty) queryParams.append('difficulty', filters.difficulty);
      if (filters.instructor) queryParams.append('instructor', filters.instructor);
      if (filters.search) queryParams.append('search', filters.search);

      const response = await fetch(`http://localhost:5001/api/quizzes?${queryParams}`);
      const data = await response.json();

      if (data.status === 'success') {
        setQuizzes(data.data.quizzes);
      } else {
        setError(data.message || 'Failed to fetch quizzes');
      }
    } catch (err) {
      setError('Network error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (quizData: Partial<Quiz>) => {
    try {
      const response = await fetch('http://localhost:5001/api/quizzes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(quizData),
      });

      const data = await response.json();

      if (data.status === 'success') {
        setQuizzes([data.data.quiz, ...quizzes]);
        setShowForm(false);
      } else {
        setError(data.message || 'Failed to create quiz');
      }
    } catch (err) {
      setError('Network error occurred');
    }
  };

  const handleUpdate = async (id: string, quizData: Partial<Quiz>) => {
    try {
      const response = await fetch(`http://localhost:5001/api/quizzes/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(quizData),
      });

      const data = await response.json();

      if (data.status === 'success') {
        setQuizzes(quizzes.map(quiz => 
          quiz._id === id ? data.data.quiz : quiz
        ));
        setEditingQuiz(null);
      } else {
        setError(data.message || 'Failed to update quiz');
      }
    } catch (err) {
      setError('Network error occurred');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm(t('quizzes.confirmDelete'))) return;

    try {
      const response = await fetch(`http://localhost:5001/api/quizzes/${id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (data.status === 'success') {
        setQuizzes(quizzes.filter(quiz => quiz._id !== id));
        if (onDelete) onDelete(id);
      } else {
        setError(data.message || 'Failed to delete quiz');
      }
    } catch (err) {
      setError('Network error occurred');
    }
  };

  const handleStatusChange = async (id: string, status: string) => {
    try {
      const response = await fetch(`http://localhost:5001/api/quizzes/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (data.status === 'success') {
        setQuizzes(quizzes.map(quiz => 
          quiz._id === id ? data.data.quiz : quiz
        ));
      } else {
        setError(data.message || 'Failed to update quiz status');
      }
    } catch (err) {
      setError('Network error occurred');
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    const colors = {
      easy: '#10b981',
      medium: '#f59e0b',
      hard: '#ef4444'
    };
    return colors[difficulty as keyof typeof colors] || colors.medium;
  };

  const getTypeIcon = (type: string) => {
    const icons = {
      quiz: '📝',
      midterm: '📊',
      final: '🎯',
      assignment: '📋',
      project: '📁'
    };
    return icons[type as keyof typeof icons] || icons.quiz;
  };

  const getStatusColor = (status: string) => {
    const colors = {
      draft: '#6b7280',
      published: '#3b82f6',
      active: '#10b981',
      completed: '#8b5cf6',
      cancelled: '#ef4444'
    };
    return colors[status as keyof typeof colors] || colors.draft;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatDuration = (minutes: number) => {
    if (minutes < 60) {
      return `${minutes}m`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
  };

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Card padding="large">
          <div className="loading">Loading quizzes...</div>
        </Card>
      </Container>
    );
  }

  return (
    <div className="quiz-list">
      {/* Navigation Tabs */}
      <div className="page-tabs">
        <button 
          className={`tab ${activeTab === 'announcements' ? 'active' : ''}`}
          onClick={() => onTabChange?.('announcements')}
        >
          {t('announcements.title')}
        </button>
        <button 
          className={`tab ${activeTab === 'quizzes' ? 'active' : ''}`}
          onClick={() => onTabChange?.('quizzes')}
        >
          {t('quizzes.title')}
        </button>
      </div>

      {/* Filters Section */}
      <Card padding="large" className="filters-card">
        <div className="filters-header">
          <h3 className="filters-title">{t('quizzes.filters.title')}</h3>
          <p className="filters-subtitle">{t('quizzes.filters.subtitle')}</p>
        </div>
        <div className="filters">
          <div className="filter-group">
            <label className="filter-label">
              <span className="filter-icon">📚</span>
              {t('quizzes.filters.courseCode')}
            </label>
            <input 
              type="text" 
              value={filters.courseCode} 
              onChange={(e) => setFilters({...filters, courseCode: e.target.value})}
              placeholder={t('quizzes.filters.courseCodePlaceholder')}
              className="filter-input"
            />
          </div>

          <div className="filter-group">
            <label className="filter-label">
              <span className="filter-icon">📝</span>
              {t('quizzes.filters.type')}
            </label>
            <select 
              value={filters.type} 
              onChange={(e) => setFilters({...filters, type: e.target.value})}
              className="filter-select"
            >
              <option value="">{t('quizzes.filters.allTypes')}</option>
              <option value="quiz">{t('quizzes.types.quiz')}</option>
              <option value="midterm">{t('quizzes.types.midterm')}</option>
              <option value="final">{t('quizzes.types.final')}</option>
              <option value="assignment">{t('quizzes.types.assignment')}</option>
              <option value="project">{t('quizzes.types.project')}</option>
            </select>
          </div>

          <div className="filter-group">
            <label className="filter-label">
              <span className="filter-icon">📊</span>
              {t('quizzes.filters.status')}
            </label>
            <select 
              value={filters.status} 
              onChange={(e) => setFilters({...filters, status: e.target.value})}
              className="filter-select"
            >
              <option value="">{t('quizzes.filters.allStatuses')}</option>
              <option value="draft">{t('quizzes.statuses.draft')}</option>
              <option value="published">{t('quizzes.statuses.published')}</option>
              <option value="active">{t('quizzes.statuses.active')}</option>
              <option value="completed">{t('quizzes.statuses.completed')}</option>
              <option value="cancelled">{t('quizzes.statuses.cancelled')}</option>
            </select>
          </div>

          <div className="filter-group search-group">
            <label className="filter-label">
              <span className="filter-icon">🔍</span>
              {t('quizzes.filters.search')}
            </label>
            <div className="search-input-wrapper">
              <input 
                type="text" 
                value={filters.search} 
                onChange={(e) => setFilters({...filters, search: e.target.value})}
                placeholder={t('quizzes.filters.searchPlaceholder')}
                className="search-input"
              />
              <span className="search-icon">🔍</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Error Message */}
      {error && (
        <Card padding="medium" className="error-card">
          <div className="error-content">
            <div className="error-icon">⚠️</div>
            <div className="error-text">
              <h4 className="error-title">{t('common.error')}</h4>
              <p className="error-message">{error}</p>
            </div>
            <Button variant="secondary" onClick={() => setError(null)} className="error-dismiss">
              {t('common.dismiss')}
            </Button>
          </div>
        </Card>
      )}

      {/* Content Section */}
      <div className="content-section">
        {quizzes.length > 0 ? (
          <>
            <div className="content-header">
              <h3 className="content-title">
                {quizzes.length} {t('quizzes.results')}
              </h3>
              {showActions && (
                <Button 
                  variant="primary" 
                  size="small"
                  onClick={() => setShowForm(true)}
                  className="create-button-small"
                >
                  <span className="button-icon">+</span>
                  {t('quizzes.createNew')}
                </Button>
              )}
            </div>
            <div className="quizzes-grid">
              {quizzes.map((quiz) => (
                <Card key={quiz._id} padding="large" className="quiz-card">
              <div className="quiz-header">
                <div className="quiz-meta">
                  <span className="type-icon">
                    {getTypeIcon(quiz.type)}
                  </span>
                  <span className="type">{t(`quizzes.types.${quiz.type}`)}</span>
                  <span 
                    className="difficulty" 
                    style={{ color: getDifficultyColor(quiz.difficulty) }}
                  >
                    {t(`quizzes.difficulties.${quiz.difficulty}`)}
                  </span>
                  <span 
                    className="status" 
                    style={{ color: getStatusColor(quiz.status) }}
                  >
                    {t(`quizzes.statuses.${quiz.status}`)}
                  </span>
                </div>
                
                {showActions && (
                  <div className="quiz-actions">
                    <Button 
                      variant="secondary" 
                      size="small"
                      onClick={() => setEditingQuiz(quiz)}
                    >
                      {t('common.edit')}
                    </Button>
                    <Button 
                      variant="secondary" 
                      size="small"
                      onClick={() => quiz._id && handleDelete(quiz._id)}
                    >
                      {t('common.delete')}
                    </Button>
                  </div>
                )}
              </div>

              <h3 className="quiz-title">{quiz.title}</h3>
              <p className="quiz-description">{quiz.description}</p>
              
              <div className="quiz-details">
                <div className="quiz-info">
                  <span><strong>{t('quizzes.fields.course')}:</strong> {quiz.course} ({quiz.courseCode})</span>
                  <span><strong>{t('quizzes.fields.instructor')}:</strong> {quiz.instructor}</span>
                  <span><strong>{t('quizzes.fields.duration')}:</strong> {formatDuration(quiz.duration)}</span>
                  <span><strong>{t('quizzes.fields.totalPoints')}:</strong> {quiz.totalPoints}</span>
                  <span><strong>{t('quizzes.fields.passingScore')}:</strong> {quiz.passingScore}</span>
                  <span><strong>{t('quizzes.fields.questions')}:</strong> {quiz.questions.length}</span>
                </div>

                <div className="quiz-schedule">
                  <span><strong>{t('quizzes.fields.scheduledStart')}:</strong> {formatDate(quiz.scheduledStart)}</span>
                  <span><strong>{t('quizzes.fields.scheduledEnd')}:</strong> {formatDate(quiz.scheduledEnd)}</span>
                </div>

                {quiz.statistics && quiz.statistics.totalSubmissions > 0 && (
                  <div className="quiz-statistics">
                    <span><strong>{t('quizzes.fields.totalSubmissions')}:</strong> {quiz.statistics.totalSubmissions}</span>
                    <span><strong>{t('quizzes.fields.averageScore')}:</strong> {Math.round(quiz.statistics.averageScore)}</span>
                    <span><strong>{t('quizzes.fields.passRate')}:</strong> {Math.round(quiz.statistics.passRate)}%</span>
                  </div>
                )}
              </div>

              {quiz.tags.length > 0 && (
                <div className="quiz-tags">
                  {quiz.tags.map((tag, index) => (
                    <span key={index} className="tag">#{tag}</span>
                  ))}
                </div>
              )}

              {showActions && (
                <div className="quiz-status-actions">
                  <select 
                    value={quiz.status} 
                    onChange={(e) => quiz._id && handleStatusChange(quiz._id, e.target.value)}
                    className="status-select"
                  >
                    <option value="draft">{t('quizzes.statuses.draft')}</option>
                    <option value="published">{t('quizzes.statuses.published')}</option>
                    <option value="active">{t('quizzes.statuses.active')}</option>
                    <option value="completed">{t('quizzes.statuses.completed')}</option>
                    <option value="cancelled">{t('quizzes.statuses.cancelled')}</option>
                  </select>
                </div>
              )}
            </Card>
          ))}
        </div>
          </>
        ) : (
          <Card padding="large" className="empty-state">
            <div className="empty-content">
              <div className="empty-icon">📝</div>
              <h3 className="empty-title">{t('quizzes.empty.title')}</h3>
              <p className="empty-message">{t('quizzes.empty.message')}</p>
              {showActions && (
                <Button 
                  variant="primary" 
                  onClick={() => setShowForm(true)}
                  className="empty-action"
                >
                  {t('quizzes.createFirst')}
                </Button>
              )}
            </div>
          </Card>
        )}
      </div>

      {/* Create/Edit Form Modal */}
      {showForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <QuizForm
              quiz={null}
              onSubmit={handleCreate}
              onCancel={() => setShowForm(false)}
            />
          </div>
        </div>
      )}

      {editingQuiz && (
        <div className="modal-overlay">
          <div className="modal-content">
            <QuizForm
              quiz={editingQuiz}
              onSubmit={(data) => editingQuiz._id && handleUpdate(editingQuiz._id, data)}
              onCancel={() => setEditingQuiz(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizList;
