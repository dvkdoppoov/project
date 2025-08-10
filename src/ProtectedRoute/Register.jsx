

import React from "react";
import { Link } from "react-router-dom";

export default function Register() {
  return (
    <div>
      <h2>Register Page</h2>
      <form>
        <input type="text" placeholder="Username" />
        <input type="password" placeholder="Password" />
        <button type="submit">Register</button>
      </form>
      <p>Already have an account <Link to="/login">Login</Link></p>
    </div>
  );
}
