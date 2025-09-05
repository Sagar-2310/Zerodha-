import React from 'react'

function RightSection({ imageURL, productName, productDescription, learnMore}) {
    return ( 
        <div className="container">
                    <div className="row">
                        
                        <div className="col-6">
                            <h1>{productName}</h1>
                            <p>{productDescription}</p>
        
                            {/* Side-by-side links */}
                            <div>
                                <a href={learnMore}>Learn More<i class="fa-solid fa-arrow-right"></i></a>
                            </div>
        
                        </div>
                        <div className="col-6 p-3">
                            <img src={imageURL} alt="Product" />
                        </div>
                    </div>
                </div>
     );
}

export default RightSection;