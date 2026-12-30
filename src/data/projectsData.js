export const projectsData = [
  {
    id: 1,
    demoKey: 'urban',
    featured: true,
    category: 'Web Corporativa',
    title: 'Urban Proyectos',
    shortDescription:
      'Sitio web corporativo de 12 páginas en WordPress (WPBakery y Slider Revolution), administración y enrutamiento de leads.',
    icon: 'bi-building',
    technologies: ['WordPress', 'WPBakery', 'Slider Revolution', 'SEO'],
    problem:
      'La empresa necesitaba una presencia digital sólida, estructurada y fácil de administrar para presentar su portafolio de proyectos inmobiliarios y capturar prospectos de manera confiable.',
    solution:
      'Desarrollé un sitio corporativo de 12 páginas en WordPress utilizando WPBakery y Slider Revolution, optimizando la navegación comercial, la configuración administrativa y el enrutamiento automático de notificaciones de leads.',
    features: [
      'Arquitectura corporativa de 12 páginas enfocada en conversión',
      'Maquetación visual editable con WPBakery y banners dinámicos con Slider Revolution',
      'Configuración del panel administrativo para gestión autónoma del contenido',
      'Enrutamiento de notificaciones de leads hacia las áreas comerciales',
      'Diseño responsive adaptado a escritorio, tablet y móvil',
    ],
    results:
      'Plataforma corporativa publicada en producción que centraliza la oferta de la empresa y asegura la recepción oportuna de consultas comerciales.',
    lesson:
      'Aprendí a estructurar sitios corporativos escalables en WordPress equilibrando estética, facilidad de edición para el cliente y flujos confiables de captación de leads.',
    demoUrl: 'https://urbanproyectos.pe',
    demoLabel: 'Ver sitio',
    githubUrl: null,
  },
  {
    id: 2,
    demoKey: 'fichacamba',
    featured: true,
    category: 'PWA · Salud',
    title: 'FichaCamba (MVP)',
    shortDescription:
      'Progressive Web App (PWA) para agendamiento de turnos en centros de salud periurbanos desde el celular.',
    icon: 'bi-heart-pulse',
    technologies: ['React', 'Vite', 'Tailwind CSS', 'PWA'],
    problem:
      'Los pacientes en zonas periurbanas suelen enfrentar largas filas desde temprano para obtener una ficha médica, sin visibilidad previa de horarios ni especialidades disponibles.',
    solution:
      'Diseñé un MVP como Progressive Web App (PWA) liviana y mobile-first que permite elegir centro de salud, especialidad y horario en pocos pasos desde cualquier dispositivo.',
    features: [
      'Flujo guiado de agendamiento en pasos simples',
      'Interfaz instalable y optimizada para dispositivos móviles (PWA)',
      'Selección de centro de salud, especialidad y franja horaria',
      'Confirmación visual con número de ficha y recordatorio',
      'Diseño de alto contraste y lectura clara con Tailwind CSS',
    ],
    results:
      'Prototipo funcional que valida una experiencia digital accesible para mejorar la atención en centros de salud comunitarios.',
    lesson:
      'Reforcé el diseño mobile-first enfocado en usuarios con conectividad limitada, priorizando pasos mínimos y retroalimentación clara.',
    demoUrl: null,
    githubUrl: null,
  },
  {
    id: 3,
    demoKey: 'remotion',
    featured: true,
    category: 'Producto Digital',
    title: 'Remotion Faceless Kit',
    shortDescription:
      'Paquetes Pro & Lite de plantillas de video programático publicados en Gumroad con Remotion, React y TypeScript.',
    icon: 'bi-film',
    technologies: ['Remotion', 'React', 'TypeScript', 'Gumroad'],
    problem:
      'Los creadores de contenido faceless invierten horas editando manualmente escenas, subtítulos y transiciones para cada video corto.',
    solution:
      'Creé dos ediciones (Pro & Lite) de plantillas de video programático con Remotion, React y TypeScript, listas para renderizar piezas consistentes desde datos estructurados.',
    features: [
      'Componentes reutilizables en React + TypeScript para escenas dinámicas',
      'Ediciones diferenciadas Lite y Pro adaptadas a cada flujo de trabajo',
      'Tipografía y ritmo pensados para formato vertical (Reels / Shorts / TikTok)',
      'Configuración parametrizada para personalizar textos, colores y tiempos',
      'Empaquetado y publicación comercial en Gumroad',
    ],
    results:
      'Producto digital publicado que permite producir videos con identidad visual consistente en una fracción del tiempo tradicional.',
    lesson:
      'Combiné ingeniería frontend con creación de producto digital, documentando el uso para que otros creadores puedan adoptarlo rápidamente.',
    demoUrl: null,
    githubUrl: null,
  },
  {
    id: 4,
    demoKey: 'andina',
    featured: true,
    category: 'Sistema Interno',
    title: 'Andina Trade — Registros',
    shortDescription:
      'Sistema de registro y seguimiento interno de operaciones, clientes y despachos con filtros y cambio rápido de estado.',
    icon: 'bi-journal-check',
    technologies: ['React', 'SQL Server', 'Node.js', 'Tailwind CSS'],
    problem:
      'El control interno de ingresos, despachos y seguimiento por área requería un registro centralizado que evitara duplicados y demoras en revisión.',
    solution:
      'Implementé un panel interno de registros con búsqueda instantánea, filtros por estado, actualización rápida de flujo y alta de nuevas operaciones.',
    features: [
      'KPIs rápidos de registros totales, pendientes y completados',
      'Búsqueda por código interno, cliente o área',
      'Cambio ágil de estado (Pendiente → En revisión → Completado)',
      'Formulario de alta inmediata de nuevos registros operativos',
      'Diseño tabular pensado para uso diario interno',
    ],
    results:
      'Mayor trazabilidad y visibilidad operativa para los equipos de logística y administración.',
    lesson:
      'Prioricé velocidad de captura y claridad visual en las tablas para reducir errores en la operación diaria.',
    demoUrl: null,
    githubUrl: null,
  },
  {
    id: 5,
    demoKey: 'inventory',
    featured: false,
    category: 'SaaS · Inventario',
    title: 'Gestión de Inventario',
    shortDescription:
      'Control de stock en tiempo real con búsqueda por SKU, alertas de stock bajo, ajuste rápido y alta de productos.',
    icon: 'bi-box-seam',
    technologies: ['React', 'Tailwind CSS', 'PostgreSQL', 'Supabase'],
    problem:
      'Pequeños comercios y áreas internas pierden control de existencias cuando registran entradas y salidas en hojas sueltas sin alertas oportunas.',
    solution:
      'Diseñé un módulo SaaS de inventario con métricas en vivo, ajuste rápido de stock (+/−), búsqueda instantánea y detección automática de productos por debajo del mínimo.',
    features: [
      'Indicadores en vivo de unidades totales, alertas y valor estimado',
      'Búsqueda por SKU o nombre y filtrado por categoría',
      'Ajuste inmediato de existencias con indicadores visuales de stock bajo',
      'Formulario integrado para registrar nuevos productos en segundos',
      'Arquitectura preparada para integrarse con PostgreSQL / Supabase',
    ],
    results:
      'Flujo operativo ágil y claro que reduce errores de conteo manual y agiliza la reposición de mercadería.',
    lesson:
      'Apliqué diseño orientado a operaciones: tablas legibles, acciones directas y retroalimentación inmediata en cada movimiento.',
    demoUrl: null,
    githubUrl: null,
  },
  {
    id: 6,
    demoKey: 'database',
    featured: false,
    category: 'Base de Datos · ER',
    title: 'Diagrama ER Interactivo',
    shortDescription:
      'Explorador visual de esquema PostgreSQL para inspeccionar tablas, claves PK/FK, relaciones y consultas SQL.',
    icon: 'bi-diagram-3',
    technologies: ['PostgreSQL', 'SQL Server', 'Modelado ER', 'React'],
    problem:
      'Documentar esquemas relacionales con imágenes estáticas dificulta entender rápidamente dependencias entre tablas y consultas frecuentes.',
    solution:
      'Construí un diagrama ER interactivo donde el usuario hace clic en cualquier tabla para resaltar sus relaciones, revisar tipos de datos y copiar el SQL correspondiente.',
    features: [
      'Lienzo visual interactivo con relaciones resaltadas dinámicamente',
      'Inspector de columnas con etiquetas PK, FK y UQ',
      'Consultas SQL (CREATE TABLE y JOIN) listas para copiar',
      'Adaptación automática a selector compacto en dispositivos móviles',
      'Basado en buenas prácticas de normalización relacional',
    ],
    results:
      'Herramienta práctica para presentar arquitectura de datos en demos técnicas y documentación de sistemas.',
    lesson:
      'Un esquema claro desde el inicio evita cuellos de botella y simplifica el mantenimiento del backend.',
    demoUrl: null,
    githubUrl: null,
  },
  {
    id: 7,
    demoKey: 'saas',
    featured: false,
    category: 'Landing SaaS',
    title: 'Landing SaaS Interactiva',
    shortDescription:
      'Demo de landing comercial con facturación Mensual/Anual (-20%), selección de planes y vista Escritorio/Móvil.',
    icon: 'bi-window-stack',
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'UX/UI'],
    problem:
      'Las páginas de producto SaaS necesitan comunicar valor y precios con claridad en escritorio y móvil sin saturar al visitante.',
    solution:
      'Diseñé una landing SaaS interactiva enfocada en conversión con toggle de facturación y selector de vista previa responsiva.',
    features: [
      'Toggle de facturación Mensual / Anual con recálculo inmediato',
      'Selección interactiva de plan y jerarquía visual clara',
      'Selector Escritorio / Móvil dentro de la demo',
      'Compatible con modo claro y oscuro',
    ],
    results:
      'Base lista para validar propuestas comerciales y lanzamientos de productos digitales.',
    lesson:
      'Una estructura limpia y pocos llamados a la acción claros aumentan la conversión.',
    demoUrl: null,
    githubUrl: null,
  },
  {
    id: 8,
    demoKey: 'uikit',
    featured: false,
    category: 'Componentes UI',
    title: 'Biblioteca de Componentes UI',
    shortDescription:
      'Playground interactivo con tabs de módulos, switch accesible, badges de estado, snippet copiable y acordeón FAQ.',
    icon: 'bi-grid-1x2',
    technologies: ['React', 'Tailwind CSS', 'Accesibilidad', 'UI'],
    problem:
      'Mantener consistencia visual entre distintos proyectos web requiere componentes reutilizables y probados.',
    solution:
      'Reuní un set de componentes interactivos con estados accesibles, modo claro/oscuro y código listo para reutilizar.',
    features: [
      'Tabs de módulos con transición clara de estado',
      'Switch accesible (role="switch") y badges de estado',
      'Bloque de snippet copiable al portapapeles',
      'Acordeón FAQ ligero y responsivo',
    ],
    results:
      'Acelera el prototipado y garantiza coherencia visual en cada entrega.',
    lesson:
      'Separar los componentes UI de la lógica de negocio facilita su mantenimiento y reutilización.',
    demoUrl: null,
    githubUrl: null,
  },
]
