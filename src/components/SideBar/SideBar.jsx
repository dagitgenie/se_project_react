import avatar from "../../assets/Images/image.png";
import "./SideBar.css";

function SideBar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__profile">
        <img
          className="sidebar__avatar"
          src={avatar}
          alt="User avatar"
        />

        <p className="sidebar__username">Ernest</p>
      </div>
    </aside>
  );
}

export default SideBar;