import React from 'react'
import education from '../../images/education.jpg';
function Education() {
    return ( 
        <div className='container mt-5'>
            <div className="row">
                <div className="col-6">
                   <img src={education} alt="education" style={{ width: '125%'}}
                             />
                </div>
                <div className='col-6'>
                    <h1 className="mb-3">Free and open market education</h1>
                    <p>Varsity, the largest online stock market education book in the 
                        world covering basic to advanced training.</p>
                        <a href='' style={{textDecoration:'none'}}>Versity<i class="fa-solid fa-arrow-right"></i></a>
                    
                    <p className='mt-5'>TradingQ&A, the most active trading and investment community in
                        India for all your market related queries.
                    </p>
                        <a href='' style={{textDecoration:'none'}}>TradingQ&A<i class="fa-solid fa-arrow-right"></i></a>
                    
                </div>
            </div>
        </div>
);
}


export default Education;