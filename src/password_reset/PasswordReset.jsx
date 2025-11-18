import React from 'react';
import './PasswordReset.css';
import { Link } from 'react-router-dom';
import loginImage from '../assets/image.png';
import logoImage from '../assets/ic_logo.svg';
import facebookImage from '../assets/ic_facebook.svg';
import googleImage from '../assets/ic_google.svg';
import appleImage from '../assets/ic_apple.svg';

function PasswordReset() {
  return (
    <div className="container">
      
      <div className="left">
        <div className="box">
          
          <div className="logo">
            <img src={logoImage} alt="Flyterra Logo" />
          </div>

          <h2>Forgot your password?</h2>
          <p className="subtitle">Don’t worry, happens to all of us. Enter your email below to recover your password</p>

          <input
            type="email"
            className="input"
            placeholder="Email"
          />

          <button className="action-btn">Submit</button>

          <div className="divider">Or login with</div>

          <div className="social-row">
            <button className="social-btn">
              <img src={facebookImage} alt="facebook" />
            </button>
            <button className="social-btn">
              <img src={googleImage} alt="facebook" />
            </button>
            <button className="social-btn">
              <img src={appleImage} alt="facebook" />
            </button>
          </div>

        </div>
      </div>

      <div className="right">
        <img src={loginImage} alt="Flyterra" />
      </div>

    </div>
  );
}

export default PasswordReset;