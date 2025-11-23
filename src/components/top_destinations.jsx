import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useTranslation } from 'react-i18next';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { EffectCoverflow, Pagination, Navigation, Autoplay } from 'swiper/modules';

function TopDestinations() {
  const { t } = useTranslation();

  const navigationPrevRef = useRef(null);
  const navigationNextRef = useRef(null);

  const destinations = [
    {
      id: 1,
      country: 'Japan',
      city: 'Tokyo',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&q=80'
    },
    {
      id: 2,
      country: 'France',
      city: 'Paris',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&q=80'
    },
    {
      id: 3,
      country: 'Italy',
      city: 'Rome',
      image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400&q=80'
    },
    {
      id: 4,
      country: 'Greece',
      city: 'Santorini',
      image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=400&q=80'
    },
    {
      id: 5,
      country: 'Thailand',
      city: 'Bangkok',
      image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=400&q=80'
    },
    {
      id: 6,
      country: 'UAE',
      city: 'Dubai',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&q=80'
    },
    {
      id: 7,
      country: 'USA',
      city: 'New York',
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&q=80'
    },
    {
      id: 8,
      country: 'Spain',
      city: 'Barcelona',
      image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=400&q=80'
    },
    {
      id: 9,
      country: 'Turkey',
      city: 'Istanbul',
      image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=400&q=80'
    }
  ];

  const handleViewDestination = (country) => {
    console.log(`Viewing destination for ${country}`);
  };

  const handleSeeMore = () => {
    console.log('See more clicked');
  };

  return (
    <div className="top-destinations-section">
      <div className="header-row">
        <div className="header-content">
          <h2 className="title">{t("topDestinations.title")}</h2>
          <p className="subtitle">{t("topDestinations.subtitle")}</p>
        </div>

        <button className="see-more-btn" onClick={handleSeeMore}>
          {t("topDestinations.seeMore")} →
        </button>
      </div>

      <div className="destinations-grid">
        {destinations.map((destination) => (
          <div 
            key={destination.id} 
            className="destination-card"
            onClick={() => handleViewDestination(destination.country)}
          >
            <div 
              className="destination-image"
              style={{ backgroundImage: `url(${destination.image})` }}
            />
            <div className="destination-info">
              <h3 className="destination-name">{destination.country}, {destination.city}</h3>
              <p className="destination-services">Flights • Hotels • Resorts</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TopDestinations;