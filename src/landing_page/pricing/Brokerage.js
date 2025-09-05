import React from 'react'

function Brokerage() {
    return ( 
       <div className="row p-5 mt-5 text-center border-top">
               <div className="col-12 col-md-4 p-4 ">
                <a href="" style={{textDecoration: "none"}}><h1 className="fs-5">Brokerage Calculator</h1></a>
                <ul style={{textAlign:"left", lineHeight:"2"}}>
                    <li>₹20 plus GST will be charged for OFS / buyback / takeover / delisting orders placed through Console.</li>
                    <li>First CMR request is free. ₹20 + ₹100 (courier charge) + 18% GST for subsequent requests.</li>
                    <li>Equity and Futures - ₹10 per crore + GST of the traded value.</li>
                    <li>Options - ₹50 per crore + GST traded value (premium value).</li>
                    <li>Currency - ₹0.05 per lakh + GST of turnover for Futures and ₹2 per lakh + GST of premium for Options.</li>
                </ul>
               </div>
       
               <div className="col-12 col-md-4 p-4">
                <a href="" style={{textDecoration: "none"}}><h3 className="fs-5">List of charges</h3></a>
                 </div>
       
             </div>
     );
}

export default Brokerage;