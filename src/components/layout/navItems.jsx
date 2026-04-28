import React from "react";
import Login from "@/pages/Login";
// ==========================================================
//  CONFIGURACIÓN DE ELEMENTOS DE NAVEGACIÓN PRINCIPAL
// ==========================================================

const navItems = [
  { name: "Inicio", link: "/" },
  { name: "Acerca de", link: "/about" },
  { name: "Servicios", link: "/services" },
  { name: "Procesos", link: "/process" },
  { name: "Portafolio", link: "/portfolio" },
  { name: "Contacto", link: "/contact" },
  { name: "Icetex", link: "/icetex" },
  { name: "Blog", link: "/blog" },
  { name: "Inicio Sesión", link: "/login" }
];

export default navItems;

/**
 *  Notas:
 *  - Este array define los enlaces visibles en la barra de navegación principal.
 *  - Cada objeto contiene:
 *      name → texto que se muestra en el menú.
 *      link → ruta asociada en React Router.
 * 
 *  - Para agregar un nuevo elemento:
 *      { name: "Ejemplo", link: "/ejemplo" }
 * 
 *  La opción de “Iniciar sesión / Cerrar sesión”
 *      no se incluye aquí porque se maneja dinámicamente
 *      en el componente <NavBar /> según el estado del usuario (loggedIn).
 */