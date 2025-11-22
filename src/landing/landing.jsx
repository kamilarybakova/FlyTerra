// ============================================
// Landing.js – Navbar ABOVE the background image
// ============================================
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import './Landing.css';

// Assets
import backgroundImage from '../assets/ic_background.png';
import travelIcon from '../assets/ic_language.svg';
import languageIcon from '../assets/ic_language.svg';

function Landing() {
  const { t, i18n } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const changeLanguage = (lng) => i18n.changeLanguage(lng);

  return (
    <div className="landing-wrapper">

      <header className="landing-navbar">
        <div className="navbar-inner">

          {/* LEFT: Tours */}
          <Link to="/tours" className="tours-link">
            <img src={travelIcon} alt="Tours" className="tours-icon" />
            <span>{t('Tours')}</span>
          </Link>

          {/* CENTER: FlyTerra */}
          <Link to="/" className="logo-center">
            FlyTerra
          </Link>

          {/* RIGHT: Language + Login + Sign Up */}
          <div className="navbar-right">
            <div className="language-selector">
              <img src={languageIcon} alt="Lang" className="lang-icon" />
              <select
                value={i18n.language}
                onChange={(e) => changeLanguage(e.target.value)}
                className="lang-select"
              >
                <option value="en">EN</option>
                <option value="ru">RU</option>
                <option value="kg">KG</option>
              </select>
            </div>

            <Link to="/login" className="auth-link">{t('Login')}</Link>
            <Link to="/signup" className="btn-signup">{t('Signup')}</Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
          <Link to="/tours" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
            {t('nav.tours')}
          </Link>
          <Link to="/login" className="mobile-link" onClick={() => setMobileMenuOpen(false)}>
            {t('nav.login')}
          </Link>
          <Link to="/signup" className="mobile-link btn-signup-mobile" onClick={() => setMobileMenuOpen(false)}>
            {t('nav.signup')}
          </Link>
        </div>
      </header>

      <div className="hero-section">
        <div className="hero-background"></div>

        <div className="hero-text">
          <h1>
            Helping Others
          </h1>
          <h2>
            Live & Travel
          </h2>
          <p>Special offers to suit your plan</p>
        </div>
      </div>

      {/* Background image – appears BELOW the navbar */}
      <div className="landing-background"></div>

      {/* <section className="last-minute-section">
        <div className="container">
          <h2 className="section-title">Last Minute Tours</h2>
          <p className="section-description">
            Going somewhere to celebrate this season? Whether you’re going home or somewhere to roam, 
            we’ve got the travel tools to get you to your destination.
          </p>
          <Link to="/tours" className="btn-see-all">
            See All
          </Link>
        </div>
    </section> */}
    </div>
  );
}

export default Landing;