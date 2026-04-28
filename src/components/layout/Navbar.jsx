import React from "react";
import { NavLink, Link } from "react-router-dom";
import "@/styles/navbar.css";

const Navbar = ({ logo, navItems }) => {
  return (
    <nav className="navbar">
      {/* LOGO */}
      <div className="logo-container">
        <Link to="/">
          <img src={logo} alt="Logo" className="logo" />
        </Link>
      </div>

      {/* MENÚ */}
      <ul className="nav-list">
        {navItems.map((item) => (
          <li key={item.link} className="nav-item">
            <NavLink
              to={item.link}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};


export default Navbar;