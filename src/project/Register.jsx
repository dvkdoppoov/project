import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./App.css"; 


function Register({ setIsAuth }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    username: "",
    phone: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [res, setRes] = useState("");
  const navigate = useNavigate();

  // 🔍 Валидация функциясы
  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Атыңызды жазыңыз";
    if (!form.email.trim()) {
      newErrors.email = "Email енгізіңіз";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Дұрыс email формат емес";
    }

    if (!form.username.trim()) newErrors.username = "Username қажет";
    if (!form.phone.trim()) {
      newErrors.phone = "Телефон нөмірін енгізіңіз";
    } else if (!/^\d{10,15}$/.test(form.phone)) {
      newErrors.phone = "Телефон тек сандар және 10-15 таңба";
    }

    if (!form.password) {
      newErrors.password = "Құпиясөз керек";
    } else if (form.password.length < 6) {
      newErrors.password = "Құпиясөз кемінде 6 таңбадан тұруы керек";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // енгізген кезде қатені өшіру
  };

  const send = () => {
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    axios
      .post("https://687c8227918b6422432e68c8.mockapi.io/api/v1/login", form)
      .then((response) => {
        setRes("Тапсырыс жіберілді, номері: " + response.data.id);
        localStorage.setItem("isAuth", "true");
        setIsAuth(true);
        navigate("/");
      })
      .catch((error) => {
        console.error("Қате:", error);
        setRes("Қате орын алды. Қайта көріңіз.");
      });
  };

  return (
     <div>
    <div className="login-container">
      <form className="login-form" onSubmit={(e) => e.preventDefault()}>
        <h2>Жүйеге кіру</h2>
       
        <label>Атыңыз</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className={errors.name ? "input-error" : ""}
        />
        {errors.name && <span className="error-text">{errors.name}</span>}

        <label>Email</label>
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          className={errors.email ? "input-error" : ""}
        />
        {errors.email && <span className="error-text">{errors.email}</span>}

        <label>Username</label>
        <input
          name="username"
          value={form.username}
          onChange={handleChange}
          className={errors.username ? "input-error" : ""}
        />
        {errors.username && <span className="error-text">{errors.username}</span>}

        <label>Телефон</label>
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          className={errors.phone ? "input-error" : ""}
        />
        {errors.phone && <span className="error-text">{errors.phone}</span>}

        <label>Құпиясөз</label>
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          className={errors.password ? "input-error" : ""}
        />
        {errors.password && <span className="error-text">{errors.password}</span>}

        <button type="button" onClick={send}>
          Жіберу
        </button>

        {res && <p className="result-message">{res}</p>}
      </form>
    </div>
    </div>
  );
}

export default Register;
