import React, { useRef, useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useTranslation } from 'react-i18next';
import { api } from '../api/api';
import { useNavigate } from 'react-router-dom';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { EffectCoverflow, Pagination, Navigation, Autoplay } from 'swiper/modules';

function LastMinuteTours() {
  const { t } = useTranslation();
  const navigate = useNavigate(); 

  const navigationPrevRef = useRef(null);
  const navigationNextRef = useRef(null);

  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTours = async () => {
      try {
        const response = await api.get("/hot-tours/"); 
        const data = response.data;
        const formatted = data.map((item, index) => ({
          id: item.id,
          country: item.to_city?.name ?? "Unknown",
          date: `${item.departure_date} · ${item.nights} nights`,
          image: item.image 
        }));

        setTours(formatted);
      } catch (error) {
        console.error("Failed to fetch tours:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTours();
  }, []);


  if (loading) {
    return <div style={{ textAlign: "center", padding: "40px" }}>Loading...</div>;
  }

  if (!loading && tours.length === 0) {
    return <div style={{ textAlign: "center", padding: "40px" }}>No tours found</div>;
  }

  const handleViewTour = (id) => {
    navigate(`/tour/${id}`);
  };


  const handleSeeMore = () => {
    navigate(`/tours/`);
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
                    onClick={() => handleViewTour(tour.id)}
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
