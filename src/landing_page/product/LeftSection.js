import React from 'react';
import Google from '../../images/google.png';
import App from '../../images/app.jpg';

function LeftSection({ imageURL, productName, productDescription, tryDemo, learnMore, googleplay, appStore }) {
    return ( 
        <div className="container">
            <div className="row">
                <div className="col-6 p-3">
                    <img src={imageURL} alt="Product" />
                </div>
                <div className="col-6">
                    <h1>{productName}</h1>
                    <p>{productDescription}</p>

                    {/* Side-by-side links */}
                    <div style={{ display: 'flex', gap: '20px', marginBottom: '15px' }}>
                        <a href={tryDemo}>Try Demo<i class="fa-solid fa-arrow-right"></i></a>
                        <a href={learnMore}>Learn More<i class="fa-solid fa-arrow-right"></i></a>
                    </div>

                    <div>
                        <a href={googleplay}>
                            <img src={Google} alt="Google Play" style={{ height: '40px', marginRight: '10px' }} />
                        </a>
                        <a href={appStore}>
                            <img src={App} alt="App Store" style={{ height: '40px' }} />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LeftSection;
