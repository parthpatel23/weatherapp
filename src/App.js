// src/App.js
import React, { useState } from 'react';
import './App.css';

export default function WeatherApp() {
  const [city, setCity] = useState('');
  const [temperature, setTemperature] = useState('');
  const [humidity, setHumidity] = useState('');
  const [locationName, setLocationName] = useState('');
  const [error, setError] = useState('');

  const changeHandler = (event) => {
    setCity(event.target.value);
  };

  const submitHandler = (event) => {
    event.preventDefault();

    if (!city.trim()) return;

    const apiKey = process.env.REACT_APP_WEATHER_API_KEY;
    fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}`)
      .then((response) => response.json())
      .then((data) => {
        if (data.error) {
          setError(data.error.message || 'City not found');
          setTemperature('');
          setHumidity('');
          setLocationName('');
        } else {
          setTemperature(`${Math.round(data.current.temp_c)}°C`);
          setHumidity(`Humidity: ${data.current.humidity}%`);
          setLocationName(`${data.location.name}, ${data.location.country}`);
          setError('');
        }
      })
      .catch(() => {
        setError('Failed to fetch data.');
        setTemperature('');
        setHumidity('');
        setLocationName('');
      });
  };

  return (
    <div className="weather-bg">
      <div className="cloud cloud1"></div>
      <div className="cloud cloud2"></div>
      <div className="cloud cloud3"></div>

      <div className="card-glow">
        <div className="card-title">Weather App</div>
        <form onSubmit={submitHandler}>
          <div className="input-group">
            <input
              type="text"
              value={city}
              onChange={changeHandler}
              placeholder="Enter city..."
              required
            />
          </div>
          <input type="submit" value="Search" />
        </form>

        {error && <h3>{error}</h3>}
        {!error && temperature && (
          <>
            <h2>{temperature}</h2>
            <h3>{humidity}</h3>
            <h3>{locationName}</h3>
          </>
        )}
      </div>
    </div>
  );
}
