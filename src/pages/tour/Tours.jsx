import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import NavbarBlue from "../../components/navbar_blue";
import Footer from "../../components/footer";
import { FaPlaneDeparture } from "react-icons/fa";
import "./Tours.css";
import { api } from "../../api/api";

function Tours() {
  const { t } = useTranslation();
  const [tours, setTours] = useState([]);

  useEffect(() => {
    const fetchTours = async () => {
      try {
        const response = await api.get("/tours/");
        const data = response.data ?? [];

        const formatted = data.map((item) => ({
          id: item.id,
          title: item.title,
          description: item.description,
          image: item.image,
          price_range: item.price_range,
          is_hot: item.is_hot,
        }));

        setTours(formatted);
      } catch (error) {
        console.error("Failed to fetch tours:", error);
      }
    };

    fetchTours();
  }, []);

  return (
    <div className="App">
      <NavbarBlue />

      <div className="tours-header">
        <h1>Available Tours</h1>
        <p>Find yourself a tour that suits you best!</p>
      </div>

      {/* Search Box */}
      <div className="search-card">
        <div className="search-grid">
          <div className="search-item">
            <label>{t("home.search.destination")}</label>
            <input placeholder={t("home.search.destinationPlaceholder")} />
          </div>

          <div className="search-item">
            <label>{t("home.search.tourType")}</label>
            <select>
              <option>{t("home.search.tourTypes.all")}</option>
              <option>{t("home.search.tourTypes.adventure")}</option>
              <option>{t("home.search.tourTypes.cultural")}</option>
              <option>{t("home.search.tourTypes.beach")}</option>
              <option>{t("home.search.tourTypes.family")}</option>
              <option>{t("home.search.tourTypes.honeymoon")}</option>
            </select>
          </div>

          <div className="search-item">
            <label>{t("home.search.departureDate")}</label>
            <input placeholder={t("home.search.departureDatePlaceholder")} />
          </div>

          <div className="search-item">
            <label>{t("home.search.travelers")}</label>
            <input placeholder={t("home.search.travelersPlaceholder")} />
          </div>

          <button className="search-button">
            {t("home.search.searchButton")}
          </button>
        </div>
      </div>


      {/* Tours Grid */}
      <div className="tours-grid">
        {tours.map((tour) => (
          <div key={tour.id} className="tour-detail-card">
            <div className="tour-row">
              <img
                src={tour.image}
                alt={tour.title}
                className="tour-image-left"
              />

              <div className="tour-info-right">
                <h3>{tour.title}</h3>
                <p className="desc">{tour.description}</p>

                <p className={tour.is_hot ? "price hot" : "price normal"}>
                  ${tour.price_range.min} - ${tour.price_range.max}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
}

export default Tours;
