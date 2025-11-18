import React, { useState } from 'react';
import './Signup.css';
import loginImage from '../assets/image.png';
import logoImage from '../assets/ic_logo.svg';
import facebookImage from '../assets/ic_facebook.svg';
import googleImage from '../assets/ic_google.svg';
import appleImage from '../assets/ic_apple.svg';
import visibleIcon from '../assets/ic_visible.svg';
import invisibleIcon from '../assets/ic_invisible.svg';
import { Link } from 'react-router-dom';

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agreedToTerms: false
  });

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

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your signup logic here
    console.log('Signup attempt:', formData);
  };

  return (
    <div className="signup-container">
      
      <div className="signup-left">
        <div className="signup-box">
          
          <div className="logo">
            <img src={logoImage} alt="Flyterra Logo" />
          </div>

          <h2>Sign up</h2>
          <p className="subtitle">Let's get you all set up so you can access your personal account.</p>

          <form onSubmit={handleSubmit}>
            <div className="input-row">
              <input
                type="text"
                className="input"
                placeholder="First Name"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                className="input"
                placeholder="Last Name"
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
                placeholder="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                className="input"
                placeholder="Phone number"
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
                placeholder="Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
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
                placeholder="Confirm Password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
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

            <div className="row-between">
              <label className="remember">
                <input 
                  type="checkbox" 
                  name="agreedToTerms"
                  checked={formData.agreedToTerms}
                  onChange={handleChange}
                  required
                /> 
                I agree to all the Terms and Privacy Policies
              </label>
            </div>

            <button type="submit" className="signup-btn">Create account</button>
          </form>

          <p className="signup-text">
            Already have an account? <Link to="/login">Login</Link>
          </p>

          <div className="divider">Or sign up with</div>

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

      <div className="signup-right">
        <img src={loginImage} alt="Flyterra" />
      </div>

    </div>
  );
}

export default Signup;