import React from "react";
import "./Stats.css";

function Stats() {
  return (
    <section className="stats-section">
      <div className="container stats-container">
        <div className="row align-items-center">
          <div className="col-lg-6 col-md-12">
            <h1 className="stats-title">Trust with confidence</h1>

            <div className="stats-item">
              <h2>Customer-first always</h2>
              <p>
                That's why 1.3+ crore customers trust Zerodha with 3.5+ lakh
                crores worth of equity investments.
              </p>
            </div>

            <div className="stats-item">
              <h2>No spam or gimmicks</h2>
              <p>
                No gimmicks, spam, "gamification", or annoying push
                notifications. High quality apps that you use at your pace,
                the way you like.
              </p>
            </div>

            <div className="stats-item">
              <h2>The Zerodha universe</h2>
              <p>
                Not just an app, but a whole ecosystem. Our investments in
                30+ fintech startups offer you tailored services specific to
                your needs.
              </p>
            </div>

            <div className="stats-item">
              <h2>Do better with money</h2>
              <p>
                With initiatives like Nudge and Kill Switch, we don't just
                facilitate transactions, but actively help you do better with
                your money.
              </p>
            </div>
          </div>

          <div className="col-lg-6 col-md-12 ecosystem-column text-center">
            <img
              src="/media/images/ecosystem.png"
              className="ecosystem-image"
              alt="Zerodha ecosystem"
            />
            <a href="/products" className="explore-link">
              Explore our products
              <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Stats;