import React, { useState } from "react";
import "@/styles/section.css";
import CTA from "@/components/common/CTA";
import { ctaPresets } from "@/data/ctaPresets";
import PortfolioModal from "@/components/portfolio/PortfolioModal";
import FeaturedCarousel from "@/components/portfolio/FeaturedCarousel";
import { portfolioProjects } from "@/data/portfolioData";

const Portfolio = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const openModal = (project) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  const destacados = portfolioProjects.filter((p) => p.destacado);

  return (
    <section className="text-center">
      <h1>Portafolio de Servicios</h1>
      <p>
        En JorSti Tech ofrecemos una variedad de servicios diseñados para
        satisfacer las necesidades tecnológicas y logísticas de nuestras
        comunidades. Nuestro portafolio incluye algunos de nuestros trabajos
        más recientes que muestran nuestra experiencia y calidad.
      </p>

      <CTA {...ctaPresets.empresa} />

      <FeaturedCarousel projects={destacados} />

      <div className="portfolio-grid">
        {portfolioProjects.map((p) => (
          <div key={p.id} className="card" onClick={() => openModal(p)}>
            <img src={p.img} alt={p.titulo} />
            <h3>{p.titulo}</h3>
            <p>{p.descripcion}</p>
          </div>
        ))}
      </div>

      <PortfolioModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        project={selectedProject}
      />
    </section>
  );
};

export default Portfolio;
