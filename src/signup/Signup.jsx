import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Signup.css';
import loginImage from '../assets/image.png';
import logoImage from '../assets/ic_logo.svg';
import facebookImage from '../assets/ic_facebook.svg';
import googleImage from '../assets/ic_google.svg';
import appleImage from '../assets/ic_apple.svg';
import visibleIcon from '../assets/ic_visible.svg';
import invisibleIcon from '../assets/ic_invisible.svg';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { useNavigate } from 'react-router-dom';
import loginWithGoogle from "../firebaseGoogleLogin";

function Signup() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    password2: '',
    confirmPassword: '',
    agreedToTerms: false
  });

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

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      showToast(t('signup.passwordMismatch'));
      return;
    }

    try {
      const res = await api.post('/users/register/', {
        email: formData.email,
        first_name: formData.firstName,
        last_name: formData.lastName,
        password: formData.password,
        password2: formData.confirmPassword, 
      });

      showToast('Signup successful!', "success");
      console.log(res.data);

      navigate('/main'); 

    } catch (err) {
        console.log(err);
        let errorMsg = "Registration failed";

        if (err.response?.data) {
          errorMsg = Object.entries(err.response.data)
            .map(([field, messages]) => `${messages.join(", ")}`)
            .join("\n");
        }

        showToast(errorMsg);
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
    <div className="signup-container">
      
      <div className="signup-left">
        <div className="signup-box">
          
          <div className="logo">
            <img src={logoImage} alt="Flyterra Logo" />
          </div>

          <h2>{t('signup.title')}</h2>
          <p className="subtitle">{t('signup.subtitle')}</p>

          <form onSubmit={handleSubmit}>
            <div className="input-row">
              <input
                type="text"
                className="input"
                placeholder={t('signup.firstName')}
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                className="input"
                placeholder={t('signup.lastName')}
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-row">
              <input
                type="email"
                className="input"
                placeholder={t('signup.email')}
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                className="input"
                placeholder={t('signup.phone')}
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                required
              />
            </div>

            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                className="input"
                placeholder={t('signup.password')}
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength="8"
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={togglePasswordVisibility}
                aria-label={showPassword ? t('common.hidePassword') : t('common.showPassword')}
              >
                <img 
                  src={showPassword ? invisibleIcon : visibleIcon} 
                  alt={showPassword ? t('common.hidePassword') : t('common.showPassword')}
                  width="20"
                  height="20"
                />
              </button>
            </div>

            <div className="password-input-wrapper">
              <input
                type={showConfirmPassword ? "text" : "password"}
                className="input"
                placeholder={t('signup.confirmPassword')}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                minLength="8"
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={toggleConfirmPasswordVisibility}
                aria-label={showConfirmPassword ? t('common.hidePassword') : t('common.showPassword')}
              >
                <img 
                  src={showConfirmPassword ? invisibleIcon : visibleIcon} 
                  alt={showConfirmPassword ? t('common.hidePassword') : t('common.showPassword')}
                  width="20"
                  height="20"
                />
              </button>
            </div>

            <div className="row-between">
              <label className="remember">
                <input 
                  type="checkbox" 
                  name="agreedToTerms"
                  checked={formData.agreedToTerms}
                  onChange={handleChange}
                  required
                /> 
                {t('signup.agreeToTerms')}
              </label>
            </div>

            <button type="submit" className="signup-btn">{t('signup.createAccount')}</button>
          </form>

          <p className="signup-text">
            {t('signup.alreadyHaveAccount')} <Link to="/login">{t('signup.login')}</Link>
          </p>

          <div className="divider">{t('signup.orSignUpWith')}</div>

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

      <div className="signup-right">
        <img src={loginImage} alt="Flyterra" />
      </div>

    </div>
  );
}

export default Signup;