import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const About = () => {
  return (
    <>
      <Navbar />

      <div className="bg-secondary bg-opacity-25 py-5">
        <div className="container py-4 text-center">
          <h1 className="text-danger-emphasis fw-bold mb-4">About Us</h1>
 
          <p className="text-danger-emphasis fs-5 col-12 col-md-10 col-lg-8 mx-auto">
            I started Hardly Davidson because my family and I have always shared
            one passion — motorcycles and the freedom of the open road. Over the
            years, we've built this business on trust, quality bikes, and treating
            every customer like part of our own family. When you ride with us,
            you're not just buying a bike — you're joining our story.
          </p>
 
          <hr className="text-danger-emphasis my-5 col-10 col-md-8 col-lg-6 mx-auto" />
 
          {/* Mission / Values row */}
          <div className="row g-4 mt-2 text-center text-md-start">
            <div className="col-12 col-md-4">
              <h5 className="text-danger-emphasis fw-bold">Our Mission</h5>
              <p className="text-danger-emphasis">
                To give every rider a bike and a buying experience they can trust,
                backed by honest advice and real after-sales support.
              </p>
            </div>
            <div className="col-12 col-md-4">
              <h5 className="text-danger-emphasis fw-bold">Our Values</h5>
              <p className="text-danger-emphasis">
                Family, honesty, and quality — the same three things that got us
                started still guide every bike we sell today.
              </p>
            </div>
            <div className="col-12 col-md-4">
              <h5 className="text-danger-emphasis fw-bold">Our Promise</h5>
              <p className="text-danger-emphasis">
                From your first visit to years down the road, we treat every
                customer like family — not just another sale.
              </p>
            </div>
          </div>
 
          {/* Stats row */}
          <div className="row mt-5 text-center g-4">
            <div className="col-4">
              <h2 className="text-danger-emphasis fw-bold mb-0">15+</h2>
              <small className="text-danger-emphasis">Years in Business</small>
            </div>
            <div className="col-4">
              <h2 className="text-danger-emphasis fw-bold mb-0">5,000+</h2>
              <small className="text-danger-emphasis">Happy Riders</small>
            </div>
            <div className="col-4">
              <h2 className="text-danger-emphasis fw-bold mb-0">3</h2>
              <small className="text-danger-emphasis">Generations of Family</small>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default About;
