import React from 'react';
import './Login.css';
import { Link } from 'react-router-dom';
import loginImage from '../assets/image.png';
import logoImage from '../assets/ic_logo.svg';
import facebookImage from '../assets/ic_facebook.svg';
import googleImage from '../assets/ic_google.svg';
import appleImage from '../assets/ic_apple.svg';

function Login() {
  return (
    <div className="login-container">
      
      <div className="login-left">
        <div className="login-box">
          
          <div className="logo">
            <img src={logoImage} alt="Flyterra Logo" />
          </div>

          <h2>Login</h2>
          <p className="subtitle">Login to access your Flyterra account</p>

          <input
            type="email"
            className="input"
            placeholder="Email"
          />

          <input
            type="password"
            className="input"
            placeholder="Password"
          />

          <div className="row-between">
            <label className="remember">
              <input type="checkbox" /> Remember me
            </label>
            <button className="text-btn"><Link to="/reset/password">Forgot password?</Link></button>
          </div>

          <button className="login-btn">Login</button>

          <p className="signup-text">
            Don't have an account? <Link to="/signup">Sign up</Link>
          </p>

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

      <div className="login-right">
        <img src={loginImage} alt="Flyterra" />
      </div>

    </div>
  );
}

export default Login;