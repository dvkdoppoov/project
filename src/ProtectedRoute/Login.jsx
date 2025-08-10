
import React from "react";
import { Link, useNavigate } from "react-router-dom";


export default function Login({ setIsAuth }) {
  const navigate = useNavigate();

  const handleLogin = () => {
    setIsAuth(true);
    navigate("/");
  };

  return (
    <div>
      <h2>Login Page</h2>
       <input type="text" placeholder="Username" />
       <p></p>
        <input type="password" placeholder="Password" />
        <p></p>
      <button onClick={handleLogin}>Login</button>
      <p className="fef">Don't have an account? <Link to="/login/register">Register</Link></p>
    </div>
  );
}
