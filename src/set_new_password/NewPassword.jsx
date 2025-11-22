// NewPassword.js
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './NewPassword.css';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import loginImage from '../assets/image.png';
import logoImage from '../assets/ic_logo.svg';
import facebookImage from '../assets/ic_facebook.svg';
import googleImage from '../assets/ic_google.svg';
import appleImage from '../assets/ic_apple.svg';
import visibleIcon from '../assets/ic_visible.svg';
import invisibleIcon from '../assets/ic_invisible.svg';
import { api } from '../api';

function NewPassword() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const fixedSearch = location.search.replace(/&amp;/g, "&");
  const queryParams = new URLSearchParams(fixedSearch);

  const uidParam = queryParams.get("uid");
  const tokenParam = queryParams.get("token");
  
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [toast, setToast] = useState({
    visible: false,
    message: "",
    type: "error"
  });

  const showToast = (message, type = "error") => {
    setToast({ visible: true, message, type });
    setTimeout(() => setToast({ visible: false, message: "", type: "error" }), 3000);
  };

  const [formData, setFormData] = useState({
    uid: '',
    token: '',
    new_password: '',
    new_password2: ''
  });

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      uid: uidParam || '',
      token: tokenParam || ''
    }));
  }, [uidParam, tokenParam]);


  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.new_password !== formData.new_password2) {
      showToast(t("newPassword.mismatch") || "Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      const res = await api.post('/users/password-reset-confirm/', formData);

      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      showToast(t("newPassword.success") || "Password changed!", "success");

      setTimeout(() => navigate('/login'), 1200);

    } catch (err) {
      let errorMsg = "password reset failed";

      if (err.response?.data) {
        errorMsg = Object.entries(err.response.data)
          .map(([field, messages]) => `${field}: ${messages.join(", ")}`)
          .join("\n");
      }

      showToast(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">

      {/* TOAST */}
      {toast.visible && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}

      <div className="login-left">
        <div className="login-box">

          <div className="logo">
            <img src={logoImage} alt="Flyterra Logo" />
          </div>

          <h2>{t('newPassword.title')}</h2>
          <p className="subtitle">{t('newPassword.subtitle')}</p>

          <form onSubmit={handleSubmit}>

            {/* new password */}
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                className="input"
                placeholder={t('newPassword.enterPassword')}
                name="new_password"
                value={formData.new_password}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                className="password-toggle-btn"
                onClick={togglePasswordVisibility}
              >
                <img 
                  src={showPassword ? invisibleIcon : visibleIcon}
                  alt="toggle visibility"
                  width="20"
                  height="20"
                />
              </button>
            </div>

            {/* confirm new password */}
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                className="input"
                placeholder={t('newPassword.reenterPassword')}
                name="new_password2"
                value={formData.new_password2}
                onChange={handleChange}
                required
              />

              <button
                type="button"
                className="password-toggle-btn"
                onClick={togglePasswordVisibility}
              >
                <img 
                  src={showPassword ? invisibleIcon : visibleIcon}
                  alt="toggle visibility"
                  width="20"
                  height="20"
                />
              </button>
            </div>

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Loading..." : t('newPassword.submit')}
            </button>
          </form>

          <div className="divider">{t('login.orLoginWith')}</div>

          <div className="social-row">
            <button className="social-btn">
              <img src={facebookImage} alt="facebook" />
            </button>
            <button className="social-btn">
              <img src={googleImage} alt="google" />
            </button>
            <button className="social-btn">
              <img src={appleImage} alt="apple" />
            </button>
          </div>

        </div>
      </div>

      <div className="login-right">
        <img src={loginImage} alt="Flyterra" />
      </div>

    </div>
  );
}

export default NewPassword;
