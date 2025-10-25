import React from 'react';
import './Header.css';

interface HeaderProps {
  title: string;
  children?: React.ReactNode;
  className?: string;
}

const Header: React.FC<HeaderProps> = ({
  title,
  children,
  className = '',
}) => {
  return (
    <header className={`header ${className}`}>
      <div className="header__top">
        <h1 className="header__title">{title}</h1>
        <div className="header__content">
          {children}
        </div>
      </div>
    </header>
  );
};

export default Header;
