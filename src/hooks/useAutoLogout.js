import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function useAutoLogout() {
  const navigate = useNavigate();

  useEffect(() => {
    let logoutTimer;
    let warningTimer;

    const logout = () => {
      localStorage.removeItem("loggedIn");
      localStorage.removeItem("userEmail");
      alert("Tu sesión ha sido cerrada por inactividad.");
      navigate("/login", { replace: true });
    };

    const showWarning = () => {
      alert("Tu sesión se cerrará automáticamente en 1 minuto por inactividad.");
    };

    const resetTimer = () => {
      clearTimeout(logoutTimer);
      clearTimeout(warningTimer);
      warningTimer = setTimeout(showWarning, 29 * 60 * 1000);
      logoutTimer = setTimeout(logout, 30 * 60 * 1000);
    };

    const events = ["mousemove", "keydown", "click", "scroll"];
    events.forEach((e) => window.addEventListener(e, resetTimer));

    resetTimer();

    return () => {
      events.forEach((e) => window.removeEventListener(e, resetTimer));
      clearTimeout(logoutTimer);
      clearTimeout(warningTimer);
    };
  }, [navigate]);
}