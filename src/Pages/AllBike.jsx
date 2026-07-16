import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductsList from "./ProductsList";

const AllBike = () => {
  return (
    <>
      <Navbar />

      <div className="container py-5">
        <h2 className="text-center mb-4 display-1">Welcome To Our Family</h2>
        <ProductsList />
      </div>

      <Footer />
    </>
  );
};

export default AllBike;
