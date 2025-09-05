import React from 'react';
import largestBroker from '../../images/largestBroker.jpg'; // Correct image import

function Awards() {
  return (
    <div className="container p-5 mb-5">
      <div className="row">
        <div className="col-6">
    
          <img
            src={largestBroker}
            alt="Awards"
            style={{ width: '100%', maxWidth: '300px', height: 'auto' }}
          />
        </div>
        <div className="col-6">
          <h1>Largest stock broker in India</h1>
          <p>
            2+ million Zerodha clients contribute to over 15% of all retail order
            volumes in India daily by trading and investing in:
          </p>
          <div className="row">
            <div className="col-6">
              <ul>
                <li><p>Futures and Options</p></li>
                <li><p>Commodity derivatives</p></li>
                <li><p>Currency derivatives</p></li>
              </ul>
            </div>
            <div className="col-6">
              <ul>
                <li><p>Stocks & IPOs</p></li>
                <li><p>Direct mutual funds</p></li>
                <li><p>Bonds and Govt. securities</p></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Awards;
