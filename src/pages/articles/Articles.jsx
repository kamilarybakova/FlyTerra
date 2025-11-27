import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import NavbarBlue from "../../components/navbar_blue";
import Footer from "../../components/footer";
import { api } from "../../api/api";
import "./Article.css";

function Articles() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await api.get("/articles/");
        const data = Array.isArray(response.data) ? response.data : [];

        const formatted = data.map((item) => ({
          id: item.id,
          title: item.title,
          image: item.image || "/images/placeholder.jpg",
          category: item.article_type_display || "Travel",
          publishedAt: item.published_at,
          readTime: item.read_time || 5,
        }));

        setArticles(formatted);
      } catch (error) {
        console.error("Failed to fetch articles:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  const handleReadArticle = (id) => {
    navigate(`/articles/${id}`);
  };

  if (loading) {
    return (
      <>
        <NavbarBlue />
        <div className="articles-loading">
          <div className="spinner"></div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <NavbarBlue />

      <div className="articles-page">
        <header className="articles-header">
          <h1>{t("articles.title")}</h1>
          <p>{t("articles.subtitle")}</p>
        </header>

        <div className="articles-grid">
          {articles.map((article) => (
            <div
              key={article.id}
              className="news-card"
              onClick={() => handleReadArticle(article.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && handleReadArticle(article.id)}
            >
              <div
                className="news-image"
                style={{ backgroundImage: `url(${article.image})` }}
              >
              </div>

              <div className="news-content">
                <p className="news-date">
                  {formatDate(article.publishedAt)} • {article.readTime} {t("news.minRead") || "min read"}
                </p>

                <h3 className="news-title">{article.title}</h3>

                <button
                  className="news-read-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleReadArticle(article.id);
                  }}
                >
                  {t("news.readMore")} →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Articles;