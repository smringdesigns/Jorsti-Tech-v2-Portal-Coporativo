import React from "react";
import Card from "../components/common/Card"; 
import { Link } from "react-router-dom";
import CTA from "@/components/common/CTA";
import { ctaPresets } from "@/data/ctaPresets";

const Services = () => {
  return (
    <div className="services-container">
      <div className="text-center">
        <h1>Nuestros Servicios</h1>
        <p>
          Ofrecemos soluciones digitales integrales adaptadas a las necesidades de tu negocio, 
          proyecto o comunidad. Desde tecnología hasta asesorías y logística, todo desde una sola 
          plataforma.
        </p>
      </div>

      <div className="card-container">
        <Card 
          title="Desarrollo Web" 
          description="Creamos sitios web personalizados y optimizados para tu negocio." 
        />
        <Card 
          title="Asesoría Estudiantil" 
          description="Te ayudamos a gestionar tus trámites con ICETEX de manera eficiente." 
        />
        <Card 
          title="Logística de Envíos" 
          description="Facilitamos tus envíos con Coordinadora para que lleguen a tiempo." 
        />
        <Card 
          title="Corresponsalía Bancaria" 
          description="Plataformas de corresponsalía bancaria para tu comodidad." 
        />
      </div>

      {/* CTA al integrado */}
      <CTA {...ctaPresets.general} />
    </div>
  );
};

export default Services;
