import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './Sidebar.css';

interface SidebarProps {
  className?: string;
  activeTab?: 'announcements' | 'quizzes';
  onTabChange?: (tab: 'announcements' | 'quizzes') => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  className = '', 
  activeTab = 'announcements',
  onTabChange 
}) => {
  const { t } = useLanguage();

  const handleNavClick = (tab: 'announcements' | 'quizzes') => {
    if (onTabChange) {
      onTabChange(tab);
    }
  };

  return (
    <aside className={`sidebar ${className}`}>
      <nav className="sidebar-nav">
        <ul className="sidebar-list">
          <li className="sidebar-item">
            <button 
              className={`sidebar-link ${activeTab === 'announcements' ? 'active' : ''}`}
              onClick={() => handleNavClick('announcements')}
            >
              <span className="sidebar-icon">📊</span>
              <span className="sidebar-text">{t('navigation.dashboard')}</span>
            </button>
          </li>
          <li className="sidebar-item">
            <button 
              className={`sidebar-link ${activeTab === 'announcements' ? 'active' : ''}`}
              onClick={() => handleNavClick('announcements')}
            >
              <span className="sidebar-icon">📢</span>
              <span className="sidebar-text">{t('navigation.announcements')}</span>
            </button>
          </li>
          <li className="sidebar-item">
            <button 
              className={`sidebar-link ${activeTab === 'quizzes' ? 'active' : ''}`}
              onClick={() => handleNavClick('quizzes')}
            >
              <span className="sidebar-icon">📝</span>
              <span className="sidebar-text">{t('navigation.quizzes')}</span>
            </button>
          </li>
          <li className="sidebar-item">
            <button className="sidebar-link">
              <span className="sidebar-icon">📈</span>
              <span className="sidebar-text">{t('navigation.grades')}</span>
            </button>
          </li>
          <li className="sidebar-item">
            <button className="sidebar-link">
              <span className="sidebar-icon">👤</span>
              <span className="sidebar-text">{t('navigation.profile')}</span>
            </button>
          </li>
          <li className="sidebar-item">
            <button className="sidebar-link">
              <span className="sidebar-icon">⚙️</span>
              <span className="sidebar-text">{t('navigation.settings')}</span>
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
