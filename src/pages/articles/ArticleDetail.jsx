import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import NavbarBlue from "../../components/navbar_blue";
import Footer from "../../components/footer";
import { api } from "../../api/api";
import "./ArticleDetail.css";

function ArticleDetail() {
  const { id } = useParams();
  const { t } = useTranslation();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticleDetail = async () => {
      try {
        const response = await api.get(`/articles/${id}/`);
        const item = response.data;

        setArticle({
          id: item.id,
          title: item.title,
          description: item.description,
          image: item.image || "/images/placeholder.jpg",
          content: item.content,
          category: item.article_type_display || "Travel",
          readTime: item.read_time || 5,
          views: item.views_count || 0,
          publishedAt: item.published_at,
        });
      } catch (error) {
        console.error("Failed to fetch article:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchArticleDetail();
  }, [id]);

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <>
        <NavbarBlue />
        <div className="articles-loading">
          <div className="spinner"></div>
        </div>
      </>
    );
  }

  if (!article) {
    return (
      <>
        <NavbarBlue />
        <div className="no-article">Article not found</div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <NavbarBlue />

      <div className="article-detail-container">

        {/* Title */}
        <h1 className="article-title">{article.title}</h1>

        {/* Info Bar */}
        <div className="article-info-row">
          <span className="info-chip">{article.category}</span>
          <span className="info-item">⏱ {article.readTime} min</span>
          <span className="info-item">👁 {article.views}</span>
          <span className="info-item">📅 {formatDate(article.publishedAt)}</span>
        </div>

        {/* Description */}
        <p className="article-description">{article.description}</p>

        {/* Image */}
        <img src={article.image} alt="Article" className="article-image" />

        {/* Content */}
        <div className="article-content">
          {article.content.split("\n").map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default ArticleDetail;
