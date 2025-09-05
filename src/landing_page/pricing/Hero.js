import React from "react";
import images from '../../images/images.jpeg';
import twenty from '../../images/twenty.jpeg';
function Hero() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 border-bottom text-center">
        <h1 className="mb-2">Pricing</h1>
        <p className="text-muted fs-4 mb-0">List of all charges and taxes</p>
      </div>

      <div className="row p-5 mt-5 text-center">
        <div className="col-12 col-md-4 p-4">
          <img src={images} alt="Images" width="120" />
          <h2 className="mt-3">Free equity delivery</h2>
          <p className="text-muted">All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
        </div>

        <div className="col-12 col-md-4 p-4">
        <img src={twenty} alt="Twenty" width="120" />
          <h2 className="mt-3">Intraday and F&O trades</h2>
          <p className="text-muted">Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
        </div>

        <div className="col-12 col-md-4 p-4">
        <img src={images} alt="Images" width="120" />
        <h2 className="mt-3">Free direct MF</h2>
        <p className="text-muted">All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
