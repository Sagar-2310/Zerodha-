import React from 'react';

function CreateTicket() {
    return ( 
        <div className="container">
            <div className="row p-5 mt-5 mb-5">
                <h1 className="fs-2">
                    To create a ticket, select a relevant topic
                </h1>
            </div>
            <div className="row"> {/* Added a new row for the account sections */}
                {/* First Row of Account Opening */}
                <div className="col-4 p-5">
                    <h4 className="fs-2">
                        <i className="fa-solid fa-plus"></i> Account Opening
                    </h4>
                    <a href="" style={{textDecoration:"none", lineHeight:"2.5"}}>Minor</a><br />
                    <a href="" style={{textDecoration:"none", lineHeight:"2.5"}}>Resident individual</a><br />
                    <a href="" style={{textDecoration:"none", lineHeight:"2.5"}}>Non Resident Indian (NRI)</a><br />
                </div>
                <div className="col-4 p-5">
                    <h4 className="fs-2">
                        <i class="fa-solid fa-user"></i> Your zerodha Account
                    </h4>
                    <a href="" style={{textDecoration:"none", lineHeight:"2.5"}}>Company, Partnership, HUF and LLP</a><br />
                    <a href="" style={{textDecoration:"none", lineHeight:"2.5"}}>Glossary</a><br />
                </div>
                <div className="col-4 p-5">
                    <h4 className="fs-2">
                        <i class="fa-solid fa-fire-burner"></i> Kite
                    </h4>
                    <a href="" style={{textDecoration:"none", lineHeight:"2.5"}}>Minor</a><br />
                    <a href="" style={{textDecoration:"none", lineHeight:"2.5"}}>Resident individual</a><br />
                    <a href="" style={{textDecoration:"none", lineHeight:"2.5"}}>Non Resident Indian (NRI)</a><br />
                </div>
            </div>
            <div className="row"> {/* Second Row of Account Opening */}
                <div className="col-4 p-5">
                    <h4 className="fs-2">
                        <i class="fa-solid fa-indian-rupee-sign"></i> Funds
                    </h4>
                    <a href="" style={{textDecoration:"none", lineHeight:"2.5"}}>Company, Partnership, HUF and LLP</a><br />
                    <a href="" style={{textDecoration:"none", lineHeight:"2.5"}}>Glossary</a><br />
                </div>
                <div className="col-4 p-5">
                    <h4 className="fs-2">
                        <i className="fa-solid fa-plus"></i> Console
                    </h4>
                    <a href="" style={{textDecoration:"none", lineHeight:"2.5"}}>Minor</a><br />
                    <a href="" style={{textDecoration:"none", lineHeight:"2.5"}}>Resident individual</a><br />
                    <a href="" style={{textDecoration:"none", lineHeight:"2.5"}}>Non Resident Indian (NRI)</a><br />
                </div>
                <div className="col-4 p-5">
                    <h4 className="fs-2">
                        <i class="fa-solid fa-coins"></i> Coin
                    </h4>
                    <a href="" style={{textDecoration:"none", lineHeight:"2.5"}}>Company, Partnership, HUF and LLP</a><br />
                    <a href="" style={{textDecoration:"none", lineHeight:"2.5"}}>Glossary</a><br />
                </div>
            </div>
        </div>
    );
}

export default CreateTicket;
