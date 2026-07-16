import React from "react";
import Bikes from "../components/Bikes";
import { useNavigate } from "react-router-dom";

const Products = ({ id, bikeImage, modelName, modelDes }) => {
  const navigat = useNavigate();

  const handleMoreInfo = () => {
    navigat(`/bikes/${id}`);
  };

  return (
    <>
      <div className="cardBody text-center h-100 d-flex flex-column overflow-hidden border p-5">
        <div className="bikeImg">
          <img src={bikeImage} alt={modelName} className="img-fluid" />
        </div>
        <div className="BikeDetails d-flex flex-column flex-grow-1">
          <div className="mt-3">
            <h5>{modelName}</h5>
          </div>
          <div className="px-5 flex-grow-1">
            <p>{modelDes}</p>
          </div>
          <div className="moreBtn mt-auto mb-3">
            <button className="py-2 px-4" onClick={handleMoreInfo}>
              More Info
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

const ProductsList = ({ limit }) => {
  const bikesToShow = limit ? Bikes.slice(0, limit) : Bikes;
  return (
    <>
      <div className="row g-4">
        {bikesToShow.map((bike) => (
          <div className="col-sm-12 col-md-6 col-lg-4" key={bike.id}>
            <Products
              id={bike.id}
              bikeImage={bike.bikeImage}
              modelName={bike.modelName}
              modelDes={bike.modelDes}
            />
          </div>
        ))}
      </div>
    </>
  );
};

export default ProductsList;
