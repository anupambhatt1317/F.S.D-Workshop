import React from "react";
import Navbar from "./Navbar";
import "./Dashboard.css";

const Dashboard = () => {

  return (
    <div className="dashboard">

      {/* Separate Navbar Component */}
      <Navbar />

      {/* Dashboard Content */}
      <div className="dashboard-content">

        <h1>Welcome User! 👋</h1>

        <p className="subtitle">
          Welcome to your dashboard.
        </p>

        <div className="details-container">

          {/* Profile Card */}
          <div className="detail-card">

            <h3>👤 Profile</h3>

            <p>
              Name: User
            </p>

            <p>
              Email: user@example.com
            </p>

          </div>


          {/* Account Details Card */}
          <div className="detail-card">

            <h3>📊 Account Details</h3>

            <p>
              Account Status: Active
            </p>

            <p>
              Member Since: 2026
            </p>

          </div>


          {/* Quick Info Card */}
          <div className="detail-card">

            <h3>🚀 Quick Info</h3>

            <p>
              You are successfully logged in.
            </p>

            <p>
              Have a great day!
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;