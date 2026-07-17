import PropTypes from "prop-types";
import avatar from "../../assets/Images/image.png";
import { Link } from "react-router-dom";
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
        <Link to="/" className="header__logo-link">
          <img className="header__logo" src={logo} alt="WTWR logo" />
        </Link>

        <time className="header__date-and-location">
          {currentDate}, {weatherData.city}
        </time>
      </div>

      <div className="header__right">
        <ToggleSwitch />

        <button
          className="header__add-clothes-btn"
          type="button"
          onClick={onAddClick}
        >
          + Add Clothes
        </button>

        <Link to="/profile" className="header__profile-link">
          <p className="header__username">Ernest Ogletree</p>

          <img className="header__avatar" src={avatar} alt="User avatar" />
        </Link>
      </div>

      <button className="header__menu-btn" type="button">
        ☰
      </button>
    </header>
  );
}

Header.propTypes = {
  onAddClick: PropTypes.func.isRequired,
  weatherData: PropTypes.shape({
    city: PropTypes.string.isRequired,
  }).isRequired,
};

export default Header;
