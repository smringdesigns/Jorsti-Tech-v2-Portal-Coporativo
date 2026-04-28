import { Link } from "react-router-dom";
import "@/styles/cta.css"; // estilos unificados del CTA

/**
 * Componente CTA reutilizable
 *
 * @param {string} title - Encabezado principal
 * @param {string} highlight - Palabra destacada dentro del título
 * @param {string} description - Texto descriptivo
 * @param {string} buttonText - Texto del botón
 * @param {string} buttonLink - Ruta del enlace
 * @param {string} variant - Variante visual adicional opcional ('shadow', etc.)
 */
export default function CTA({
  title,
  highlight,
  description,
  buttonText,
  buttonLink,
  variant = "",
}) {
  return (
    <section className={`cta-section ${variant}`}>
      <div className="cta-container">
        <h2>
          {title} <span className="highlight">{highlight}</span>
        </h2>
        <p>{description}</p>
        <Link to={buttonLink} className="section-button">
          {buttonText}
        </Link>
      </div>
    </section>
  );
}