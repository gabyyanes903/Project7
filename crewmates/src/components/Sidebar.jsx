import { NavLink } from "react-router-dom";
import peek from "../assets/peek.png";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <NavLink to="/" className="nav-item">Home</NavLink>
      <NavLink to="/create" className="nav-item">Create a Crewmate!</NavLink>
      <NavLink to="/gallery" className="nav-item">Crewmate Gallery</NavLink>

      <img src={peek} alt="peek" className="peek-img" />
    </div>
  );
};

export default Sidebar;
