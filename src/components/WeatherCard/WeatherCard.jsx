import PropTypes from "prop-types";
import "./WeatherCard.css";
import { useContext } from "react";
import { CurrentTemperatureUnitContext } from "../../contexts/CurrentTemperatureUnitContext";

import dayClear from "../../assets/weather/clear-day.svg";
import dayCloudy from "../../assets/weather/cloudy-1-day.svg";
import dayRain from "../../assets/weather/rainy-1-day.svg";

import nightClear from "../../assets/weather/clear-night.svg";
import nightCloudy from "../../assets/weather/cloudy-1-night.svg";
import nightRain from "../../assets/weather/rainy-1-night.svg";

const weatherImages = {
  day: {
    clear: dayClear,
    cloudy: dayCloudy,
    rain: dayRain,
  },
  night: {
    clear: nightClear,
    cloudy: nightCloudy,
    rain: nightRain,
  },
};

function WeatherCard({ weatherData }) {
  const { currentTemperatureUnit } = useContext(CurrentTemperatureUnitContext);

  const temperature = weatherData.temperature[currentTemperatureUnit];
  const weatherCondition = weatherData.condition || "clear";
  const timeOfDay = weatherData.isDay ? "day" : "night";

  const imageCondition =
    weatherCondition === "clouds" ? "cloudy" : weatherCondition;

  const weatherImage =
    weatherImages[timeOfDay]?.[imageCondition] || weatherImages.day.clear;

  return (
    <section className="weather-card">
      <div className="weather-card__box">
        <p className="weather-card__temp">
          {temperature}°{currentTemperatureUnit}
        </p>
      </div>

      <div className="weather-card__weather">
        <img
          className="weather-card__image"
          src={weatherImage}
          alt={`${weatherCondition} weather`}
        />

        <p className="weather-card__condition">
          {weatherCondition === "clear" ? "Sunny" : weatherCondition}
        </p>
      </div>
    </section>
  );
}
WeatherCard.propTypes = {
  weatherData: PropTypes.shape({
    temperature: PropTypes.shape({
      F: PropTypes.number.isRequired,
      C: PropTypes.number.isRequired,
    }).isRequired,
    condition: PropTypes.string.isRequired,
    isDay: PropTypes.bool.isRequired,
  }).isRequired,
};

export default WeatherCard;
