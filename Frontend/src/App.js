import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";
import ForgotPassword from "./components/ForgotPassword";
import ProductList from "./pages/ProductList";
import ProductDetails from "./pages/ProductDetails";

import { isAuthenticated, getStoredUser } from "./services/authService";

function App() {
  const [user, setUser] = useState(null);


  useEffect(() => {
    if (isAuthenticated()) {
      const storedUser = getStoredUser();
      setUser(storedUser);
    }
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  const handleSignupSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <BrowserRouter>
      <Routes>

        {/* Default Route */}
        <Route
          path="/"
          element={
            user ? (
              <Dashboard onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* Public Routes */}
        <Route
          path="/login"
          element={
            user ? (
              <Navigate to="/" />
            ) : (
              <Login onLoginSuccess={handleLoginSuccess} />
            )
          }
        />

        <Route
          path="/signup"
          element={
            user ? (
              <Navigate to="/" />
            ) : (
              <Signup onSignupSuccess={handleSignupSuccess} />
            )
          }
        />

        <Route
          path="/forgot-password"
          element={
            user ? <Navigate to="/" /> : <ForgotPassword />
          }
        />

        {/* Protected Routes */}
        <Route
          path="/products"
          element={
            user ? <ProductList /> : <Navigate to="/login" />
          }
        />

        <Route
 path="/products/:id"
           element={
            user ? <ProductDetails /> : <Navigate to="/login" />
          }
        />

        {/* Dashboard direct route */}
        <Route
          path="/dashboard"
          element={
            user ? (
              <Dashboard onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;