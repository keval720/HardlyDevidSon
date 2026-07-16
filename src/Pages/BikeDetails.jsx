import React from "react";
import Bikes from "../components/Bikes";
import { useParams } from "react-router-dom";

const BikeDetails = () => {
  const { id } = useParams();
  const bike = Bikes.find((b) => b.id === Number(id));

  if (!bike) return <p>Bike not found.</p>;
  return (
    <>
      <div className="container py-5 text-center">
        <img src={bike.bikeImage} alt={bike.modelName} className="img-fluid"/>
        <h2>{bike.modelName}</h2>
        <p>{bike.modelDes}</p>
      </div>
    </>
  );
};

export default BikeDetails;
