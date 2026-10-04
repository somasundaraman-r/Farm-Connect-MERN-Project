import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './SupplierNavbar.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
 
const SupplierNavbar = () => {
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
          <button className="owner-button">{username} / Supplier</button>
          <Link to="/home" className="nav-link">Home</Link>
 
          <div
            className="dropdown"
            onMouseEnter={() => setShowLivestockDropdown(true)}
            onMouseLeave={() => setShowLivestockDropdown(false)}
          >
            <span className="nav-link">Feed</span>
            {showLivestockDropdown && (
              <div className="dropdown-content">
                <Link to="/supplier/addfeed" className="dropdown-item">Add Feed</Link>
                <Link to="/supplier/viewfeed" className="dropdown-item">View Feed</Link>
              </div>
            )}
          </div>
          <Link to="/supplier/viewrequest" className="nav-link">View Requests</Link>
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
 
export default SupplierNavbar;
 
 