import React from 'react';
import SupplierNavbar from '../SupplierComponents/SupplierNavbar';
import OwnerNavbar from '../OwnerComponents/OwnerNavbar';
import farmImage from '../assets/farmconnect.png';
import './HomePage.css';
import { Link } from 'react-router-dom';
 
function Home() {
  const role=JSON.parse(localStorage.getItem('user'))?.role
  return (
    <>
      {role==="Owner"? <OwnerNavbar/> : <SupplierNavbar />}
 
      <main className="home-container" role="main">
        <img
          src={farmImage}
          alt="A scenic farm landscape"
          className="home-image"
          aria-label="Farm illustration"
        />
 
        <div
          className="home-banner"
          role="banner"
          aria-label="FarmConnect banner"
        >
          <h1 className="home-title">
            FarmConnect
          </h1>
        </div>
 
        <section
          className="home-intro"
          aria-labelledby="intro-heading"
        >
          <h2 id="intro-heading" className="sr-only">Introduction</h2>
          <p>
            Success in livestock farming starts with the right connections.
            FarmConnect bridges the gap between livestock owners and feed sellers,
            ensuring access to quality feed and resources for healthier, thriving animals.
          </p>
        </section>
      </main>
 
      <footer
        className="home-footer"
        role="contentinfo"
        aria-label="Contact information"
      >
        <p>Contact Us</p>
        <p>
          Email: <Link href="/error">sample@gamil.com</Link>
        </p>
        <p>
          Phone: tel:1234567890123-456-7890
        </p>
      </footer>
    </>
  );
}
 
export default Home;