import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Signup from "./components/Signup";
import Login from "./components/login";
import Dashboard from "./components/dashboard";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/signup" />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
    );
}

export default App;