import React from 'react'

function Hero() {
    return ( 
        <section className="container-fluid" id="supportHero">
            <div className="p-3 mt-5 mb-5" id="supportWrapper">
                <h3>Support Portal</h3>
                <a href="">Track Ticket</a>
            </div>
            <div className="row p-5 m-3">
                <div className="col-6 p-3">
                    <h1  className="fs-3">Search for an answer or browse help topics to create a ticket</h1>
                    <input placeholder="Eg. how do I activate f&O, why is my order rejected.." /><br />
                    <a href="">Track account opening</a><br />
                    <a href="">Track segment activation</a><br />
                    <a href="">Intraday margins</a><br />
                    <a href="">kite user manual</a><br />
                </div>
                <div className="col-6 p-3 mt-3 mb-3">
                    <h1 className="fs-3">Featured</h1>
                    <ol>
                        <li><a href="">current Takeovers and Delisting - January_2024</a></li>
                        <li><a href="">Latest Intraday leverages- MIS & CO</a></li>
                    </ol>
                </div>
            </div>
            </section>
     );
}

export default Hero;