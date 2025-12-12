import React from "react";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="swiggy-footer">
      <div className="footer-container">

        {/* Left Logo Section */}
        <div className="footer-left">
          <img
            src="../public/download2.svg"
            alt="Swiggy Logo"
            className="footer-logo"
          />
          <p>© 2025 Swiggy Limited</p>
        </div>

        {/* Footer Columns */}
        <div className="footer-columns">

          {/* COMPANY */}
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="https://careers.swiggy.com/#/">About Us</a></li>
              <li><a href="https://www.swiggy.com/corporate/">Swiggy Corporate</a></li>
              <li><a href="https://careers.swiggy.com/#/">Careers</a></li>
              <li><a href="https://careers.swiggy.com/#/">Team</a></li>
              <li><a href="https://www.swiggy.com/swiggy-super">Swiggy One</a></li>
              <li><a href="https://www.swiggy.com/instamart">Swiggy Instamart</a></li>
              <li><a href="https://www.swiggy.com/dineout">Swiggy Dineout</a></li>
              <li><a href="">Minis</a></li>
              <li><a href="">Pyng</a></li>
            </ul>
          </div>

          {/* CONTACT + LEGAL */}
          <div className="footer-col">
            <h4>Contact us</h4>
            <ul>
              <li><a href="https://www.swiggy.com/support">Help & Support</a></li>
              <li><a href="https://partner.swiggy.com/login#/swiggy">Partner With Us</a></li>
              <li><a href="https://ride.swiggy.com/">Ride With Us</a></li>
            </ul>

            <h4 className="footer-subtitle">Legal</h4>
            <ul>
              <li><a href="https://www.swiggy.com/terms-and-conditions">Terms & Conditions</a></li>
              <li><a href="http://swiggy.com/cookie-policy">Cookie Policy</a></li>
              <li><a href="https://www.swiggy.com/privacy-policy">Privacy Policy</a></li>
            </ul>
          </div>

          {/* AVAILABLE IN */}
          <div className="footer-col">
            <h4>Available in:</h4>
            <ul>
              <li><a href="">Bangalore</a></li>
              <li><a href="">Gurgaon</a></li>
              <li><a href="">Hyderabad</a></li>
              <li><a href="">Delhi</a></li>
              <li><a href="">Mumbai</a></li>
              <li><a href="">Pune</a></li>
            </ul>

            <select className="city-dropdown">
              <option>685 cities ▼</option>
            </select>
          </div>

          {/* LIFE AT SWIGGY */}
          <div className="footer-col">
            <h4>Life at Swiggy</h4>
            <ul>
              <li><a href="">Explore With Swiggy</a></li>
              <li><a href="">Swiggy News</a></li>
              <li><a href="">Snackables</a></li>
            </ul>

            <h4 className="footer-subtitle">Social Links</h4>
            <div className="social-icons">
              <a href="">LinkedIn</a>
              <a href="">Instagram</a>
              <a href="">Facebook</a>
              <a href="">Pinterest</a>
              <a href="">Twitter</a>
            </div>
          </div>

        </div>
      </div>

      {/* App Download Section */}
      <div className="footer-app-section">
        <p>For better experience, download the Swiggy app now</p>

        <div className="app-buttons">
          <img src="../public/icon-AppStore_lg30tv.avif" alt="App Store"/>
          <img src="../public/icon-GooglePlay_1_zixjxl.avif" alt="Google Play" onClick={()=> window.open(
            "https://play.google.com/store/apps/details?id=in.swiggy.android&referrer=utm_source%3Dswiggy%26utm_medium%3Dheader",
            "_blank"
            )}/>
        </div>
      </div>
    </footer>
  );
}
