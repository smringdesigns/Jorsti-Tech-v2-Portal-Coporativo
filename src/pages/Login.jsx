import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "@/styles/login.css";
import ia from "@/assets/images/IA.webp";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email === "jorstitech@gmail.com" && password === "smussa1") {
      setError("");
      setIsSuccess(true);

      setTimeout(() => {
        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("userEmail", email);
        navigate("/dashboard");
      }, 2000);
    } else {
      setError("Usuario o contraseña incorrectos");
    }
  };

  return (
    <div className="login-split-container">
      {/* Lado de la imagen */}
      <div className="login-image-side">
        <Link to="/">
          <img 
            src= {ia}
            alt="Imagen decorativa"
            className = "login-image"
            title="Inicio Sesion"
          />
        </Link>
      </div>

      {/* Lado del formulario */}
      <div className="login-form-side">
        <div className="login-container">
          {isSuccess ? (
            <div className="login-success-message">
              <h2>¡Login Exitoso!</h2>
              <p>Redirigiendo al dashboard...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="login-form">
              <div className="login-form-content">
                <div className="login-form-header">
                  <h2>Iniciar Sesión</h2>
                </div>
                <div className="login-form-fields">
                  <input
                    type="email"
                    placeholder="Correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  {error && <p className="login-error">{error}</p>}
                  <button type="submit" className="login-button">
                    Ingresar
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;