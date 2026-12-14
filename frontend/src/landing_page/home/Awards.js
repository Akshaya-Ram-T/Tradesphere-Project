import React from "react";

function Awards() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row align-items-center">
        <div className="col-md-6 text-center">
          <img
            src="/media/images/largestBroker.svg"
            alt="Zerodha awards"
            className="img-fluid mb-4"
            style={{ maxWidth: "520px" }}
          />
          <p className="mb-1 small text-muted">
            <span aria-label="trophy">🏆</span> Economic Times Startup of the Year
            – 2020
          </p>
          <p className="small text-muted">
            <span aria-label="trophy">🏆</span> NSE, BSE, MCX – Best Retail
            Brokerage – 2018, 2019 &amp; 2020
          </p>
        </div>

        <div className="col-md-6">
          <h1 className="mb-3">Largest stock broker in India</h1>
          <p>
            2+ million Zerodha clients contribute to over 15% of all retail order
            volumes in India daily by trading and investing in:
          </p>

          <div className="row">
            <div className="col-md-6">
              <ul>
                <li>Futures and Options</li>
                <li>Commodity derivatives</li>
                <li>Currency derivatives</li>
              </ul>
            </div>

            <div className="col-md-6">
              <ul>
                <li>Stocks &amp; IPOs</li>
                <li>Direct mutual funds</li>
                <li>Bonds and G-Secs</li>
              </ul>
            </div>
          </div>

          <img
            src="/media/images/pressLogos.png"
            alt="Press coverage"
            className="img-fluid mt-4"
            style={{ maxWidth: "570px" }}
          />
        </div>
      </div>
    </div>
  );
}

export default Awards;