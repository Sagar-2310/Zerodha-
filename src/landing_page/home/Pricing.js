import React from 'react';

function Pricing() {
  return (
    <div className="container ">
      <div className="row align-items-center">
        {/* Left Side */}
        <div className="col-4">
          <h1 className="mb-3">Unbeatable Pricing</h1>
          <p>
            We pioneered the concept of discount broking and price transparency in India.<br />
            Flat fees and no hidden charges.
          </p>
          <a href="#" style={{ textDecoration: 'none' }}>
            See Pricing <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>

        {/* Spacer */}
        <div className="col-2"></div>

        {/* Right Side: Two price cards in the same row */}
        <div className="col-6 mb-5">
          <div className="row text-center">
            <div className="col p-3 border">
              <h1 className="mb-3">$0</h1>
              <p>Free equity delivery and<br /> direct mutual funds</p>
            </div>
            <div className="col p-3 border">
              <h1 className="mb-3">$20</h1>
              <p>Intraday and F&O trades</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
