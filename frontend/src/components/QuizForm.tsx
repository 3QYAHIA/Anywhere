import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Button from './Button';
import { Quiz, Question } from '../types';
import './QuizForm.css';

interface QuizFormProps {
  quiz?: Quiz | null;
  onSubmit: (data: Partial<Quiz>) => void;
  onCancel: () => void;
}

const QuizForm: React.FC<QuizFormProps> = ({
  quiz,
  onSubmit,
  onCancel
}) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<Partial<Quiz>>({
    title: '',
    description: '',
    instructor: '',
    course: '',
    courseCode: '',
    semester: '',
    academicYear: '',
    type: 'quiz',
    difficulty: 'medium',
    duration: 60,
    totalPoints: 100,
    passingScore: 60,
    maxAttempts: 1,
    instructions: '',
    questions: [],
    scheduledStart: '',
    scheduledEnd: '',
    timeLimit: 60,
    isTimed: true,
    allowReview: true,
    showCorrectAnswers: false,
    randomizeQuestions: false,
    randomizeOptions: false,
    requirePassword: false,
    password: '',
    targetAudience: ['students'],
    prerequisites: [],
    tags: []
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [tagInput, setTagInput] = useState('');
  const [prerequisiteInput, setPrerequisiteInput] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState<Partial<Question>>({
    questionText: '',
    questionType: 'multiple-choice',
    points: 10,
    options: [],
    correctAnswer: '',
    explanation: '',
    tags: []
  });

  useEffect(() => {
    if (quiz) {
      setFormData({
        title: quiz.title,
        description: quiz.description,
        instructor: quiz.instructor,
        course: quiz.course,
        courseCode: quiz.courseCode,
        semester: quiz.semester,
        academicYear: quiz.academicYear,
        type: quiz.type,
        difficulty: quiz.difficulty,
        duration: quiz.duration,
        totalPoints: quiz.totalPoints,
        passingScore: quiz.passingScore,
        maxAttempts: quiz.maxAttempts,
        instructions: quiz.instructions || '',
        questions: quiz.questions,
        scheduledStart: quiz.scheduledStart,
        scheduledEnd: quiz.scheduledEnd,
        timeLimit: quiz.timeLimit,
        isTimed: quiz.isTimed,
        allowReview: quiz.allowReview,
        showCorrectAnswers: quiz.showCorrectAnswers,
        randomizeQuestions: quiz.randomizeQuestions,
        randomizeOptions: quiz.randomizeOptions,
        requirePassword: quiz.requirePassword,
        password: quiz.password || '',
        targetAudience: quiz.targetAudience,
        prerequisites: quiz.prerequisites,
        tags: quiz.tags
      });
    }
  }, [quiz]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title?.trim()) {
      newErrors.title = t('quizzes.validation.titleRequired');
    }

    if (!formData.description?.trim()) {
      newErrors.description = t('quizzes.validation.descriptionRequired');
    }

    if (!formData.instructor?.trim()) {
      newErrors.instructor = t('quizzes.validation.instructorRequired');
    }

    if (!formData.course?.trim()) {
      newErrors.course = t('quizzes.validation.courseRequired');
    }

    if (!formData.courseCode?.trim()) {
      newErrors.courseCode = t('quizzes.validation.courseCodeRequired');
    }

    if (!formData.semester?.trim()) {
      newErrors.semester = t('quizzes.validation.semesterRequired');
    }

    if (!formData.academicYear?.trim()) {
      newErrors.academicYear = t('quizzes.validation.academicYearRequired');
    }

    if (!formData.scheduledStart) {
      newErrors.scheduledStart = t('quizzes.validation.scheduledStartRequired');
    }

    if (!formData.scheduledEnd) {
      newErrors.scheduledEnd = t('quizzes.validation.scheduledEndRequired');
    }

    if (formData.scheduledStart && formData.scheduledEnd && 
        new Date(formData.scheduledEnd) <= new Date(formData.scheduledStart)) {
      newErrors.scheduledEnd = t('quizzes.validation.scheduledEndInvalid');
    }

    if (formData.passingScore && formData.totalPoints && 
        formData.passingScore > formData.totalPoints) {
      newErrors.passingScore = t('quizzes.validation.passingScoreInvalid');
    }

    if (!formData.questions || formData.questions.length === 0) {
      newErrors.questions = t('quizzes.validation.questionsRequired');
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
      tags: formData.tags?.filter(tag => tag.trim() !== ''),
      prerequisites: formData.prerequisites?.filter(prereq => prereq.trim() !== '')
    };

    onSubmit(submitData);
  };

  const handleInputChange = (field: keyof Quiz, value: any) => {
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

  const handlePrerequisiteAdd = () => {
    if (prerequisiteInput.trim() && !formData.prerequisites?.includes(prerequisiteInput.trim())) {
      handleInputChange('prerequisites', [...(formData.prerequisites || []), prerequisiteInput.trim()]);
      setPrerequisiteInput('');
    }
  };

  const handlePrerequisiteRemove = (prerequisiteToRemove: string) => {
    handleInputChange('prerequisites', formData.prerequisites?.filter(prereq => prereq !== prerequisiteToRemove));
  };

  const handleQuestionAdd = () => {
    if (currentQuestion.questionText?.trim()) {
      const newQuestion: Question = {
        ...currentQuestion as Question,
        // Remove _id - let MongoDB generate it
      };
      
      handleInputChange('questions', [...(formData.questions || []), newQuestion]);
      
      // Reset current question
      setCurrentQuestion({
        questionText: '',
        questionType: 'multiple-choice',
        points: 10,
        options: [],
        correctAnswer: '',
        explanation: '',
        tags: []
      });
    }
  };

  const handleQuestionRemove = (questionIndex: number) => {
    handleInputChange('questions', formData.questions?.filter((_, index) => index !== questionIndex));
  };

  const handleQuestionChange = (field: keyof Question, value: any) => {
    setCurrentQuestion(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleOptionAdd = () => {
    const newOption = { text: '', isCorrect: false };
    handleQuestionChange('options', [...(currentQuestion.options || []), newOption]);
  };

  const handleOptionChange = (index: number, field: keyof { text: string; isCorrect: boolean }, value: any) => {
    const updatedOptions = [...(currentQuestion.options || [])];
    updatedOptions[index] = { ...updatedOptions[index], [field]: value };
    handleQuestionChange('options', updatedOptions);
  };

  const handleOptionRemove = (index: number) => {
    const updatedOptions = currentQuestion.options?.filter((_, i) => i !== index) || [];
    handleQuestionChange('options', updatedOptions);
  };

  const calculateTotalPoints = () => {
    return formData.questions?.reduce((total, question) => total + question.points, 0) || 0;
  };

  return (
    <div className="quiz-form">
      <div className="form-header">
        <h3>
          {quiz ? t('quizzes.editTitle') : t('quizzes.createTitle')}
        </h3>
        <Button variant="secondary" onClick={onCancel}>
          {t('common.cancel')}
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="form">
        {/* Basic Information */}
        <div className="form-section">
          <h4>{t('quizzes.sections.basicInfo')}</h4>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="title">{t('quizzes.fields.title')} *</label>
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
              <label htmlFor="instructor">{t('quizzes.fields.instructor')} *</label>
              <input
                type="text"
                id="instructor"
                value={formData.instructor || ''}
                onChange={(e) => handleInputChange('instructor', e.target.value)}
                className={errors.instructor ? 'error' : ''}
                maxLength={100}
              />
              {errors.instructor && <span className="error-message">{errors.instructor}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">{t('quizzes.fields.description')} *</label>
            <textarea
              id="description"
              value={formData.description || ''}
              onChange={(e) => handleInputChange('description', e.target.value)}
              className={errors.description ? 'error' : ''}
              rows={3}
              maxLength={1000}
            />
            {errors.description && <span className="error-message">{errors.description}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="course">{t('quizzes.fields.course')} *</label>
              <input
                type="text"
                id="course"
                value={formData.course || ''}
                onChange={(e) => handleInputChange('course', e.target.value)}
                className={errors.course ? 'error' : ''}
                maxLength={100}
              />
              {errors.course && <span className="error-message">{errors.course}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="courseCode">{t('quizzes.fields.courseCode')} *</label>
              <input
                type="text"
                id="courseCode"
                value={formData.courseCode || ''}
                onChange={(e) => handleInputChange('courseCode', e.target.value.toUpperCase())}
                className={errors.courseCode ? 'error' : ''}
                maxLength={20}
              />
              {errors.courseCode && <span className="error-message">{errors.courseCode}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="semester">{t('quizzes.fields.semester')} *</label>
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
              <label htmlFor="academicYear">{t('quizzes.fields.academicYear')} *</label>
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
        </div>

        {/* Quiz Settings */}
        <div className="form-section">
          <h4>{t('quizzes.sections.quizSettings')}</h4>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="type">{t('quizzes.fields.type')}</label>
              <select
                id="type"
                value={formData.type || 'quiz'}
                onChange={(e) => handleInputChange('type', e.target.value)}
              >
                <option value="quiz">{t('quizzes.types.quiz')}</option>
                <option value="midterm">{t('quizzes.types.midterm')}</option>
                <option value="final">{t('quizzes.types.final')}</option>
                <option value="assignment">{t('quizzes.types.assignment')}</option>
                <option value="project">{t('quizzes.types.project')}</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="difficulty">{t('quizzes.fields.difficulty')}</label>
              <select
                id="difficulty"
                value={formData.difficulty || 'medium'}
                onChange={(e) => handleInputChange('difficulty', e.target.value)}
              >
                <option value="easy">{t('quizzes.difficulties.easy')}</option>
                <option value="medium">{t('quizzes.difficulties.medium')}</option>
                <option value="hard">{t('quizzes.difficulties.hard')}</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="duration">{t('quizzes.fields.duration')} (minutes)</label>
              <input
                type="number"
                id="duration"
                value={formData.duration || 60}
                onChange={(e) => handleInputChange('duration', parseInt(e.target.value))}
                min="1"
                max="300"
              />
            </div>

            <div className="form-group">
              <label htmlFor="maxAttempts">{t('quizzes.fields.maxAttempts')}</label>
              <input
                type="number"
                id="maxAttempts"
                value={formData.maxAttempts || 1}
                onChange={(e) => handleInputChange('maxAttempts', parseInt(e.target.value))}
                min="1"
                max="10"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="totalPoints">{t('quizzes.fields.totalPoints')}</label>
              <input
                type="number"
                id="totalPoints"
                value={formData.totalPoints || 100}
                onChange={(e) => handleInputChange('totalPoints', parseInt(e.target.value))}
                min="1"
                max="1000"
              />
            </div>

            <div className="form-group">
              <label htmlFor="passingScore">{t('quizzes.fields.passingScore')}</label>
              <input
                type="number"
                id="passingScore"
                value={formData.passingScore || 60}
                onChange={(e) => handleInputChange('passingScore', parseInt(e.target.value))}
                min="0"
                max={formData.totalPoints || 1000}
                className={errors.passingScore ? 'error' : ''}
              />
              {errors.passingScore && <span className="error-message">{errors.passingScore}</span>}
            </div>
          </div>
        </div>

        {/* Schedule */}
        <div className="form-section">
          <h4>{t('quizzes.sections.schedule')}</h4>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="scheduledStart">{t('quizzes.fields.scheduledStart')} *</label>
              <input
                type="datetime-local"
                id="scheduledStart"
                value={formData.scheduledStart || ''}
                onChange={(e) => handleInputChange('scheduledStart', e.target.value)}
                className={errors.scheduledStart ? 'error' : ''}
              />
              {errors.scheduledStart && <span className="error-message">{errors.scheduledStart}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="scheduledEnd">{t('quizzes.fields.scheduledEnd')} *</label>
              <input
                type="datetime-local"
                id="scheduledEnd"
                value={formData.scheduledEnd || ''}
                onChange={(e) => handleInputChange('scheduledEnd', e.target.value)}
                className={errors.scheduledEnd ? 'error' : ''}
              />
              {errors.scheduledEnd && <span className="error-message">{errors.scheduledEnd}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="timeLimit">{t('quizzes.fields.timeLimit')} (minutes)</label>
            <input
              type="number"
              id="timeLimit"
              value={formData.timeLimit || 60}
              onChange={(e) => handleInputChange('timeLimit', parseInt(e.target.value))}
              min="1"
              max="300"
            />
          </div>
        </div>

        {/* Questions */}
        <div className="form-section">
          <h4>{t('quizzes.sections.questions')} ({formData.questions?.length || 0})</h4>
          
          {errors.questions && <span className="error-message">{errors.questions}</span>}
          
          {/* Add Question Form */}
          <div className="question-form">
            <div className="form-group">
              <label>{t('quizzes.fields.questionText')}</label>
              <textarea
                value={currentQuestion.questionText || ''}
                onChange={(e) => handleQuestionChange('questionText', e.target.value)}
                rows={2}
                maxLength={1000}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>{t('quizzes.fields.questionType')}</label>
                <select
                  value={currentQuestion.questionType || 'multiple-choice'}
                  onChange={(e) => handleQuestionChange('questionType', e.target.value)}
                >
                  <option value="multiple-choice">{t('quizzes.questionTypes.multipleChoice')}</option>
                  <option value="true-false">{t('quizzes.questionTypes.trueFalse')}</option>
                  <option value="short-answer">{t('quizzes.questionTypes.shortAnswer')}</option>
                  <option value="essay">{t('quizzes.questionTypes.essay')}</option>
                  <option value="fill-blank">{t('quizzes.questionTypes.fillBlank')}</option>
                </select>
              </div>

              <div className="form-group">
                <label>{t('quizzes.fields.points')}</label>
                <input
                  type="number"
                  value={currentQuestion.points || 10}
                  onChange={(e) => handleQuestionChange('points', parseFloat(e.target.value))}
                  min="0.5"
                  max="100"
                  step="0.5"
                />
              </div>
            </div>

            {/* Options for multiple choice */}
            {currentQuestion.questionType === 'multiple-choice' && (
              <div className="options-section">
                <label>{t('quizzes.fields.options')}</label>
                {currentQuestion.options?.map((option, index) => (
                  <div key={index} className="option-item">
                    <input
                      type="text"
                      value={option.text}
                      onChange={(e) => handleOptionChange(index, 'text', e.target.value)}
                      placeholder={t('quizzes.fields.optionText')}
                    />
                    <label>
                      <input
                        type="checkbox"
                        checked={option.isCorrect}
                        onChange={(e) => handleOptionChange(index, 'isCorrect', e.target.checked)}
                      />
                      {t('quizzes.fields.correct')}
                    </label>
                    <Button
                      type="button"
                      variant="danger"
                      size="small"
                      onClick={() => handleOptionRemove(index)}
                    >
                      {t('common.remove')}
                    </Button>
                  </div>
                ))}
                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleOptionAdd}
                >
                  {t('quizzes.addOption')}
                </Button>
              </div>
            )}

            {/* Correct answer for other types */}
            {currentQuestion.questionType !== 'multiple-choice' && (
              <div className="form-group">
                <label>{t('quizzes.fields.correctAnswer')}</label>
                <input
                  type="text"
                  value={currentQuestion.correctAnswer || ''}
                  onChange={(e) => handleQuestionChange('correctAnswer', e.target.value)}
                  maxLength={1000}
                />
              </div>
            )}

            <div className="form-group">
              <label>{t('quizzes.fields.explanation')}</label>
              <textarea
                value={currentQuestion.explanation || ''}
                onChange={(e) => handleQuestionChange('explanation', e.target.value)}
                rows={2}
                maxLength={1000}
              />
            </div>

            <Button
              type="button"
              variant="primary"
              onClick={handleQuestionAdd}
              disabled={!currentQuestion.questionText?.trim()}
            >
              {t('quizzes.addQuestion')}
            </Button>
          </div>

          {/* Questions List */}
          <div className="questions-list">
            {formData.questions?.map((question, index) => (
              <div key={index} className="question-item">
                <div className="question-header">
                  <span className="question-number">{index + 1}.</span>
                  <span className="question-points">({question.points} {t('quizzes.fields.points')})</span>
                  <Button
                    type="button"
                    variant="danger"
                    size="small"
                    onClick={() => handleQuestionRemove(index)}
                  >
                    {t('common.remove')}
                  </Button>
                </div>
                <div className="question-text">{question.questionText}</div>
                <div className="question-meta">
                  <span className="question-type">{t(`quizzes.questionTypes.${question.questionType}`)}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="total-points">
            <strong>{t('quizzes.fields.totalPoints')}: {calculateTotalPoints()}</strong>
          </div>
        </div>

        {/* Additional Settings */}
        <div className="form-section">
          <h4>{t('quizzes.sections.additionalSettings')}</h4>
          
          <div className="form-group">
            <label htmlFor="instructions">{t('quizzes.fields.instructions')}</label>
            <textarea
              id="instructions"
              value={formData.instructions || ''}
              onChange={(e) => handleInputChange('instructions', e.target.value)}
              rows={3}
              maxLength={2000}
            />
          </div>

          <div className="form-row">
            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  checked={formData.isTimed || false}
                  onChange={(e) => handleInputChange('isTimed', e.target.checked)}
                />
                {t('quizzes.fields.isTimed')}
              </label>
            </div>

            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  checked={formData.allowReview || false}
                  onChange={(e) => handleInputChange('allowReview', e.target.checked)}
                />
                {t('quizzes.fields.allowReview')}
              </label>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  checked={formData.showCorrectAnswers || false}
                  onChange={(e) => handleInputChange('showCorrectAnswers', e.target.checked)}
                />
                {t('quizzes.fields.showCorrectAnswers')}
              </label>
            </div>

            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  checked={formData.randomizeQuestions || false}
                  onChange={(e) => handleInputChange('randomizeQuestions', e.target.checked)}
                />
                {t('quizzes.fields.randomizeQuestions')}
              </label>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  checked={formData.randomizeOptions || false}
                  onChange={(e) => handleInputChange('randomizeOptions', e.target.checked)}
                />
                {t('quizzes.fields.randomizeOptions')}
              </label>
            </div>

            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  checked={formData.requirePassword || false}
                  onChange={(e) => handleInputChange('requirePassword', e.target.checked)}
                />
                {t('quizzes.fields.requirePassword')}
              </label>
            </div>
          </div>

          {formData.requirePassword && (
            <div className="form-group">
              <label htmlFor="password">{t('quizzes.fields.password')}</label>
              <input
                type="password"
                id="password"
                value={formData.password || ''}
                onChange={(e) => handleInputChange('password', e.target.value)}
                maxLength={50}
              />
            </div>
          )}
        </div>

        {/* Tags and Prerequisites */}
        <div className="form-section">
          <h4>{t('quizzes.sections.tagsAndPrerequisites')}</h4>
          
          <div className="form-group">
            <label>{t('quizzes.fields.tags')}</label>
            <div className="tags-input">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                placeholder={t('quizzes.tagsPlaceholder')}
                maxLength={50}
              />
              <Button type="button" variant="secondary" onClick={handleTagAdd}>
                {t('quizzes.addTag')}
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

          <div className="form-group">
            <label>{t('quizzes.fields.prerequisites')}</label>
            <div className="prerequisites-input">
              <input
                type="text"
                value={prerequisiteInput}
                onChange={(e) => setPrerequisiteInput(e.target.value)}
                placeholder={t('quizzes.prerequisitesPlaceholder')}
                maxLength={200}
              />
              <Button type="button" variant="secondary" onClick={handlePrerequisiteAdd}>
                {t('quizzes.addPrerequisite')}
              </Button>
            </div>
            <div className="prerequisites-list">
              {formData.prerequisites?.map((prereq, index) => (
                <span key={index} className="prerequisite">
                  {prereq}
                  <button
                    type="button"
                    onClick={() => handlePrerequisiteRemove(prereq)}
                    className="prerequisite-remove"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="form-actions">
          <Button type="submit" variant="primary">
            {quiz ? t('common.update') : t('common.create')}
          </Button>
          <Button type="button" variant="secondary" onClick={onCancel}>
            {t('common.cancel')}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default QuizForm;
