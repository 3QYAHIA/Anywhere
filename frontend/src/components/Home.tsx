import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../store/authSlice';
import { useLanguage } from '../contexts/LanguageContext';
import Container from './Container';
import Card from './Card';
import Button from './Button';
import LanguageSwitcher from './LanguageSwitcher';
import AuthForm from './AuthForm';
import './Home.css';

const Home: React.FC = () => {
  const dispatch = useDispatch();
  const { t } = useLanguage();
  const [showAuthForm, setShowAuthForm] = useState(false);

  const handleLogin = () => {
    setShowAuthForm(true);
  };

  const handleAuthLogin = (email: string, password: string) => {
    // For now, just dispatch the login action with mock data
    // In a real app, you would validate credentials with the backend
    dispatch(login({
      id: '1',
      name: email.split('@')[0], // Use email prefix as name
      email: email,
      role: 'student'
    }));
  };

  const handleAuthSignUp = (email: string, password: string, name: string) => {
    // For now, just dispatch the login action with mock data
    // In a real app, you would create the account with the backend
    dispatch(login({
      id: '1',
      name: name,
      email: email,
      role: 'student'
    }));
  };

  const handleBackToHome = () => {
    setShowAuthForm(false);
  };

  const features = [
    {
      icon: '📢',
      title: t('home.features.announcements.title'),
      description: t('home.features.announcements.description')
    },
    {
      icon: '📝',
      title: t('home.features.quizzes.title'),
      description: t('home.features.quizzes.description')
    },
    {
      icon: '📊',
      title: t('home.features.grades.title'),
      description: t('home.features.grades.description')
    },
    {
      icon: '👤',
      title: t('home.features.profile.title'),
      description: t('home.features.profile.description')
    }
  ];

  return (
    <>
      {showAuthForm ? (
        <div className="auth-page">
          <div className="auth-language-switcher">
            <LanguageSwitcher />
          </div>
          <div className="auth-back-button">
            <Button 
              variant="secondary" 
              size="small"
              onClick={handleBackToHome}
            >
              ← {t('common.back')}
            </Button>
          </div>
          <AuthForm 
            onLogin={handleAuthLogin}
            onSignUp={handleAuthSignUp}
          />
        </div>
      ) : (
        <div className="home-container">
          <div className="home-language-switcher">
            <LanguageSwitcher />
          </div>
          
          <div className="home-hero">
            <Container maxWidth="lg" center>
              <div className="hero-content">
                <div className="hero-text">
                  <h1 className="hero-title">{t('home.title')}</h1>
                  <p className="hero-subtitle">{t('home.subtitle')}</p>
                  <p className="hero-description">{t('home.description')}</p>
                  <div className="hero-actions">
                    <Button 
                      variant="primary" 
                      size="large" 
                      onClick={handleLogin}
                      className="hero-button"
                    >
                      {t('home.loginButton')}
                    </Button>
                  </div>
                </div>
                <div className="hero-visual">
                  <div className="hero-card">
                    <div className="card-header">
                      <div className="card-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                    </div>
                    <div className="card-content">
                      <div className="mock-sidebar"></div>
                      <div className="mock-content">
                        <div className="mock-header"></div>
                        <div className="mock-cards">
                          <div className="mock-card"></div>
                          <div className="mock-card"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Container>
          </div>

          <div className="home-features">
            <Container maxWidth="lg" center={false}>
              <div className="features-grid">
                {features.map((feature, index) => (
                  <Card key={index} padding="medium" shadow="medium" className="feature-card">
                    <div className="feature-icon">{feature.icon}</div>
                    <h3 className="feature-title">{feature.title}</h3>
                    <p className="feature-description">{feature.description}</p>
                  </Card>
                ))}
              </div>
            </Container>
          </div>

          <div className="home-footer">
            <Container maxWidth="lg" center>
              <div className="footer-content">
                <div className="footer-text">
                  <h3>{t('home.footer.title')}</h3>
                  <p>{t('home.footer.description')}</p>
                </div>
                <div className="footer-actions">
                  <Button 
                    variant="secondary" 
                    size="medium" 
                    onClick={handleLogin}
                  >
                    {t('home.getStarted')}
                  </Button>
                </div>
              </div>
            </Container>
          </div>
        </div>
      )}
    </>
  );
};

export default Home;
