import WeatherCard from "../WeatherCard/WeatherCard";
import ItemCard from "../ItemCard/ItemCard";
import "./Main.css";

function Main({ clothingItems, onCardClick }) {
  return (
    <main className="main">
      <WeatherCard />

      <p className="main__text">Today is 75°F / You may want to wear:</p>

      <ul className="main__cards">
        {clothingItems.map((item) => (
          <ItemCard key={item._id} item={item} onCardClick={onCardClick} />
        ))}
      </ul>
    </main>
  );
}

export default Main;
