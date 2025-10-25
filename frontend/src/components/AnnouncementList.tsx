import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Card from './Card';
import Button from './Button';
import Container from './Container';
import AnnouncementForm from './AnnouncementForm';
import { Announcement } from '../types';
import './AnnouncementList.css';

interface AnnouncementListProps {
  onEdit?: (announcement: Announcement) => void;
  onDelete?: (id: string) => void;
  showActions?: boolean;
  activeTab?: 'announcements' | 'quizzes';
  onTabChange?: (tab: 'announcements' | 'quizzes') => void;
}

const AnnouncementList: React.FC<AnnouncementListProps> = ({ 
  onEdit, 
  onDelete, 
  showActions = false,
  activeTab = 'announcements',
  onTabChange
}) => {
  const { t } = useLanguage();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);
  const [filters, setFilters] = useState({
    category: '',
    priority: '',
    semester: '',
    academicYear: '',
    search: ''
  });

  useEffect(() => {
    fetchAnnouncements();
  }, [filters]);

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const queryParams = new URLSearchParams();
      
      if (filters.category) queryParams.append('category', filters.category);
      if (filters.priority) queryParams.append('priority', filters.priority);
      if (filters.semester) queryParams.append('semester', filters.semester);
      if (filters.academicYear) queryParams.append('academicYear', filters.academicYear);
      if (filters.search) queryParams.append('search', filters.search);

      const response = await fetch(`http://localhost:5001/api/announcements?${queryParams}`);
      const data = await response.json();

      if (data.status === 'success') {
        setAnnouncements(data.data.announcements);
      } else {
        setError(data.message || 'Failed to fetch announcements');
      }
    } catch (err) {
      setError('Network error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (announcementData: Partial<Announcement>) => {
    try {
      const response = await fetch('http://localhost:5001/api/announcements', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(announcementData),
      });

      const data = await response.json();

      if (data.status === 'success') {
        setAnnouncements([data.data.announcement, ...announcements]);
        setShowForm(false);
      } else {
        setError(data.message || 'Failed to create announcement');
      }
    } catch (err) {
      setError('Network error occurred');
    }
  };

  const handleUpdate = async (id: string, announcementData: Partial<Announcement>) => {
    try {
      const response = await fetch(`http://localhost:5001/api/announcements/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(announcementData),
      });

      const data = await response.json();

      if (data.status === 'success') {
        setAnnouncements(announcements.map(ann => 
          ann._id === id ? data.data.announcement : ann
        ));
        setEditingAnnouncement(null);
      } else {
        setError(data.message || 'Failed to update announcement');
      }
    } catch (err) {
      setError('Network error occurred');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm(t('announcements.confirmDelete'))) return;

    try {
      const response = await fetch(`http://localhost:5001/api/announcements/${id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (data.status === 'success') {
        setAnnouncements(announcements.filter(ann => ann._id !== id));
        if (onDelete) onDelete(id);
      } else {
        setError(data.message || 'Failed to delete announcement');
      }
    } catch (err) {
      setError('Network error occurred');
    }
  };

  const handleTogglePin = async (id: string) => {
    try {
      const response = await fetch(`http://localhost:5001/api/announcements/${id}/toggle-pin`, {
        method: 'PATCH',
      });

      const data = await response.json();

      if (data.status === 'success') {
        setAnnouncements(announcements.map(ann => 
          ann._id === id ? data.data.announcement : ann
        ));
      } else {
        setError(data.message || 'Failed to toggle pin status');
      }
    } catch (err) {
      setError('Network error occurred');
    }
  };

  const handleToggleActive = async (id: string) => {
    try {
      const response = await fetch(`http://localhost:5001/api/announcements/${id}/toggle-active`, {
        method: 'PATCH',
      });

      const data = await response.json();

      if (data.status === 'success') {
        setAnnouncements(announcements.map(ann => 
          ann._id === id ? data.data.announcement : ann
        ));
      } else {
        setError(data.message || 'Failed to toggle active status');
      }
    } catch (err) {
      setError('Network error occurred');
    }
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      low: '#10b981',
      medium: '#f59e0b',
      high: '#f97316',
      urgent: '#ef4444'
    };
    return colors[priority as keyof typeof colors] || colors.medium;
  };

  const getCategoryIcon = (category: string) => {
    const icons = {
      general: '📢',
      academic: '📚',
      exam: '📝',
      event: '🎉',
      maintenance: '🔧',
      emergency: '🚨'
    };
    return icons[category as keyof typeof icons] || icons.general;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Card padding="large">
          <div className="loading">Loading announcements...</div>
        </Card>
      </Container>
    );
  }

  return (
    <div className="announcement-list">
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
          <h3 className="filters-title">{t('announcements.filters.title')}</h3>
          <p className="filters-subtitle">{t('announcements.filters.subtitle')}</p>
        </div>
        <div className="filters">
          <div className="filter-group">
            <label className="filter-label">
              <span className="filter-icon">📂</span>
              {t('announcements.filters.category')}
            </label>
            <select 
              value={filters.category} 
              onChange={(e) => setFilters({...filters, category: e.target.value})}
              className="filter-select"
            >
              <option value="">{t('announcements.filters.allCategories')}</option>
              <option value="general">{t('announcements.categories.general')}</option>
              <option value="academic">{t('announcements.categories.academic')}</option>
              <option value="exam">{t('announcements.categories.exam')}</option>
              <option value="event">{t('announcements.categories.event')}</option>
              <option value="maintenance">{t('announcements.categories.maintenance')}</option>
              <option value="emergency">{t('announcements.categories.emergency')}</option>
            </select>
          </div>

          <div className="filter-group">
            <label className="filter-label">
              <span className="filter-icon">⚡</span>
              {t('announcements.filters.priority')}
            </label>
            <select 
              value={filters.priority} 
              onChange={(e) => setFilters({...filters, priority: e.target.value})}
              className="filter-select"
            >
              <option value="">{t('announcements.filters.allPriorities')}</option>
              <option value="low">{t('announcements.priorities.low')}</option>
              <option value="medium">{t('announcements.priorities.medium')}</option>
              <option value="high">{t('announcements.priorities.high')}</option>
              <option value="urgent">{t('announcements.priorities.urgent')}</option>
            </select>
          </div>

          <div className="filter-group search-group">
            <label className="filter-label">
              <span className="filter-icon">🔍</span>
              {t('announcements.filters.search')}
            </label>
            <div className="search-input-wrapper">
              <input 
                type="text" 
                value={filters.search} 
                onChange={(e) => setFilters({...filters, search: e.target.value})}
                placeholder={t('announcements.filters.searchPlaceholder')}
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
        {announcements.length > 0 ? (
          <>
            <div className="content-header">
              <h3 className="content-title">
                {announcements.length} {t('announcements.results')}
              </h3>
              {showActions && (
                <Button 
                  variant="primary" 
                  size="small"
                  onClick={() => setShowForm(true)}
                  className="create-button-small"
                >
                  <span className="button-icon">+</span>
                  {t('announcements.createNew')}
                </Button>
              )}
            </div>
            <div className="announcements-grid">
              {announcements.map((announcement) => (
                <Card key={announcement._id} padding="large" className="announcement-card">
                  <div className="announcement-header">
                    <div className="announcement-meta">
                      <span className="category-icon">
                        {getCategoryIcon(announcement.category)}
                      </span>
                      <span className="category">{t(`announcements.categories.${announcement.category}`)}</span>
                      <span 
                        className={`priority priority-${announcement.priority}`}
                      >
                        {t(`announcements.priorities.${announcement.priority}`)}
                      </span>
                      {announcement.isPinned && (
                        <span className="pinned">📌 {t('announcements.pinned')}</span>
                      )}
                    </div>
                    
                    {showActions && (
                      <div className="announcement-actions">
                        <Button 
                          variant="secondary" 
                          size="small"
                          onClick={() => setEditingAnnouncement(announcement)}
                        >
                          {t('common.edit')}
                        </Button>
                        <Button 
                          variant="secondary" 
                          size="small"
                          onClick={() => announcement._id && handleTogglePin(announcement._id)}
                        >
                          {announcement.isPinned ? t('announcements.unpin') : t('announcements.pin')}
                        </Button>
                        <Button 
                          variant="secondary" 
                          size="small"
                          onClick={() => announcement._id && handleToggleActive(announcement._id)}
                        >
                          {announcement.isActive ? t('announcements.deactivate') : t('announcements.activate')}
                        </Button>
                        <Button 
                          variant="danger" 
                          size="small"
                          onClick={() => announcement._id && handleDelete(announcement._id)}
                        >
                          {t('common.delete')}
                        </Button>
                      </div>
                    )}
                  </div>

                  <h3 className="announcement-title">{announcement.title}</h3>
                  <p className="announcement-content">{announcement.content}</p>
                  
                  <div className="announcement-footer">
                    <div className="announcement-info">
                      <span className="info-item">
                        <span className="info-icon">👤</span>
                        {announcement.author}
                      </span>
                      <span className="info-item">
                        <span className="info-icon">📅</span>
                        {formatDate(announcement.publishedAt)}
                      </span>
                      <span className="info-item">
                        <span className="info-icon">👁️</span>
                        {announcement.views}
                      </span>
                      <span className="info-item">
                        <span className="info-icon">❤️</span>
                        {announcement.likes}
                      </span>
                    </div>
                    
                    {announcement.tags.length > 0 && (
                      <div className="announcement-tags">
                        {announcement.tags.map((tag, index) => (
                          <span key={index} className="tag">#{tag}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </>
        ) : (
          <Card padding="large" className="empty-state">
            <div className="empty-content">
              <div className="empty-icon">📢</div>
              <h3 className="empty-title">{t('announcements.empty.title')}</h3>
              <p className="empty-message">{t('announcements.empty.message')}</p>
              {showActions && (
                <Button 
                  variant="primary" 
                  onClick={() => setShowForm(true)}
                  className="empty-action"
                >
                  {t('announcements.createFirst')}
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
            <AnnouncementForm
              announcement={null}
              onSubmit={handleCreate}
              onCancel={() => setShowForm(false)}
            />
          </div>
        </div>
      )}

      {editingAnnouncement && (
        <div className="modal-overlay">
          <div className="modal-content">
            <AnnouncementForm
              announcement={editingAnnouncement}
              onSubmit={(data) => editingAnnouncement._id && handleUpdate(editingAnnouncement._id, data)}
              onCancel={() => setEditingAnnouncement(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default AnnouncementList;
