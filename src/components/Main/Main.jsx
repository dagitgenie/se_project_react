import PropTypes from "prop-types";
import { useContext } from "react";

import WeatherCard from "../WeatherCard/WeatherCard";
import ItemCard from "../ItemCard/ItemCard";
import { CurrentTemperatureUnitContext } from "../../contexts/CurrentTemperatureUnitContext";

import "./Main.css";

function Main({ clothingItems, onCardClick, onCardLike, weatherData }) {
  const { currentTemperatureUnit } = useContext(CurrentTemperatureUnitContext);

  const currentTemperature = weatherData.temperature[currentTemperatureUnit];

  const filteredClothingItems = weatherData.type
    ? clothingItems.filter((item) => item.weather === weatherData.type)
    : clothingItems;

  return (
    <main className="main">
      <WeatherCard weatherData={weatherData} />

      <p className="main__text">
        Today is {currentTemperature}°{currentTemperatureUnit} / You may want to
        wear:
      </p>

      <ul className="main__cards">
        {filteredClothingItems.map((item) => (
          <ItemCard
            key={item._id}
            item={item}
            onCardClick={onCardClick}
            onCardLike={onCardLike}
          />
        ))}
      </ul>
    </main>
  );
}

Main.propTypes = {
  clothingItems: PropTypes.arrayOf(
    PropTypes.shape({
      _id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      name: PropTypes.string.isRequired,
      imageUrl: PropTypes.string.isRequired,
      weather: PropTypes.string.isRequired,
      likes: PropTypes.arrayOf(PropTypes.string),
    }),
  ).isRequired,

  onCardClick: PropTypes.func.isRequired,
  onCardLike: PropTypes.func.isRequired,

  weatherData: PropTypes.shape({
    type: PropTypes.string.isRequired,
    temperature: PropTypes.shape({
      F: PropTypes.number.isRequired,
      C: PropTypes.number.isRequired,
    }).isRequired,
  }).isRequired,
};

export default Main;
