
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Login from "./Login";
import Register from "./Register";
import Main from "./Main";
import ProtectedRoute from "./ProtectedRoute";
import "./App.css";

function App() {
  const [isAuth, setIsAuth] = useState(false);

  return (
    <Router>
      <Routes>
        
        <Route
          path="/"
          element={
            <ProtectedRoute isAuth={isAuth}>
              <Main />
            </ProtectedRoute>
          }
        />
           
            

           
    
        <Route path="/login" element={<Login setIsAuth={setIsAuth} />} />
        <Route path="/login/register" element={<Register />} />

     
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
