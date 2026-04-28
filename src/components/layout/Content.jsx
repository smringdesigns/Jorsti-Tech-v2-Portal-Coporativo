import React from "react";
import "@/styles/content.css";
import { Link } from "react-router-dom";
import CTA from "@/components/common/CTA";
import { ctaPresets } from "@/data/ctaPresets";
import ia from "@/assets/images/IA7.webp";

const Content = () => (
  <div className="landing-wrapper">
    {/* Sección principal */}
    <section className="landing-section">
      <div className="landing-content">
        <h1 className="landing-title">
          CONECTAMOS TECNOLOGÍA Y SERVICIOS <br /> CON QUIEN MÁS LO NECESITAN
        </h1>

        <p className="landing-subtitle">
          En <span className="text-accent">JorSti Tech</span> desarrollamos soluciones digitales, asesorías y servicios
          que impulsan negocios y comunidades hacia el futuro.
        </p>

        <a href="/services" className="btn-accent landing-button">
           Explora nuestros servicios
        </a>
      </div>

      <div className="landing-image-container">
        <Link to="/services">
          <img
            src={ia}
            alt="Conectamos tecnología y servicios"
            className="landing-image"
            title="Conectamos"
          />
        </Link>
      </div>
    </section>

    {/* Sección CTA secundaria */}
    <section className="cta-section">
      {/* CTA al integrado */}
      <CTA {...ctaPresets.app} />
    </section>
  </div>
);

export default Content;
