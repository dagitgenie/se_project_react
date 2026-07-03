import logo from "../../assets/Images/headerlogo.png";
import ToggleSwitch from "../ToggleSwitch/ToggleSwitch";
import "./Header.css";

function Header({ onAddClick, weatherData }) {
  const currentDate = new Date().toLocaleString("default", {
    month: "long",
    day: "numeric",
  });

  return (
    <header className="header">
      <div className="header__left">
        <img className="header__logo" src={logo} alt="WTWR logo" />
        <time className="header__date-and-location">
          {currentDate}, {weatherData.city}
        </time>
      </div>

      <div className="header__right">
        <ToggleSwitch />

        <button className="header__add-clothes-btn" onClick={onAddClick}>
          + Add Clothes
        </button>

        <p className="header__username">Ernest Ogletree</p>
        <div className="header__avatar">EO</div>
      </div>

      <button className="header__menu-btn" type="button">
        ☰
      </button>
    </header>
  );
}

export default Header;
