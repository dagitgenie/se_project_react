import PropTypes from "prop-types";
import WeatherCard from "../WeatherCard/WeatherCard";
import ItemCard from "../ItemCard/ItemCard";
import "./Main.css";

function Main({ clothingItems, onCardClick, weatherData }) {
  const filteredClothingItems = weatherData.type
    ? clothingItems.filter((item) => item.weather === weatherData.type)
    : clothingItems;

  return (
    <main className="main">
      <WeatherCard weatherData={weatherData} />

      <p className="main__text">
        Today is {weatherData.temperature.F}°F / You may want to wear:
      </p>

      <ul className="main__cards">
        {filteredClothingItems.map((item) => (
          <ItemCard key={item._id} item={item} onCardClick={onCardClick} />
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
    }),
  ).isRequired,

  onCardClick: PropTypes.func.isRequired,

  weatherData: PropTypes.shape({
    type: PropTypes.string.isRequired,
    temperature: PropTypes.shape({
      F: PropTypes.number.isRequired,
      C: PropTypes.number.isRequired,
    }).isRequired,
  }).isRequired,
};

export default Main;
