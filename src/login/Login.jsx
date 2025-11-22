// Login.js
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Login.css';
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


function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const [toast, setToast] = useState({
    visible: false,
    message: "",
    type: "error"
  });

  const showToast = (message, type = "error") => {
    setToast({ visible: true, message, type });
    setTimeout(() => {
      setToast({ visible: false, message: "", type: "error" });
    }, 3000);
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

    try {
      const res = await api.post('/users/login/', formData);

      console.log("Login response:", res.data);

      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      showToast("Login successful!", "success");

      navigate('/main');

    } catch (err) {
      console.log(err);

      let errorMsg = "Login failed";

      if (err.response?.data) {
        errorMsg = Object.entries(err.response.data)
          .map(([field, messages]) => `${messages.join(", ")}`)
          .join("\n");
      }

      showToast(errorMsg, "error");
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
      
      {/* Toast */}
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

          <h2>{t('login.title')}</h2>
          <p className="subtitle">{t('login.subtitle')}</p>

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

            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                className="input"
                placeholder={t('login.password')}
                name="password"
                value={formData.password}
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

            <div className="row-between">
              <label className="remember">
                <input type="checkbox" /> {t('login.rememberMe')}
              </label>
              <Link to="/reset/password" className="text-btn">
                {t('login.forgotPassword')}
              </Link>
            </div>

            <button type="submit" className="login-btn">
              {t('login.loginButton')}
            </button>
          </form>

          <p className="signup-text">
            {t('login.noAccount')} <Link to="/signup">{t('login.signUp')}</Link>
          </p>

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

export default Login;
