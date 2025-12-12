import React from 'react'
import '../styles/Navbar.css'

function Navbar({openSignInModal}) {
  return (
    <header className="nav-wrapper">
        <div className='nav-inner'>
      <div className="nav-left">
        <img
          src="../public/swiggy_logo_white.avif"
          alt="Swiggy"
          className="nav-logo"
        />
      </div>

      <nav className="nav-center">
        <a href="https://www.swiggy.com/corporate/">Swiggy Corporate</a>
        <a href="https://partner.swiggy.com/login#/swiggy">Partner with us</a>
        <button className="nav-app-btn">Get the App</button>
      </nav>

      <div className="nav-right">
        <button className="nav-signin-btn" onClick={openSignInModal}>Sign in</button>
      </div>
        </div>
    </header>
  );
}

export default Navbar