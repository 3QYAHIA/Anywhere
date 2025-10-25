import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { logout } from '../store/authSlice';
import { useLanguage } from '../contexts/LanguageContext';
import Header from './Header';
import Container from './Container';
import Card from './Card';
import Button from './Button';
import Sidebar from './Sidebar';
import MobileMenuToggle from './MobileMenuToggle';
import LanguageSwitcher from './LanguageSwitcher';
import AnnouncementList from './AnnouncementList';
import QuizList from './QuizList';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const { t } = useLanguage();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'announcements' | 'quizzes'>('announcements');

  const handleLogout = () => {
    dispatch(logout());
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="dashboard-container">
      <Sidebar 
        className={sidebarOpen ? 'open' : ''} 
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
      
      {sidebarOpen && (
        <div 
          className="mobile-overlay open" 
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      <div className="dashboard-content">
        <Header title={t('dashboard.title')}>
          <LanguageSwitcher />
          <MobileMenuToggle isOpen={sidebarOpen} onToggle={toggleSidebar} />
          <span>{t('dashboard.welcomeMessage', { name: user?.name })}</span>
          <Button 
            variant="danger" 
            size="small" 
            onClick={handleLogout}
          >
            {t('common.logout')}
          </Button>
        </Header>
        
        <main className="dashboard-main">
          <Container maxWidth="lg">
            {/* Tab Content */}
            <div className="tab-content">
              {activeTab === 'announcements' && (
                <AnnouncementList 
                  showActions={true} 
                  activeTab={activeTab}
                  onTabChange={setActiveTab}
                />
              )}
              {activeTab === 'quizzes' && (
                <QuizList 
                  showActions={true} 
                  activeTab={activeTab}
                  onTabChange={setActiveTab}
                />
              )}
            </div>
          </Container>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
