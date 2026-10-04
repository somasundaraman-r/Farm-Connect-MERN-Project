import React, { useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../apiConfig';
import './Login.css';
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const apiUrl = API_BASE_URL;
  const navigate = useNavigate();

  const validate = () => {
    const errors = {};
    if (!email) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Invalid email address';
    }
    if (!password) {
      errors.password = 'Password is required';
    }
    setErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      try {
        const response = await axios.post(
          `${apiUrl}/api/v1/user/login`,
          { email, password },
          { headers: { 'Content-Type': 'application/json' } }
        );
        const data = response.data;
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data));
        toast.success('Login successful! Redirecting...');

        setEmail('');
        setPassword('');
        setErrors({});
        navigate('/home');

      } catch (error) {
        console.error('Login failed:', error.response?.data?.message || error.message);
        if (error.response?.status === 404) {
          toast.error('User not found. Please check your email or sign up.');
        } else if (error.response?.status === 401) {
          toast.error('Invalid credentials. Please check your password.');
        }
        else {
          toast.error('Login failed. Please try again.');
        }
      }
    }
  };

  return (

    <>
      <ToastContainer />
      <main className="login-container" role="main">

        <section className="login-branding" aria-label="FarmConnect branding section">
          <h1>FarmConnect</h1>
          <p>Connecting Livestock Owners with Feed Sellers</p>
        </section>

        <section className="login-form-section" aria-label="Login form section">
          <div className="login-form-box">
            <h2 className="login-form-title" id="login-heading">Login</h2>

            <form onSubmit={handleSubmit} noValidate aria-labelledby="login-heading">
              <div className="login-form-group">
                <label htmlFor="email" className="login-form-label">Email</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-required="true"
                  aria-describedby="email-error"
                  className="login-form-input"
                />
                {errors.email && (
                  <p id="email-error" className="login-error-message" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="login-form-group">
                <label htmlFor="password" className="login-form-label">Password</label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  aria-required="true"
                  aria-describedby="password-error"
                  className="login-form-input"
                />
                {errors.password && (
                  <p id="password-error" className="login-error-message" role="alert">
                    {errors.password}
                  </p>
                )}



              </div>

              <button
                type="submit"
                className="login-submit-button"
                aria-label="Submit login form"
              >
                Login
              </button>
              <br />
              <br />
              <div className='forgot-password'>
                <Link to='/forgotPassword'>Forgot Password?</Link>
              </div>
            </form>

            <p className="login-signup-text">
              Don't have an account? <Link to='/'>SignUp</Link>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

export default Login;