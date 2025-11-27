import React from "react";
import { MdTravelExplore } from "react-icons/md";
import { FiLogOut } from "react-icons/fi"; // logout icon
import { useTranslation } from 'react-i18next';
import languageIcon from '../pages/assets/ic_language.svg';
import { Link } from 'react-router-dom'; 
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { i18n, t } = useTranslation();
  const navigate = useNavigate(); 

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const accessToken = localStorage.getItem("access");

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    window.location.reload(); 
  };

  const handleLNavigation = () => {
    navigate('/tours/')
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <button className="tours-btn"  onClick={handleLNavigation} >
          <MdTravelExplore size={20} />
          <span>{t('main.tours')}</span>
        </button>
      </div>

      <div className="nav-center">
        <h1 className="logo-text">FlyTerra</h1>
      </div>

      <div className="nav-right">
        <div className="lang-dropdown">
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
        </div>

        {accessToken ? (
          <button 
            className="logout-btn"
            onClick={handleLogout}
            title="Sign out"
          >
            <FiLogOut size={22} />
          </button>
        ) : (
          <>
            <Link to="/login" className="signin-btn">
              {t('login.loginButton')}
            </Link>

            <Link to="/signup" className="signup-btn">
              {t('login.signUp')}
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
