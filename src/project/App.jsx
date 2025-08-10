import { BrowserRouter as Router, Routes, Route, Navigate, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Login from "./Login";
import Home from "./Home";
import Bookingpage from "./Bookingpage";
import ProtectedRoute from "./ProtectedRoute";
import Bookingpagelist from "./Bookingpagelist";
import Footer from "./FoterPage";
import "./App.css";
import Register from "./Register"
import Vidio from "./Vidio";


function App() {
  const [isAuth, setIsAuth] = useState(() => {
    return localStorage.getItem("isAuth") === "true";
  });

  useEffect(() => {
    localStorage.setItem("isAuth", isAuth);
  }, [isAuth]);

  const handleLogout = () => {
    setIsAuth(false);
    localStorage.removeItem("isAuth");
  };

  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/booking">Book</Link>
            <Link to="/bookinglist">Booking List</Link>
 
 <Link to="/vidio"> football match</Link>
            {!isAuth ? <div>
             <Link to="/Register">sign in</Link>
              <Link to="/login">Login</Link> 
              </div>
             : 
              <button onClick={handleLogout}>Logout</button>
            }
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register/>}/>
         <Route path="/vidio" element={<Vidio/>}/>
          <Route path="/login" element={<Login setIsAuth={setIsAuth} />} />
          <Route
            path="/booking"
            element={
              <ProtectedRoute isAuth={isAuth}>
                <Bookingpage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/bookinglist"
            element={
              <ProtectedRoute isAuth={isAuth}>
                <Bookingpagelist />
              </ProtectedRoute>
            }
            />
            <Route
            path="/bookinglist"
            element={
              <ProtectedRoute isAuth={isAuth}>
                <Bookingpagelist />
              </ProtectedRoute>
            }
           />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
