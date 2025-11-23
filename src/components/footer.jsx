import React from "react";
import Logo from "../pages/assets/ic_logo.svg";
import { BsTwitter } from "react-icons/bs";
import { SiLinkedin } from "react-icons/si";
import { BsYoutube } from "react-icons/bs";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { MdEmail, MdPhone } from "react-icons/md";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <div className="footer-wrapper">
      <div className="footer-content">
        <div className="footer-column footer-about">
          <p className="footer-description">
            {t("footer.aboutText")}
          </p>
          <div className="footer-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><BsTwitter /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><SiLinkedin /></a>
            <a href="#"><BsYoutube /></a>
          </div>
        </div>

        <div className="footer-column">
          <h3 className="footer-title">{t("footer.quickLinks.title")}</h3>
          <ul className="footer-links">
            <li><a href="#">{t("footer.quickLinks.about")}</a></li>
            <li><a href="#">{t("footer.quickLinks.destinations")}</a></li>
            <li><a href="#">{t("footer.quickLinks.tours")}</a></li>
            <li><a href="#">{t("footer.quickLinks.blog")}</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h3 className="footer-title">{t("footer.blog.title")}</h3>
          <ul className="footer-links">
            <li><a href="#">{t("footer.blog.spring")}</a></li>
            <li><a href="#">{t("footer.blog.summer")}</a></li>
            <li><a href="#">{t("footer.blog.autumn")}</a></li>
            <li><a href="#">{t("footer.blog.winter")}</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h3 className="footer-title">{t("footer.contact.title")}</h3>
          <ul className="footer-contact">
            <li>
              <MdPhone className="contact-icon" />
              <span>{t("footer.contact.phone")}</span>
            </li>
            <li>
              <MdEmail className="contact-icon" />
              <span>{t("footer.contact.email")}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>{t("footer.bottom.copyright")}</p>
          <div className="footer-legal">
            <a href="#">{t("footer.bottom.terms")}</a>
            <span>•</span>
            <a href="#">{t("footer.bottom.privacy")}</a>
            <span>•</span>
            <a href="#">{t("footer.bottom.cookies")}</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
