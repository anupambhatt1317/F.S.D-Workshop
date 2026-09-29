import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="navbar">

      <div className="navbar-logo">
        <h2>STUDENT PORTAL</h2>
      </div>

      <div className="navbar-links">

        <button onClick={() => navigate("/dashboard")}>
          Home
        </button>

        <button onClick={() => navigate("/courses")}>
          Courses
        </button>

        <button onClick={() => navigate("/assignments")}>
          Assignments
        </button>

        <button onClick={() => navigate("/results")}>
          Results
        </button>

        <button onClick={() => navigate("/profile")}>
          Profile
        </button>

        <button
          className="logout-button"
          onClick={() => navigate("/login")}
        >
          Logout
        </button>

      </div>

    </nav>
  );
};

export default Navbar;