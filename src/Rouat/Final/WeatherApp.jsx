import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import Chart from "chart.js/auto";
import "./WA.css";

export default function WeatherApp() {
  const [city, setCity] = useState(localStorage.getItem("lastCity") || "");
  const [weatherData, setWeatherData] = useState(null);
  const [lang, setLang] = useState("kz");
  const [chart, setChart] = useState(null);
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  const translations = {
    kz: { placeholder: "Қала атын жазыңыз", button: "Таңдау" },
    ru: { placeholder: "Введите название города", button: "Выбрать" },
    en: { placeholder: "Enter city name", button: "Select" },
  };

  useEffect(() => {
    if (mapRef.current && !mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapRef.current).setView([48.0196, 66.9237], 5);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(mapInstanceRef.current);

      if (city) {
        fetchWeather(city);
      }
    }
  }, []);

  const updateMap = async (cityName) => {
    if (!mapInstanceRef.current) return;

    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${cityName}`
    );
    const data = await res.json();

    if (data.length > 0) {
      const lat = parseFloat(data[0].lat);
      const lon = parseFloat(data[0].lon);

      mapInstanceRef.current.setView([lat, lon], 10);

      if (mapInstanceRef.current._marker) {
        mapInstanceRef.current.removeLayer(mapInstanceRef.current._marker);
      }

      const marker = L.marker([lat, lon])
        .addTo(mapInstanceRef.current)
        .bindPopup(cityName)
        .openPopup();

      mapInstanceRef.current._marker = marker;
    }
  };

  const fetchWeather = async (cityName) => {
    try {
      const res = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=0a447dc803d64e249b192310252903&q=${cityName}&days=3&aqi=no&alerts=no`
      );
      const data = await res.json();

      if (data.error) {
        alert("Қате: қала табылмады");
        setWeatherData(null);
        return;
      }

      setWeatherData(data);
      localStorage.setItem("lastCity", cityName);
      updateMap(cityName);
    } catch (err) {
      console.error(err);
      alert("Серверге қосылу мүмкін болмады");
    }
  };

  const showHourlyChart = (hours, temps, label) => {
    const ctx = document.getElementById("hourlyChart").getContext("2d");
    if (chart) chart.destroy();
    const newChart = new Chart(ctx, {
      type: "line",
      data: {
        labels: hours,
        datasets: [
          {
            label: `Температура (${label})`,
            data: temps,
            borderColor: "rgb(42, 50, 102)",
            backgroundColor: "rgba(75, 91, 192, 0.2)",
            fill: true,
            tension: 0.3,
          },
        ],
      },
    });
    setChart(newChart);
    document.getElementById("hourlyChart").style.display = "block";
  };

  return (
    <div className="weather-app">
      <aside>
        <div className="search-container">
          <input
            type="text"
            placeholder={translations[lang].placeholder}
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={() => fetchWeather(city)}>
            {translations[lang].button}
          </button>
        </div>

        <div ref={mapRef} style={{ height: "200px", marginBottom: "10px" }}></div>

        <div className="language-switcher">
          <button className={`lang-btn ${lang === "kz" ? "active" : ""}`} onClick={() => setLang("kz")}>Қаз</button>
          <button className={`lang-btn ${lang === "ru" ? "active" : ""}`} onClick={() => setLang("ru")}>Рус</button>
          <button className={`lang-btn ${lang === "en" ? "active" : ""}`} onClick={() => setLang("en")}>Eng</button>
        </div>
      </aside>

      <main>
        {weatherData && weatherData.location ? (
          <>
            <div className="cityname">{weatherData.location?.name}</div>
            <div className="weather-container">
              {weatherData.forecast?.forecastday?.map((day) => (
                <div key={day.date} className="weathercard">
                  <div className="date">{day.date}</div>
                  <img src={`https:${day.day.condition.icon}`} alt={day.day.condition.text} />
                  <div>{day.day.avgtemp_c}°C</div>
                  <div>{day.day.condition.text}</div>
                  <button
                    onClick={() =>
                      showHourlyChart(
                        day.hour.map((h) => h.time.split(" ")[1]),
                        day.hour.map((h) => h.temp_c),
                        day.date
                      )
                    }
                  >
                    Сағаттық ауа райы
                  </button>
                </div>
              ))}
            </div>
            <canvas id="hourlyChart" style={{ display: "none", maxWidth: "100%" }}></canvas>
          </>
        ) : (
          <p>Қаланы енгізіп, таңдаңыз.</p>
        )}
      </main>
    </div>
  );
}
