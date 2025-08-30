// src/components/WeatherCard.jsx
import React from "react";

const WeatherCard = ({ city, temperature, condition }) => {
  return (
    <div style={cardStyle}>
      <h2>{city}</h2>
      <p>Temperature: {temperature}°C</p>
      <p>
        {temperature > 30 ? "Hot Day 🌞" : "Cool Day ❄️"} - {condition}
      </p>
    </div>
  );
};

// Default props
WeatherCard.defaultProps = {
  condition: "Sunny",
};

// Inline style for simplicity
const cardStyle = {
  border: "1px solid #ccc",
  borderRadius: "8px",
  padding: "16px",
  margin: "8px",
  width: "200px",
  textAlign: "center",
  boxShadow: "2px 2px 12px rgba(0,0,0,0.1)",
};

export default WeatherCard;
