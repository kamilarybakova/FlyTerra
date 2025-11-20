import React, { useState } from 'react';
import './NewPassword.css';
import { useTranslation } from 'react-i18next';
import loginImage from '../assets/image.png';
import logoImage from '../assets/ic_logo.svg';
import visibleIcon from '../assets/ic_visible.svg';
import invisibleIcon from '../assets/ic_invisible.svg';

function NewPassword() {
  const { t } = useTranslation();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: ''
  });

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert(t('newPassword.passwordMismatch'));
      return;
    }

    console.log('New password submit:', formData);
  };

  return (
    <div className="container">
      
      <div className="left">
        <div className="box">

          <div className="logo">
            <img src={logoImage} alt="Flyterra Logo" />
          </div>

          <h2>{t('newPassword.title')}</h2>
          <p className="subtitle">{t('newPassword.subtitle')}</p>

          <form onSubmit={handleSubmit}>

            {/* New password */}
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                className="input"
                placeholder={t('newPassword.enterPassword')}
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

            {/* Confirm password */}
            <div className="password-input-wrapper">
              <input
                type={showConfirmPassword ? "text" : "password"}
                className="input"
                placeholder={t('newPassword.reenterPassword')}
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

            <button type="submit" className="action-btn">
              {t('newPassword.submit')}
            </button>
          </form>

        </div>
      </div>

      <div className="right">
        <img src={loginImage} alt="Flyterra" />
      </div>

    </div>
  );
}

export default NewPassword;
