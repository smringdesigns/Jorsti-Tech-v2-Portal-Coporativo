// src/App.jsx
import React from "react";
import "@/App.css";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

// Componentes comunes
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import logo from "@/assets/images/logo.png";
import navItems from "@/components/layout/navItems";
import Content from "@/components/layout/Content";

// Páginas públicas
import Services from "@/pages/Services";
import Contact from "@/pages/Contact";
import About from "@/pages/About";
import Portfolio from "@/pages/Portfolio";
import Process from "@/pages/Process";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import Login from "@/pages/Login";

// Ejemplos de hooks
import ComponentExample from "@/components/examples/components-ejemplo";
import CustomHookComponent from "@/components/examples/CustomHookComponent";

// Páginas privadas
import Dashboard from "@/pages/Dashboard";
import Factura from "@/pages/Factura";
import Cotizacion from "@/pages/Cotizacion";
import CuentaCobro from "@/pages/CuentaCobro";
import ProtectedRoute from "@/components/routing/ProtectedRoute";

/* --------------------------- PÁGINA PRINCIPAL --------------------------- */
function Home() {
  return (
    <div className="text-center">
      <h1>Bienvenido a la página principal</h1>
      <Content />
    </div>
  );
}

/* --------------------- PÁGINA DE EJEMPLO (HOOKS) ------------------------ */
const CustomHookPage = () => (
  <>
    <h1>Ejemplo de Hook personalizado</h1>
    <ComponentExample />
    <CustomHookComponent url="https://jsonplaceholder.typicode.com/users" />
  </>
);

/* ------------------------- LAYOUT CONDICIONAL --------------------------- */
// Rutas que deben ocultar Navbar/Footer
const hiddenLayoutPaths = ["/dashboard", "/factura", "/cotizacion", "/cuenta-cobro"];

const Layout = ({ children }) => {
  const location = useLocation();
  const hideLayout = hiddenLayoutPaths.includes(location.pathname);

  return (
    <>
      {!hideLayout && <Navbar logo={logo} navItems={navItems} />}
      <main>{children}</main>
      {!hideLayout && <Footer />}
    </>
  );
};

/* --------------------------- APP PRINCIPAL ------------------------------ */
const App = () => (
  <Router>
    <Layout>
      <Routes>
        {/* PÚBLICAS */}
        <Route path="/" element={<Home />} />
        <Route path="/custom-hook" element={<CustomHookPage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/process" element={<Process />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogPost />} />
        <Route path="/login" element={<Login />} />

        {/* PRIVADAS */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/factura"
          element={
            <ProtectedRoute>
              <Factura />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cotizacion"
          element={
            <ProtectedRoute>
              <Cotizacion />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cuenta-cobro"
          element={
            <ProtectedRoute>
              <CuentaCobro />
            </ProtectedRoute>
          }
        />

        {/* OPCIONAL: Ruta 404 */}
        <Route path="*" element={<h2 className="text-center">404 | Página no encontrada</h2>} />
      </Routes>
    </Layout>
  </Router>
);

export default App;