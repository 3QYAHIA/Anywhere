import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from './store';
import { LanguageProvider } from './contexts/LanguageContext';
import { initializeLanguage } from './i18n';
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import './App.css';
import './styles/rtl.css';

const App: React.FC = () => {
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);

  useEffect(() => {
    initializeLanguage();
  }, []);

  return (
    <LanguageProvider>
      <div className="App">
        {isAuthenticated ? <Dashboard /> : <Home />}
      </div>
    </LanguageProvider>
  );
};

export default App;
