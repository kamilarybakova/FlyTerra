import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useTranslation } from 'react-i18next';

import 'swiper/css';
import 'swiper/css/pagination';

import { Pagination, Autoplay } from 'swiper/modules';

function News() {
  const { t } = useTranslation();

  const news = [
    {
      id: 1,
      title: 'Enrich Your Mind Envision Your Future Education for Success',
      date: 'Nov 20, 2025',
      category: 'Travel Updates',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80'
    },
    {
      id: 2,
      title: 'Exploring The Green Spaces Of Realar Residence Harmony with',
      date: 'Nov 18, 2025',
      category: 'Destination Guide',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80'
    },
    {
      id: 3,
      title: 'Living sustainability: A day in the life atrealar residence',
      date: 'Nov 15, 2025',
      category: 'Travel Tips',
      image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80'
    },
    {
      id: 4,
      title: 'How to Pack Light for Long Trips',
      date: 'Nov 12, 2025',
      category: 'Travel Tips',
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80'
    },
    {
      id: 5,
      title: 'Visa-Free Countries for 2026',
      date: 'Nov 10, 2025',
      category: 'Travel Updates',
      image: 'https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=800&q=80'
    },
    {
      id: 6,
      title: 'Hidden Gems in Southeast Asia',
      date: 'Nov 8, 2025',
      category: 'Destination Guide',
      image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80'
    },
    {
      id: 7,
      title: 'Travel Insurance: What You Need',
      date: 'Nov 5, 2025',
      category: 'Travel Tips',
      image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80'
    },
    {
      id: 8,
      title: 'Sustainable Travel Guide 2026',
      date: 'Nov 3, 2025',
      category: 'Eco Travel',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80'
    },
    {
      id: 9,
      title: 'Airport Security Updates',
      date: 'Nov 1, 2025',
      category: 'Travel Updates',
      image: 'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=800&q=80'
    }
  ];

  const handleReadArticle = (title) => {
    console.log(`Reading article: ${title}`);
  };

  const handleSeeMore = () => {
    console.log('See more news clicked');
  };

  return (
    <div className="news-section">
      <div className="news-header-row">
        <div className="header-content">
          <h2 className="title">{t("news.title")}</h2>
          <p className="subtitle">{t("news.subtitle")}</p>
        </div>

        <button className="see-more-btn" onClick={handleSeeMore}>
          {t("news.seeMore")} →
        </button>
      </div>

      <div className="news-swiper-wrapper">
        <Swiper
          grabCursor={true}
          allowTouchMove={true}
          slidesPerView={3}
          spaceBetween={30}
          loop={true}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          speed={600}
          modules={[Pagination, Autoplay]}
          className="news-swiper"
        >
          {news.map((article) => (
            <SwiperSlide key={article.id}>
              <div className="news-card" onClick={() => handleReadArticle(article.title)}>
                <div 
                  className="news-image"
                  style={{ backgroundImage: `url(${article.image})` }}
                >
                  <span className="news-category">{article.category}</span>
                </div>
                <div className="news-content">
                  <p className="news-date">{article.date}</p>
                  <h3 className="news-title">{article.title}</h3>
                  <button className="news-read-btn">
                    Read More →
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