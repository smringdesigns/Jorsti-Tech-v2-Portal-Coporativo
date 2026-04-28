// Importar las imágenes directamente desde tu carpeta /src/assets/images
import proyecto1 from "@/assets/images/proyecto_1.png";
import proyecto2 from "@/assets/images/proyecto_2.png";
import proyecto3 from "@/assets/images/proyecto_3.png";
import proyecto4 from "@/assets/images/proyecto_4.png";
import proyecto5 from "@/assets/images/proyecto_5.png";
import proyecto6 from "@/assets/images/proyecto_6.png";

// Exportar la lista de proyectos
export const portfolioProjects = [
  {
    id: 1,
    titulo: "App Logística",
    descripcion: "Plataforma para gestionar flotas y rutas en tiempo real.",
    img: proyecto1, // Imagen importada
    link: "/proyectos/logistica",
    categoria: "logistica",
    destacado: true,
    tecnologias: ["React", "Node", "MongoDB"],
  },
  {
    id: 2,
    titulo: "Sitio Web Corporativo",
    descripcion: "Diseño responsive para la nueva imagen de marca.",
    img: proyecto2, // Imagen importada
    link: "/proyectos/corporativo",
    categoria: "web",
    destacado: true,
    tecnologias: ["Next.js", "Tailwind"],
  },
  {
    id: 3,
    titulo: "E-commerce Personalizado",
    descripcion: "Tienda en línea dinámica con panel administrativo.",
    img: proyecto3,
    link: "/proyectos/ecommerce",
    categoria: "web",
    destacado: false,
    tecnologias: ["React", "Firebase"],
  },
  {
    id: 4,
    titulo: "Dashboard de Monitoreo",
    descripcion: "Herramienta para visualizar métricas de rendimiento.",
    img: proyecto4,
    link: "/proyectos/dashboard",
    categoria: "logistica",
    destacado: true,
    tecnologias: ["React", "Chart.js"],
  },
  {
    id: 5,
    titulo: "App de Rastreo GPS",
    descripcion: "Aplicación para seguimiento vehicular en tiempo real.",
    img: proyecto5,
    link: "/proyectos/rastreo",
    categoria: "movil",
    destacado: false,
    tecnologias: ["React Native", "Expo"],
  },
  {
    id: 6,
    titulo: "Portal de Servicios Internos",
    descripcion: "Plataforma centralizada para la gestión de servicios.",
    img: proyecto6,
    link: "/proyectos/portal",
    categoria: "web",
    destacado: false,
    tecnologias: ["Vue", "Node.js"],
  },
];