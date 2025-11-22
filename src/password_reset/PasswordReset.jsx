// Login.js
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './PasswordReset.css';
import { Link, useNavigate } from 'react-router-dom';
import loginImage from '../assets/image.png';
import logoImage from '../assets/ic_logo.svg';
import facebookImage from '../assets/ic_facebook.svg';
import googleImage from '../assets/ic_google.svg';
import appleImage from '../assets/ic_apple.svg';
import visibleIcon from '../assets/ic_visible.svg';
import invisibleIcon from '../assets/ic_invisible.svg';
import { api } from '../api';
import loginWithGoogle from "../firebaseGoogleLogin";


function PasswordReset() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post('/users/password-reset/', formData);

      console.log("Password reset response:", res.data);

      alert("Письмо для сброса пароля было отправлено на вашу почту")
    } catch (err) {
      console.log(err);

      let errorMsg = "Password reset";

      if (err.response?.data) {
        errorMsg = Object.entries(err.response.data)
          .map(([field, messages]) => `${field}: ${messages.join(", ")}`)
          .join("\n");
      }

      alert(errorMsg);
    }
  };

  const handleGoogleLogin = async () => {
    const res = await loginWithGoogle();

    if (res.success) {
      showToast("Logged in successfully!", "success");
      navigate("/main");
    } else {
      showToast("Google login failed", "error");
    }
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <div className="login-box">

          <div className="logo">
            <img src={logoImage} alt="Flyterra Logo" />
          </div>

          <h2>{t('forgot_password.title')}</h2>
          <p className="subtitle">{t('forgot_password.subtitle')}</p>

          <form onSubmit={handleSubmit}>
            
            <input
              type="email"
              className="input"
              placeholder={t('login.email')}
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <button type="submit" className="login-btn">
              {t('newPassword.submit')}
            </button>
          </form>

          <div className="divider">{t('login.orLoginWith')}</div>

          <div className="social-row">
            {/* <button className="social-btn">
              <img src={facebookImage} alt="facebook" />
            </button> */}
            <button className="social-btn" onClick={handleGoogleLogin}>
              <img src={googleImage} alt="google" />
            </button>
            {/* <button className="social-btn">
              <img src={appleImage} alt="apple" />
            </button> */}
          </div>

        </div>
      </div>

      <div className="login-right">
        <img src={loginImage} alt="Flyterra" />
      </div>

    </div>
  );
}

export default PasswordReset;
