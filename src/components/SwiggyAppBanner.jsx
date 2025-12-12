import React from "react";
import "../styles/swiggyAppBanner.css";


export default function SwiggyAppBanner() {
  return (
    <section className="swiggy-banner-section">
      <img
        src="../public/App_download_banner.avif"
        alt="Swiggy App Banner"
        className="swiggy-banner-img"
      />
    </section>
  );
}
