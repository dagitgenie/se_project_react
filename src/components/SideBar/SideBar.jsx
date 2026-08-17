import { useContext } from "react";
import PropTypes from "prop-types";
import { CurrentUserContext } from "../../contexts/CurrentUserContext";
import "./SideBar.css";

function SideBar({ onEditProfile, onSignOut }) {
  const currentUser = useContext(CurrentUserContext);

  if (!currentUser) {
    return null;
  }

  return (
    <aside className="sidebar">
      <div className="sidebar__profile">
        {currentUser.avatar ? (
          <img
            className="sidebar__avatar"
            src={currentUser.avatar}
            alt={`${currentUser.name}'s avatar`}
          />
        ) : (
          <span className="sidebar__avatar-placeholder">
            {currentUser.name[0]}
          </span>
        )}

        <p className="sidebar__username">{currentUser.name}</p>
      </div>

      <div className="sidebar__buttons">
        <button
          className="sidebar__button"
          type="button"
          onClick={onEditProfile}
        >
          Edit profile
        </button>

        <button className="sidebar__button" type="button" onClick={onSignOut}>
          Sign out
        </button>
      </div>
    </aside>
  );
}

SideBar.propTypes = {
  onEditProfile: PropTypes.func.isRequired,
  onSignOut: PropTypes.func.isRequired,
};

export default SideBar;
