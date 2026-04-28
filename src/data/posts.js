const posts = [
  {
    id: 1,
    title: "Tendencias en desarrollo web para 2025",
    date: "Febrero 2, 2025",
    excerpt: "El diseño web sigue evolucionando con IA, PWAs y experiencias inmersivas...",
    content: `La evolución del desarrollo web continúa impulsada por tecnologías que priorizan la velocidad, la personalización y la accesibilidad. 
Las Progressive Web Apps (PWA) ofrecen experiencias similares a las aplicaciones nativas, mientras que la inteligencia artificial comienza a adaptarse al diseño, anticipando comportamientos del usuario.

El enfoque en la accesibilidad y el diseño responsivo sigue siendo clave. Además, el uso de IA generativa para optimizar interfaces o crear contenido está marcando una nueva era en la creación web.

Fuentes:
- Smashing Magazine: "Web Development in 2025"
- MDN Web Docs: "Progressive Web Apps Overview"
- Nielsen Norman Group UX Research`
  },
  {
    id: 2,
    title: "Cómo la tecnología impulsa los pequeños negocios",
    date: "Enero 15, 2025",
    excerpt: "En este artículo exploramos cómo las pymes pueden usar herramientas digitales para crecer...",
    content: `Las pequeñas y medianas empresas están usando la tecnología como su principal aliada para competir con grandes corporaciones. 
Soluciones basadas en la nube, el comercio electrónico y la automatización de procesos permiten reducir costos y llegar a nuevos clientes.

Herramientas como CRMs, software contable en la nube o plataformas de marketing digital ayudan a optimizar recursos y mejorar la eficiencia operativa. 
El verdadero desafío radica en la capacitación tecnológica del personal y en la seguridad de los datos.

Fuentes:
- Forbes Technology Council: "Digital Transformation for SMEs"
- Microsoft SMB Blog: "Technology and Business Growth"
- Deloitte Insights: "The Rise of the Digital Small Business"`
  },
  {
    id: 3,
    title: "Ciberseguridad en 2025: lo que toda pyme debe saber",
    date: "Abril 1, 2025",
    excerpt: "Aprende prácticas simples y efectivas para proteger la información de tu negocio ante amenazas digitales...",
    content: `El crecimiento de los ataques informáticos ha convertido la ciberseguridad en una prioridad estratégica. 
Las pymes se ven afectadas por phishing, ransomware y vulnerabilidades en servicios en la nube.

Implementar autenticación multifactor, copias de seguridad automáticas, políticas de contraseñas seguras y formación del personal son medidas esenciales. 
Proteger los datos ya no es una opción, sino una obligación para mantener la confianza del cliente.

Fuentes:
- Kaspersky Blog: "Cybersecurity Trends 2025"
- IBM Security Intelligence: "Annual Threat Report"
- CSO Online: "SMB Security Practices"`
  },
  {
    id: 4,
    title: "Transformación digital: cómo la IA está cambiando el trabajo diario",
    date: "Marzo 5, 2025",
    excerpt: "Exploramos cómo las herramientas basadas en inteligencia artificial optimizan tareas y mejoran la productividad empresarial...",
    content: `La inteligencia artificial está transformando la manera de trabajar en todas las industrias. Desde la automatización de tareas administrativas hasta la asistencia en la toma de decisiones, la IA permite enfocar el talento humano en tareas más creativas y estratégicas.

Los algoritmos de aprendizaje automático ayudan a analizar datos en tiempo real, detectar patrones y recomendar soluciones. 
Integrar IA no significa reemplazar empleos, sino incrementar la eficiencia y competitividad empresarial.

Fuentes:
- McKinsey Global Institute: "The State of AI in 2025"
- Harvard Business Review: "AI and the Future of Work"
- PwC: "AI Adoption and Workforce Impact"`
  },
  {
    id: 5,
    title: "Ventajas del cómputo en la nube para startups",
    date: "Marzo 18, 2025",
    excerpt: "La adopción de servicios en la nube permite reducir costos, escalar operaciones y mejorar la seguridad sin grandes inversiones...",
    content: `El cómputo en la nube ha facilitado que las startups lancen y escalen productos con bajo costo operativo. 
Plataformas como AWS, Google Cloud y Azure proveen infraestructura flexible que puede crecer al ritmo del negocio.

Además, la nube mejora la colaboración remota y la seguridad mediante respaldos automáticos y control de acceso.

Fuentes:
- AWS Startups Blog
- Google Cloud Case Studies
- Gartner: "Cloud Computing Trends 2025"`
  },
  {
    id: 6,
    title: "El futuro del ecommerce: compras personalizadas con IA",
    date: "Julio 5, 2025",
    excerpt: "La inteligencia artificial está revolucionando el comercio en línea con recomendaciones personalizadas y chatbots inteligentes...",
    content: `El futuro del comercio electrónico se basa en la personalización. 
Gracias a algoritmos de IA, las tiendas online pueden ofrecer recomendaciones creadas a la medida, analizando comportamiento de compra y preferencias.

La integración de chatbots inteligentes también mejora la atención al cliente 24/7, mientras la realidad aumentada redefine la experiencia de compra.

Fuentes:
- Shopify Blog: "Ecommerce and AI 2025"
- IBM Watson Commerce Insights
- eMarketer: "AI and Personalization in Retail"`
  },
  {
    id: 7,
    title: "Automatización de marketing: cómo ahorrar tiempo y aumentar ventas",
    date: "Junio 10, 2025",
    excerpt: "Descubre cómo las herramientas de automatización gestionan campañas y mejoran los resultados de marketing digital...",
    content: `Las herramientas de automatización permiten programar campañas, segmentar audiencias y medir resultados sin intervención continua. 
Esto permite que los equipos se enfoquen en la estrategia, no solo en la ejecución.

Las plataformas más usadas incluyen HubSpot, Mailchimp y ActiveCampaign. 
La clave está en combinar automatización con mensajes personalizados y humanos.

Fuentes:
- HubSpot Blog: "Marketing Automation Strategies"
- Mailchimp Resources
- Gartner Digital Marketing Trends`
  },
  {
    id: 8,
    title: "UX y accesibilidad: las claves del diseño web moderno",
    date: "Abril 14, 2025",
    excerpt: "Descubre cómo mejorar la experiencia del usuario y la accesibilidad de tu sitio con principios de diseño inclusivo...",
    content: `El diseño centrado en el usuario (UX) no solo busca estética, sino usabilidad y accesibilidad. 
Un sitio accesible garantiza que cualquier persona, sin importar sus capacidades, pueda navegarlo fácilmente.

Cumplir con los estándares WCAG y ofrecer una experiencia adaptativa mejora la reputación de la marca y el SEO del sitio.

Fuentes:
- W3C: Web Accessibility Initiative
- Nielsen Norman Group: UX Best Practices
- Adobe Blog: "Inclusive Design in 2025"`
  },
  {
    id: 9,
    title: "Machine Learning para principiantes: de teoría a práctica",
    date: "Mayo 25, 2025",
    excerpt: "Aprende los fundamentos del aprendizaje automático y cómo aplicarlo en proyectos sin ser experto en programación...",
    content: `El aprendizaje automático permite a las computadoras aprender patrones sin ser programadas explícitamente. 
Hoy existen herramientas que facilitan su adopción, como TensorFlow, PyTorch y plataformas no-code de IA.

Las aplicaciones van desde el análisis predictivo hasta la clasificación de imágenes o detección de fraudes.

Fuentes:
- Google AI Blog
- Towards Data Science
- Coursera: "Intro to Machine Learning"`
  },
  {
    id: 10,
    title: "Blockchain más allá de las criptomonedas",
    date: "Junio 25, 2025",
    excerpt: "Explora cómo blockchain ayuda a empresas con trazabilidad, contratos inteligentes y gestión de datos descentralizada...",
    content: `Blockchain ha pasado de ser sinónimo de criptomonedas a aplicarse en logística, salud y trazabilidad de producto. 
Su principio básico —un registro seguro y transparente— ofrece confianza sin intermediarios.

Contratos inteligentes y sistemas de gestión documental basados en blockchain son tendencia en múltiples sectores.

Fuentes:
- IBM Blockchain Blog
- Deloitte Insights: "Beyond Cryptocurrency"
- CoinDesk: "Blockchain Applications"`
  },
  {
    id: 11,
    title: "Tecnología verde: innovación con impacto sostenible",
    date: "Mayo 2, 2025",
    excerpt: "Cada vez más empresas adoptan soluciones tecnológicas que reducen su huella ambiental y optimizan recursos...",
    content: `El concepto de tecnología verde abarca desde centros de datos eficientes hasta energías renovables integradas al ámbito digital. 
Las empresas están reduciendo consumos energéticos mediante inteligencia artificial y automatización.

Desarrollar productos tecnológicos sostenibles se ha convertido en un valor competitivo.

Fuentes:
- World Economic Forum: "Sustainable Tech"
- GreenTech Media
- Microsoft Sustainability Report`
  },
  {
    id: 12,
    title: "Interfaces por voz: el siguiente paso en experiencia de usuario",
    date: "Noviembre 7, 2025",
    excerpt: "Con asistentes virtuales cada vez más precisos, el diseño de interfaces habladas redefine la interacción con la tecnología...",
    content: `Las interfaces de voz están transformando el modo en que interactuamos con dispositivos. 
Los asistentes virtuales evolucionan gracias al procesamiento del lenguaje natural, permitiendo conversaciones más humanas.

Las empresas adoptan esta tecnología para ofrecer accesibilidad, facilidad y rapidez en la navegación de sus servicios.

Fuentes:
- Google Design: "Voice Interface Patterns"
- Amazon Alexa Developers Blog
- UX Collective: "Designing for Voice"`
  }
];

export default posts;