import React from "react";
import RestaurantCard from "../components/RestaurantCard";
import restaurants from "../data/restaurants";

const Restaurants = () => {
  return (
    <div className="restaurants">
      <h2>Popular Restaurants</h2>
      <div className="restaurant-grid">
        {restaurants.map((res, index) => (
          <RestaurantCard key={index} restaurant={res} />
        ))}
      </div>
    </div>
  );
};

export default Restaurants;
