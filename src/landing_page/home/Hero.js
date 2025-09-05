import React from 'react'
// Correct path from Hero.js to src/images
import Homehero from '../../images/Homehero.png';

function Hero() {
  return (
    <div className='container' p-5>
    <div className='row text-center'>
      <img src={Homehero} alt="Hero" width="1000" height="auto" className="mb-5" />
      <h1 className='mt-5'>Invest in Everything</h1>
      <p>Online Platform to invest i stocks, derivatives, mutual funds and more</p>
      <button className='p-2 btn btn-primary fs-5 mb-5' style={{width:"20%",margin: "0 auto"}}>Signup Now</button>
    </div>
    </div>
  );
}


export default Hero;