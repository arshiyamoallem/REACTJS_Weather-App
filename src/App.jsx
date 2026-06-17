import { useState } from 'react'
import './App.css'
const API_KEY = import.meta.env.VITE_API_KEY;

function App() {
  const [location, setLocation] = useState('') // stores what the user types
  const [weather, setWeather] = useState(null) // stores data the API provides
  
  function getWeather() {
    if (!location) return;
    const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${location}`;
    fetch(url)
    .then(response => response.json())
    .then(data => {
      console.log(data);
      setWeather(data);
    })
    .catch(error => {
        console.error("Error fetching weather data:", error);
    });
}
  
  return(
    <div className="container">
      <h1>Weather App</h1>
    <input 
        type="text"
        placeholder="Enter a city"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
    />
    <button id="searchButton" onClick={getWeather}>Search</button>

    {weather && (
        <div id="weather-info">
            <h2 id="location">{weather.location.name}</h2>
            <p id="temperature_c">Celsius: {weather.current.temp_c}°C</p>
            <p id="temperature_f">Fahrenheit: {weather.current.temp_f}°F</p>
            <p id="description">{weather.current.condition.text}</p>
            <p id="humidity">Humidity: {weather.current.humidity}%</p>
        </div>
    )}
    </div>
  );
}

export default App