import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useTranslation } from 'react-i18next';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { EffectCoverflow, Pagination, Navigation, Autoplay } from 'swiper/modules';

function LastMinuteTours() {
  const { t } = useTranslation();

  const navigationPrevRef = useRef(null);
  const navigationNextRef = useRef(null);

  const tours = [
    {
      id: 1,
      country: 'Maldives',
      date: 'Dec 15 - Dec 22',
      image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80'
    },
    {
      id: 2,
      country: 'Switzerland',
      date: 'Jan 5 - Jan 12',
      image: 'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?w=800&q=80'
    },
    {
      id: 3,
      country: 'Japan',
      date: 'Feb 10 - Feb 17',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80'
    },
    {
      id: 4,
      country: 'Greece',
      date: 'Mar 20 - Mar 27',
      image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80'
    },
    {
      id: 5,
      country: 'Iceland',
      date: 'Apr 8 - Apr 15',
      image: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=800&q=80'
    },
    {
      id: 6,
      country: 'Iceland',
      date: 'Apr 8 - Apr 15',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80'
    },
    {
      id: 7,
      country: 'Greece',
      date: 'Mar 20 - Mar 27',
      image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80'
    },
    {
      id: 8,
      country: 'Iceland',
      date: 'Apr 8 - Apr 15',
      image: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=800&q=80'
    },
    {
      id: 9,
      country: 'Iceland',
      date: 'Apr 8 - Apr 15',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80'
    }
  ];

  const handleViewTour = (country) => {
    console.log(`Viewing tour for ${country}`);
  };

  const handleSeeMore = () => {
    console.log('See more clicked');
  };

  return (
    <div className="last-minute-carousel">
      <div className="header-row">
        <div className="header-content">
          <h2 className="title">{t("lastMinuteTours.title")}</h2>
          <p className="subtitle">
            {t("lastMinuteTours.subtitle")}
          </p>
        </div>
        <button className="see-more-btn" onClick={handleSeeMore}>
          {t("lastMinuteTours.seeMore")} →
        </button>
      </div>

      <div style={{ position: 'relative' }}>
        <Swiper
          effect={'coverflow'}
          grabCursor={true}
          allowTouchMove={true}
          slidesPerView={3}
          initialSlide={4}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          speed={600}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 300,
            modifier: 1,
            slideShadows: false,
          }}
          pagination={{ 
            clickable: true,
          }}
          navigation={{
            prevEl: navigationPrevRef.current,
            nextEl: navigationNextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = navigationPrevRef.current;
            swiper.params.navigation.nextEl = navigationNextRef.current;
          }}
          modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
          className="swiper_container"
        >
          {tours.map((tour) => (
            <SwiperSlide key={tour.id}>
              <div className="tour-card">
                <div 
                  className="tour-card-image"
                  style={{ backgroundImage: `url(${tour.image})` }}
                >
                  <div className="tour-card-overlay"></div>
                </div>
                <div className="tour-card-content">
                  <h3 className="tour-country">{tour.country}</h3>
                  <p className="tour-date">{tour.date}</p>
                  <button 
                    className="tour-view-btn"
                    onClick={() => handleViewTour(tour.country)}
                  >
                    VIEW
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default LastMinuteTours;