import React from "react";
import homeImg from "./Mask group.png";
import "./service.css";

function Service() {
  return (
    <section className="about" id="service">
      <div className="about-image">
        <img src={homeImg} alt="Modern House" />
      </div>

      <div className="about-content">
        <h1>We Help You To Find Your Dream Home</h1>

        <p>
          From cozy cottages to luxurious estates, our
          dedicated team guides you through every step
          of the journey, ensuring your dream home
          becomes a reality.
        </p>

        <div className="stats">
          <div>
            <h2>8K+</h2>
            <span>Houses Available</span>
          </div>

          <div>
            <h2>6K+</h2>
            <span>Houses Sold</span>
          </div>

          <div>
            <h2>2K+</h2>
            <span>Trusted Agents</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Service;
