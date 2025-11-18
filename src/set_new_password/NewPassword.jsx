import React from 'react';
import './NewPassword.css';
import { Link } from 'react-router-dom';
import loginImage from '../assets/image.png';
import logoImage from '../assets/ic_logo.svg';
import facebookImage from '../assets/ic_facebook.svg';
import googleImage from '../assets/ic_google.svg';
import appleImage from '../assets/ic_apple.svg';

function NewPassword() {
  return (
    <div className="container">
      
      <div className="left">
        <div className="box">
          
          <div className="logo">
            <img src={logoImage} alt="Flyterra Logo" />
          </div>

          <h2>Set a password</h2>
          <p className="subtitle">Your previous password has been reseted. Please set a new password for your account.</p>

          <input
            type="password"
            className="input"
            placeholder="Enter new password"
          />

          <input
            type="password"
            className="input"
            placeholder="Reenter new password"
          />

          <button className="action-btn">Submit</button>
        </div>
      </div>

      <div className="right">
        <img src={loginImage} alt="Flyterra" />
      </div>

    </div>
  );
}

export default NewPassword;