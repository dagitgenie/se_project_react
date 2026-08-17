import { useContext } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import logo from "../../assets/Images/headerlogo.png";
import ToggleSwitch from "../ToggleSwitch/ToggleSwitch";
import { CurrentUserContext } from "../../contexts/CurrentUserContext";
import "./Header.css";

function Header({
  onAddClick,
  onRegisterClick,
  onLoginClick,
  weatherData,
  isLoggedIn,
}) {
  const currentUser = useContext(CurrentUserContext);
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

        {isLoggedIn && currentUser ? (
          <>
            <button
              className="header__add-clothes-btn"
              type="button"
              onClick={onAddClick}
            >
              + Add Clothes
            </button>

            <Link to="/profile" className="header__profile-link">
              <p className="header__username">{currentUser.name}</p>

              {currentUser.avatar ? (
                <img
                  className="header__avatar"
                  src={currentUser.avatar}
                  alt={`${currentUser.name}'s avatar`}
                />
              ) : (
                <span className="header__avatar-placeholder">
                  {currentUser.name[0]}
                </span>
              )}
            </Link>
          </>
        ) : (
          <div className="header__auth-buttons">
            <button
              className="header__auth-btn"
              type="button"
              onClick={onRegisterClick}
            >
              Sign Up
            </button>

            <button
              className="header__auth-btn"
              type="button"
              onClick={onLoginClick}
            >
              Log In
            </button>
          </div>
        )}
      </div>

      <button className="header__menu-btn" type="button">
        ☰
      </button>
    </header>
  );
}

Header.propTypes = {
  onAddClick: PropTypes.func.isRequired,
  onRegisterClick: PropTypes.func.isRequired,
  onLoginClick: PropTypes.func.isRequired,
  isLoggedIn: PropTypes.bool.isRequired,
  weatherData: PropTypes.shape({
    city: PropTypes.string.isRequired,
  }).isRequired,
};

export default Header;
