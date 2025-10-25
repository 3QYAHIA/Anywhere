import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Button from './Button';
import { Announcement } from '../types';
import './AnnouncementForm.css';

interface AnnouncementFormProps {
  announcement?: Announcement | null;
  onSubmit: (data: Partial<Announcement>) => void;
  onCancel: () => void;
}

const AnnouncementForm: React.FC<AnnouncementFormProps> = ({
  announcement,
  onSubmit,
  onCancel
}) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<Partial<Announcement>>({
    title: '',
    content: '',
    author: '',
    priority: 'medium',
    category: 'general',
    semester: '',
    academicYear: '',
    targetAudience: ['all'],
    isActive: true,
    isPinned: false,
    expiresAt: '',
    tags: []
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (announcement) {
      setFormData({
        title: announcement.title,
        content: announcement.content,
        author: announcement.author,
        priority: announcement.priority,
        category: announcement.category,
        semester: announcement.semester,
        academicYear: announcement.academicYear,
        targetAudience: announcement.targetAudience,
        isActive: announcement.isActive,
        isPinned: announcement.isPinned,
        expiresAt: announcement.expiresAt || '',
        tags: announcement.tags
      });
    }
  }, [announcement]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title?.trim()) {
      newErrors.title = t('announcements.validation.titleRequired');
    }

    if (!formData.content?.trim()) {
      newErrors.content = t('announcements.validation.contentRequired');
    }

    if (!formData.author?.trim()) {
      newErrors.author = t('announcements.validation.authorRequired');
    }

    if (!formData.semester?.trim()) {
      newErrors.semester = t('announcements.validation.semesterRequired');
    }

    if (!formData.academicYear?.trim()) {
      newErrors.academicYear = t('announcements.validation.academicYearRequired');
    }

    if (formData.expiresAt && new Date(formData.expiresAt) <= new Date()) {
      newErrors.expiresAt = t('announcements.validation.expiresAtInvalid');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const submitData = {
      ...formData,
      tags: formData.tags?.filter(tag => tag.trim() !== '')
    };

    onSubmit(submitData);
  };

  const handleInputChange = (field: keyof Announcement, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleTagAdd = () => {
    if (tagInput.trim() && !formData.tags?.includes(tagInput.trim())) {
      handleInputChange('tags', [...(formData.tags || []), tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleTagRemove = (tagToRemove: string) => {
    handleInputChange('tags', formData.tags?.filter(tag => tag !== tagToRemove));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleTagAdd();
    }
  };

  return (
    <div className="announcement-form">
      <div className="form-header">
        <h3>
          {announcement ? t('announcements.editTitle') : t('announcements.createTitle')}
        </h3>
        <Button variant="secondary" onClick={onCancel}>
          {t('common.cancel')}
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="title">{t('announcements.fields.title')} *</label>
            <input
              type="text"
              id="title"
              value={formData.title || ''}
              onChange={(e) => handleInputChange('title', e.target.value)}
              className={errors.title ? 'error' : ''}
              maxLength={200}
            />
            {errors.title && <span className="error-message">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="author">{t('announcements.fields.author')} *</label>
            <input
              type="text"
              id="author"
              value={formData.author || ''}
              onChange={(e) => handleInputChange('author', e.target.value)}
              className={errors.author ? 'error' : ''}
              maxLength={100}
            />
            {errors.author && <span className="error-message">{errors.author}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="content">{t('announcements.fields.content')} *</label>
          <textarea
            id="content"
            value={formData.content || ''}
            onChange={(e) => handleInputChange('content', e.target.value)}
            className={errors.content ? 'error' : ''}
            rows={6}
            maxLength={2000}
          />
          {errors.content && <span className="error-message">{errors.content}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="category">{t('announcements.fields.category')}</label>
            <select
              id="category"
              value={formData.category || 'general'}
              onChange={(e) => handleInputChange('category', e.target.value)}
            >
              <option value="general">{t('announcements.categories.general')}</option>
              <option value="academic">{t('announcements.categories.academic')}</option>
              <option value="exam">{t('announcements.categories.exam')}</option>
              <option value="event">{t('announcements.categories.event')}</option>
              <option value="maintenance">{t('announcements.categories.maintenance')}</option>
              <option value="emergency">{t('announcements.categories.emergency')}</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="priority">{t('announcements.fields.priority')}</label>
            <select
              id="priority"
              value={formData.priority || 'medium'}
              onChange={(e) => handleInputChange('priority', e.target.value)}
            >
              <option value="low">{t('announcements.priorities.low')}</option>
              <option value="medium">{t('announcements.priorities.medium')}</option>
              <option value="high">{t('announcements.priorities.high')}</option>
              <option value="urgent">{t('announcements.priorities.urgent')}</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="semester">{t('announcements.fields.semester')} *</label>
            <input
              type="text"
              id="semester"
              value={formData.semester || ''}
              onChange={(e) => handleInputChange('semester', e.target.value)}
              className={errors.semester ? 'error' : ''}
            />
            {errors.semester && <span className="error-message">{errors.semester}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="academicYear">{t('announcements.fields.academicYear')} *</label>
            <input
              type="text"
              id="academicYear"
              value={formData.academicYear || ''}
              onChange={(e) => handleInputChange('academicYear', e.target.value)}
              className={errors.academicYear ? 'error' : ''}
            />
            {errors.academicYear && <span className="error-message">{errors.academicYear}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="targetAudience">{t('announcements.fields.targetAudience')}</label>
          <select
            id="targetAudience"
            multiple
            value={formData.targetAudience || []}
            onChange={(e) => {
              const values = Array.from(e.target.selectedOptions, option => option.value);
              handleInputChange('targetAudience', values);
            }}
          >
            <option value="all">{t('announcements.targetAudience.all')}</option>
            <option value="students">{t('announcements.targetAudience.students')}</option>
            <option value="faculty">{t('announcements.targetAudience.faculty')}</option>
            <option value="staff">{t('announcements.targetAudience.staff')}</option>
            <option value="specific-year">{t('announcements.targetAudience.specificYear')}</option>
            <option value="specific-major">{t('announcements.targetAudience.specificMajor')}</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="expiresAt">{t('announcements.fields.expiresAt')}</label>
          <input
            type="datetime-local"
            id="expiresAt"
            value={formData.expiresAt || ''}
            onChange={(e) => handleInputChange('expiresAt', e.target.value)}
            className={errors.expiresAt ? 'error' : ''}
          />
          {errors.expiresAt && <span className="error-message">{errors.expiresAt}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="tags">{t('announcements.fields.tags')}</label>
          <div className="tags-input">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={t('announcements.tagsPlaceholder')}
              maxLength={50}
            />
            <Button type="button" variant="secondary" onClick={handleTagAdd}>
              {t('announcements.addTag')}
            </Button>
          </div>
          <div className="tags-list">
            {formData.tags?.map((tag, index) => (
              <span key={index} className="tag">
                #{tag}
                <button
                  type="button"
                  onClick={() => handleTagRemove(tag)}
                  className="tag-remove"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={formData.isPinned || false}
                onChange={(e) => handleInputChange('isPinned', e.target.checked)}
              />
              {t('announcements.fields.isPinned')}
            </label>
          </div>

          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                checked={formData.isActive || false}
                onChange={(e) => handleInputChange('isActive', e.target.checked)}
              />
              {t('announcements.fields.isActive')}
            </label>
          </div>
        </div>

        <div className="form-actions">
          <Button type="submit" variant="primary">
            {announcement ? t('common.update') : t('common.create')}
          </Button>
          <Button type="button" variant="secondary" onClick={onCancel}>
            {t('common.cancel')}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AnnouncementForm;
