import React from "react";

const RestaurantCard = ({ restaurant }) => {
  return (
    <div className="restaurant-card">
      <img src={restaurant.image} alt={restaurant.name} />
      <div className="restaurant-card-content">
        <h3>{restaurant.name}</h3>
        <p>{restaurant.cuisine}</p>
        <div className="restaurant-info">
          <span>{restaurant.time} mins</span>
          <span className="restaurant-rating">{restaurant.rating}★</span>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;
