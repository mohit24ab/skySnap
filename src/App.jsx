import "./App.css";
import useWeather from "./hooks/useWeather";
import { useState } from "react";
function App() {
  const [city, setCity] = useState("");
  const [searchCity, setSearchCity] = useState("");
  const { weather, loading, error } = useWeather(searchCity);
  return (
    <div className="app">
      <div className="weather-container">
        <h1 className="title">SkySnap 🌤</h1>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={() => setSearchCity(city)}>Search</button>
        </div>

        <div className="weather-card">
          {loading && <p>Loading...</p>}

          {error && <p>{error}</p>}

          {weather && (
            <>
              {<h2 className="city-name">📍 {searchCity}</h2>}
              <p className="temperature">🌡️ {weather.temp}°C</p>
              <p className="description">🌥️ {weather.desc}</p>
              <div className="extra-info">
                <p>Humidity: 💧{weather.humidity}%</p>
                <p>Wind: 🌬️{weather.wind} km/h</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
