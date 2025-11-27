import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import 'swiper/css';
import 'swiper/css/pagination';

import { Pagination, Autoplay } from 'swiper/modules';
import { api } from "../api/api";

function News() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await api.get('/articles/');

        const data = response.data ?? [];

        // Optionally limit the number of articles shown in the carousel
        const limited = data.slice(0, 9);

        const formatted = limited.map((article) => ({
          id: article.id,
          title: article.title,
          image: article.image || '/placeholder-news.jpg', // fallback image
          category: article.article_type_display || t('news.uncategorized'),
          publishedAt: article.published_at,
          readTime: article.read_time || 5,
        }));

        setNews(formatted);
      } catch (error) {
        console.error('Failed to fetch news articles:', error);
        // Optionally set fallback empty state or show toast
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });
  };

  const handleReadArticle = (articleId) => {
    navigate(`/articles/${articleId}`);
  };

  const handleSeeMore = () => {
    navigate('/articles');
  };

  if (loading) {
    return null; // Or show a skeleton loader if preferred
  }

  return (
    <div className="news-section">
      <div className="news-header-row">
        <div className="header-content">
          <h2 className="title">{t('news.title')}</h2>
          <p className="subtitle">{t('news.subtitle')}</p>
        </div>

        <button className="see-more-btn" onClick={handleSeeMore}>
          {t('news.seeMore')} →
        </button>
      </div>

      <div className="news-swiper-wrapper">
        <Swiper
          grabCursor
          slidesPerView={3}
          spaceBetween={30}
          loop
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          speed={600}
          modules={[Pagination, Autoplay]}
          className="news-swiper"
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {news.map((article) => (
            <SwiperSlide key={article.id}>
              <div
                className="news-card"
                onClick={() => handleReadArticle(article.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && handleReadArticle(article.id)}
              >
                <div
                  className="news-image"
                  style={{ backgroundImage: `url(${article.image})` }}
                >
                </div>

                <div className="news-content">
                  <p className="news-date">
                    {formatDate(article.publishedAt)}   |   {article.readTime} {t('news.minRead')}
                  </p>

                  <h3 className="news-title">{article.title}</h3>

                  <button className="news-read-btn" onClick={(e) => {
                    e.stopPropagation();
                    handleReadArticle(article.id);
                  }}>
                    {t('news.readMore')} →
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

export default News;