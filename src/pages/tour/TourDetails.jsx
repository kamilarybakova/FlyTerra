import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../../api/api";

import "./TourDetails.css";


function TourDetails() {
  const { id } = useParams();
  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTour = async () => {
      try {
        const response = await api.get(`/hot-tours/${id}/`);
        setTour(response.data);
      } catch (error) {
        console.error("Failed to load tour:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTour();
  }, [id]);

  if (loading) return <div className="td-loading">Загрузка...</div>;
  if (!tour) return <div className="td-error">Тур не найден</div>;

return (
  <div className="tour-page-vertical">

    {/* 1. ГЛАВНАЯ КАРТОЧКА С ВЕРТИКАЛЬНОЙ КАРТИНКОЙ СЛЕВА */}
    <div className="tour-main-card">
      <div className="tour-vertical-image">
        <img src={tour.image} alt={tour.title} />
      </div>

      <div className="tour-main-info">
        <h1 className="tour-title">{tour.title}</h1>
        <p className="tour-location">
          {tour.to_city?.country} • {tour.to_city?.name}
        </p>

        <div className="tour-tags">
          <span>{tour.nights} ночей</span>
          <span>Вылет {tour.departure_date}</span>
          <span>{tour.hotels_count} отелей</span>
        </div>

        <div className="tour-price-section">
          <div className="tour-price">
            от <strong>{tour.price_range?.min}$</strong>
            <span> – {tour.price_range?.max}$</span>
          </div>
          <button className="tour-book-btn">Забронировать</button>
        </div>

        <div className="tour-facts">
          <p><strong>Вылет из:</strong> {tour.from_city}</p>
          <p><strong>Продолжительность:</strong> {tour.nights} ночей</p>
        </div>
      </div>
    </div>

    {/* 2. ОПИСАНИЕ */}
    <div className="tour-desc-card">
      <h2>Описание тура</h2>
      <p className="tour-desc">{tour.description}</p>
    </div>

    {/* 3. ОТЕЛИ */}
    <div className="tour-hotels-card">
      <h2>Доступные отели ({tour.hotels_count})</h2>
      <div className="hotels-grid">
        {/* Здесь будут отели */}
        <div className="hotel-preview">Отель 1</div>
        <div className="hotel-preview">Отель 2</div>
        {/* ... */}
      </div>
    </div>

  </div>
);
}

export default TourDetails;
