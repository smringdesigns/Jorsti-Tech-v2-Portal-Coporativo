import React from "react";
import ReactModal from "react-modal";
import { Link } from "react-router-dom";

ReactModal.setAppElement("#root");

const PortfolioModal = ({ isOpen, onClose, project }) => {
  if (!project) return null;

  return (
    <ReactModal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="modal-content"
      overlayClassName="modal-overlay"
    >
      <button onClick={onClose} className="close-btn">
        ×
      </button>
      <img src={project.img} alt={project.titulo} className="modal-img" />
      <h2>{project.titulo}</h2>
      <p>{project.descripcion}</p>
      <p className="modal-tech">
        <strong>Tecnologías:</strong> {project.tecnologias?.join(", ")}
      </p>
      <Link to={project.link} className="btn btn-primary">
        Ver proyecto
      </Link>
    </ReactModal>
  );
};

export default PortfolioModal;