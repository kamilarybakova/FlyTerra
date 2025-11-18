import React from 'react';
import './Signup.css';
import loginImage from '../assets/image.png';
import logoImage from '../assets/ic_logo.svg';
import facebookImage from '../assets/ic_facebook.svg';
import googleImage from '../assets/ic_google.svg';
import appleImage from '../assets/ic_apple.svg';
import { Link } from 'react-router-dom';

function Signup() {
  return (
    <div className="signup-container">
      
      <div className="signup-left">
        <div className="signup-box">
          
          <div className="logo">
            <img src={logoImage} alt="Flyterra Logo" />
          </div>

          <h2>Sign up</h2>
          <p className="subtitle">Let’s get you all st up so you can access your personal account.</p>

        <div className="input-row">
            <input
                type="text"
                className="input"
                placeholder="First Name"
                required
            />
            <input
                type="text"
                className="input"
                placeholder="Last Name"
                required
            />
        </div>

         <div className="input-row">
            <input
                type="email"
                className="input"
                placeholder="Email"
            />
            <input
                type="tel"
                className="input"
                placeholder="Phone number"
                pattern="[0-9]{10}"
                required
            />
        </div>


          <input
            type="password"
            className="input"
            placeholder="Password"
          />

          <input
            type="password"
            className="input"
            placeholder="Confirm Password"
          />

          <div className="row-between">
            <label className="remember">
              <input type="checkbox" /> I agree to all the Terms and Privacy Policies
            </label>
          </div>

          <button className="signup-btn">Create account</button>

          <p className="signup-text">
            Already have an account? <Link to="/login">Login</Link>
          </p>

          <div className="divider">Or sign up with</div>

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

      <div className="signup-right">
        <img src={loginImage} alt="Flyterra" />
      </div>

    </div>
  );
}

export default Signup;