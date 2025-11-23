import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import './Landing.css';

import backgroundImage from '../assets/ic_background.png';
import travelIcon from '../assets/ic_language.svg';
import languageIcon from '../assets/ic_language.svg';

import Search from '../../components/search';
import LastMinuteTours from '../../components/last_minute_tours';
import Destinations from '../../components/top_destinations';
import News from '../../components/news';
import Footer from '../../components/footer';


function Landing() {
  const { t, i18n } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
   <div className="App">
      <Search />
      <LastMinuteTours /> 
      <Destinations />
      <News />
      <Footer/>
    </div>
  );
}

export default Landing;