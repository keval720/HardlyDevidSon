import React from "react";
import "../common.css";
import ProductsList from "./ProductsList";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const Home = () => {
  return (
    <>
      <Nagitvbar />
      <div className="container-flud homeMain">
        {/* banner div */}
        <div className="heroBanner text-center text-white mb-5">
          <h1 className="display-3 mb-4">Welcome To Hardly Devidson Family</h1>
          <p className="h3 mb-4">Live to ride, ride to live.</p>
          <button type="button" className="p-3">
            Explore Models Now
          </button>
        </div>
        {/* product show cash div */}
        <div className="container productsList bg-transparent mb-5">
          <div className="text-center mb-5">
            <h1>New Family Member</h1>
          </div>
          <div>
            <ProductsList limit={3}/>
            <hr />
          </div>
        </div>
        {/* about Div */}
        <div className="container aboutDiv bg-transparent text-center">
          <div className="row">
            <div className="col-12 m-3">
              <h1>About Us</h1>
              <p className="blockquote p-2">
                I started Hardly Davidson because my family and I have always
                shared one passion — motorcycles and the freedom of the open
                road. Over the years, we've built this business on trust,
                quality bikes, and treating every customer like part of our own
                family. When you ride with us, you're not just buying a bike —
                you're joining our story.
              </p>
            </div>
          </div>
          <hr />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Home;
