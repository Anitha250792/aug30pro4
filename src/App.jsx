// src/App.jsx
import React from "react";
import WeatherCard from "./components/WeatherCard";

const weatherData = [
  { city: "New York", temperature: 28, condition: "Cloudy" },
  { city: "Los Angeles", temperature: 35 },
  { city: "London", temperature: 22, condition: "Rainy" },
  { city: "Mumbai", temperature: 33 },
];

function App() {
  return (
    <div style={dashboardStyle}>
      <h1>Weather Dashboard</h1>
      <div style={cardsContainer}>
        {weatherData.map((data, index) => (
          <WeatherCard
            key={index}
            city={data.city}
            temperature={data.temperature}
            condition={data.condition}
          />
        ))}
      </div>
    </div>
  );
}

// Inline styles
const dashboardStyle = {
  fontFamily: "Arial, sans-serif",
  padding: "20px",
  textAlign: "center",
};

const cardsContainer = {
  display: "flex",
  justifyContent: "center",
  flexWrap: "wrap",
};

export default App;
