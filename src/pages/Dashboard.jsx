// src/pages/Dashboard.jsx
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAutoLogout from "@/hooks/useAutoLogout";
import "@/styles/dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();
  useAutoLogout();

  useEffect(() => {
    const loggedIn = localStorage.getItem("loggedIn") === "true";
    if (!loggedIn) {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("userEmail");
    navigate("/login", { replace: true });
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Panel Administrativo</h1>
        <button onClick={handleLogout} className="logout-button">
          🚪 Cerrar Sesión
        </button>
      </div>
      
      <p>Selecciona una opción para empezar:</p>

      <div className="dashboard-cards">
        {/*  SIN target="_blank" */}
        <Link to="/factura" className="dashboard-card">
          <h2>🧾 Factura</h2>
          <p>Genera facturas de manera rápida y sencilla.</p>
        </Link>

        <Link to="/cotizacion" className="dashboard-card">
          <h2>📑 Cotización</h2>
          <p>Crea cotizaciones claras para tus clientes.</p>
        </Link>

        <Link to="/cuenta-cobro" className="dashboard-card">
          <h2>💰 Cuenta de Cobro</h2>
          <p>Administra cuentas de cobro de forma organizada.</p>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;