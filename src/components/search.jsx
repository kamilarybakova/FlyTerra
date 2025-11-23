import React from "react";
import BannerImage from "../pages/assets/ic_background.png";
import Navbar from "./Navbar";
import { FaPlaneDeparture, FaHotel, FaPlane } from "react-icons/fa";
import { useTranslation } from 'react-i18next';

const Home = () => {
  const { t } = useTranslation();

  return (
    <div className="home-container">
      {/* Banner Section */}
      <div className="hero-section">
        <Navbar />

        <img className="hero-image" src={BannerImage} alt="banner" />        
        <div className="hero-content">
          <h2 className="hero-subtitle">{t('home.heroSubtitle')}</h2>

          <h1 className="hero-title">{t('home.heroTitle')}</h1>

          <p className="hero-description">
            {t('home.heroDescription')}
          </p>
        </div>
      </div>

      {/* Search Box */}
      <div className="search-card">
        {/* Tabs */}
        <div className="tabs">
          <div className="tab active">
            <FaPlaneDeparture />
            <span>{t('home.tabs.tours')}</span>
          </div>
          {/* <div className="tab">
            <FaPlane />
            <span>{t('home.tabs.flights')}</span>
          </div>
          <div className="tab">
            <FaHotel />
            <span>{t('home.tabs.stays')}</span>
          </div> */}
        </div>

        {/* Form */}
        <div className="search-grid">
          <div className="search-item">
            <label>{t('home.search.destination')}</label>
            <input placeholder={t('home.search.destinationPlaceholder')} />
          </div>

          <div className="search-item">
            <label>{t('home.search.tourType')}</label>
            <select>
              <option>{t('home.search.tourTypes.all')}</option>
              <option>{t('home.search.tourTypes.adventure')}</option>
              <option>{t('home.search.tourTypes.cultural')}</option>
              <option>{t('home.search.tourTypes.beach')}</option>
              <option>{t('home.search.tourTypes.family')}</option>
              <option>{t('home.search.tourTypes.honeymoon')}</option>
            </select>
          </div>

          <div className="search-item">
            <label>{t('home.search.departureDate')}</label>
            <input placeholder={t('home.search.departureDatePlaceholder')} />
          </div>

          <div className="search-item">
            <label>{t('home.search.travelers')}</label>
            <input placeholder={t('home.search.travelersPlaceholder')} />
          </div>

          <button className="search-button">{t('home.search.searchButton')}</button>
        </div>
      </div>
    </div>
  );
};

export default Home;