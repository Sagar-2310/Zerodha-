import React from 'react';
import zerodhafundhouse from '../../images/zerodhafundhouse.png';
import sensibull from '../../images/sensibull-logo.svg';
import tejori from '../../images/tijori.svg';
import smallcase from '../../images/smallcase-logo.png';
import streak from '../../images/streak-logo.png';
import ditto from '../../images/ditto-logo.png';

function Universe() {
    return (
        <div className="container">
            <div className="row text-center">
                <h1>The Zerodha Universe</h1>
                <p>Extend your trading and investment experience even further with our partner platforms</p>

                <div className="col-4 p-3">
                    <img src={zerodhafundhouse} alt="fund house" />
                    <p className="text-small text-muted" >Our asset management venture</p>
                </div>
                <div className="col-4 p-3">
                     <img src={smallcase} alt="smallcase" />
                     <p className="text-small text-muted" >Thematic Investment platform</p>
                </div>
                <div className="col-4 p-3">
                    <img src={tejori} alt="tijori" />
                     <p className="text-small text-muted" >Investment research platform</p>
                </div>
                <div className="col-4 p-3 mt-5">
                    <img src={smallcase} alt="smallcase" />
                     <p className="text-small text-muted" >Investment research platform</p>
                </div>
                 <div className="col-4 p-3 mt-5">
                    <img src={zerodhafundhouse} alt="fund house" />
                     <p className="text-small text-muted" >Our asset management venture</p>
                </div>
                <div className="col-4 p-3 mt-5">
                    <img src={smallcase} alt="smallcase" />
                     <p className="text-small text-muted" >Investment research platform</p>
                </div>
               
            </div>
        </div>
    );
}

export default Universe;
