import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import Account from "./components/Account";

function App() {
  // Single source of truth for user
  const [user, setUser] = useState(null);

  // Load user from localStorage on first render
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) setUser(storedUser);
  }, []);

  // Update localStorage whenever user changes
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  const handleLogin = (email, password) => {
    if (!user) return false; // no user registered yet

    if (user.email === email && user.password === password) {
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={user ? <Navigate to="/account" /> : <Login onLogin={handleLogin} setUser={setUser} />}
        />
        <Route
          path="/register"
          element={user ? <Navigate to="/account" /> : <Register setUser={setUser} />}
        />
        <Route
          path="/account"
          element={user ? <Account user={user} setUser={setUser} onLogout={handleLogout} /> : <Navigate to="/" />}
        />
      </Routes>
    </Router>
  );
}

export default App;
