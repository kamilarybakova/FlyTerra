import React, { useRef, useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useTranslation } from 'react-i18next';
import { api } from "../api/api";

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { EffectCoverflow, Pagination, Navigation, Autoplay } from 'swiper/modules';

function TopDestinations() {
  const { t } = useTranslation();

  const navigationPrevRef = useRef(null);
  const navigationNextRef = useRef(null);

  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const response = await api.get("/tours/destinations/");

        const data = response.data ?? [];

        const limited = data.slice(0, 9);

        const formatted = limited.map((item) => ({
          id: item.id,
          name: item.name,
          country: item.country,
          image_url: item.image_url
        }));

        setDestinations(formatted);
      } catch (error) {
        console.error("Failed to fetch destinations:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, []);

  // LOADING
  if (loading) {
    return <div style={{ textAlign: "center", padding: 40 }}>Loading...</div>;
  }

  // EMPTY RESPONSE
  if (!loading && destinations.length === 0) {
    return <div style={{ textAlign: "center", padding: 40 }}>No destinations found</div>;
  }

  const handleViewDestination = (country) => {
    console.log(`Viewing destination for ${country}`);
  };

  const handleSeeMore = () => {
    console.log("See more clicked");
  };

  return (
    <div className="top-destinations-section">
      <div className="header-row">
        <div className="header-content">
          <h2 className="title">{t("topDestinations.title")}</h2>
          <p className="subtitle">{t("topDestinations.subtitle")}</p>
        </div>

        {/* <button className="see-more-btn" onClick={handleSeeMore}>
          {t("topDestinations.seeMore")} →
        </button> */}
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
              style={{ backgroundImage: `url(${destination.image_url})` }}
            />
            <div className="destination-info">
              <h3 className="destination-name">
                {destination.name}, {destination.country}
              </h3>
              <p className="destination-services">Flights • Hotels • Resorts</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TopDestinations;
