import React, { useState } from 'react';
import './NewPassword.css';
import { Link } from 'react-router-dom';
import loginImage from '../assets/image.png';
import logoImage from '../assets/ic_logo.svg';
import visibleIcon from '../assets/ic_visible.svg';
import invisibleIcon from '../assets/ic_invisible.svg';

function NewPassword() {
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
      alert('Passwords do not match!');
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

          <h2>Set a password</h2>
          <p className="subtitle">Your previous password has been reset. Please set a new password for your account.</p>

          <form onSubmit={handleSubmit}>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                className="input"
                placeholder="Enter new password"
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
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                <img 
                  src={showPassword ? invisibleIcon : visibleIcon} 
                  alt={showPassword ? "Hide password" : "Show password"}
                  width="20"
                  height="20"
                />
              </button>
            </div>

            <div className="password-input-wrapper">
              <input
                type={showConfirmPassword ? "text" : "password"}
                className="input"
                placeholder="Re-enter new password"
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
                aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
              >
                <img 
                  src={showConfirmPassword ? invisibleIcon : visibleIcon} 
                  alt={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                  width="20"
                  height="20"
                />
              </button>
            </div>

            <button type="submit" className="action-btn">Submit</button>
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