import "./WeatherCard.css";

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

function WeatherCard() {
  const temperature = 75;
  const weatherCondition = "clear";
  const timeOfDay = "day";

  // API version:
  // const temperature = currentWeather.temp.F;
  // const weatherCondition = currentWeather.condition;
  // const timeOfDay = currentWeather.isDay ? "day" : "night";

  return (
    <section className="weather-card">
      <div className="weather-card__box">
        <p className="weather-card__temp">{temperature}°F</p>
      </div>
      <div className="weather-card__weather">

        <img
          className="weather-card__image"
          src={weatherImages[timeOfDay][weatherCondition]}
          alt={`${weatherCondition} weather`}
        />

        <p className="weather-card__condition">Clear</p>
        {/* Future API version: */}
        {/* <p className="weather-card__condition">
          {weatherCondition}
        </p> */}
      </div>
    </section>
  );
}

export default WeatherCard;
