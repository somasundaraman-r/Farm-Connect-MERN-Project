import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './OwnerNavbar.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
 
const OwnerNavbar = () => {
  const [logout, setLogout] = useState(false);
  const [showLivestockDropdown, setShowLivestockDropdown] = useState(false);
  const navigate = useNavigate();
 
  const handleLogout = () => {
    localStorage.clear();
    toast.success("Logged out!")
    setTimeout(() => {
      navigate('/login');
     
    }, 1500);
  };
 
  const username = JSON.parse(localStorage.getItem('user'))?.userName || "";
 
  return (
    <>
      <nav className="owner-navbar">
        <div className="logo">FarmConnect</div>
        <div className="nav-items">
          <button className="owner-button">{username} / Owner</button>
          <Link to="/home" className="nav-link">Home</Link>
 
          <div
            className="dropdown"
            onMouseEnter={() => setShowLivestockDropdown(true)}
            onMouseLeave={() => setShowLivestockDropdown(false)}
          >
            <span className="nav-link">Livestock</span>
            {showLivestockDropdown && (
              <div className="dropdown-content">
                <Link to="/owner/livestockform" className="dropdown-item">Add Livestock</Link>
                <Link to="/owner/viewlivestock" className="dropdown-item">View Livestock</Link>
              </div>
            )}
          </div>
 
          <Link to="/owner/viewfeed" className="nav-link">Feed</Link>
          <Link to="/owner/myrequest" className="nav-link">My Request</Link>
          <button className="logout-button" onClick={() => setLogout(true)}>Logout</button>
        </div>
      </nav>
 
      {logout && (
        <div className="logout-popup-overlay" onClick={() => setLogout(false)}>
          <div className="logout-popup-box" onClick={(e) => e.stopPropagation()}>
            <p>Are you sure you want to logout?</p>
            <br />
            <div className="popup-buttons">
              <button onClick={handleLogout}>Yes, Logout</button>
              <button onClick={() => setLogout(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
 
export default OwnerNavbar;
 
 