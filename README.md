# Portafolio — Charles Yourdan Conde Ugarteche

Portafolio web personal desarrollado con **React 19**, **Vite 8** y **Tailwind CSS 4**, desplegado en **Vercel**. Incluye perfil profesional, stack tecnológico categorizado, certificaciones verificables y **8 demos interactivas en ventana** (sin exponer repositorios privados).

- **Sitio en producción:** [https://cycportfolio.vercel.app/](https://cycportfolio.vercel.app/)
- **GitHub:** [@Charles2810](https://github.com/Charles2810)
- **LinkedIn:** [Charles Yourdan Conde Ugarteche](https://www.linkedin.com/in/charles-yourdan-conde-ugarteche-7068a2173)
- **Correo:** condecharles28@gmail.com
- **WhatsApp:** [+591 78002997](https://wa.me/59178002997)

## Demos interactivas incluidas

- **Urban Proyectos** — Sitio web corporativo + simulador de enrutamiento de leads ([urbanproyectos.pe](https://urbanproyectos.pe)).
- **FichaCamba (MVP)** — Flujo PWA de 3 pasos para agendamiento de turnos.
- **Remotion Faceless Kit (Pro & Lite)** — Preview vertical 9:16 con edición de hook y secuencia animada.
- **Andina Trade — Registros** — Sistema de registro y seguimiento interno de operaciones.
- **Gestión de Inventario** — Panel SaaS con métricas en vivo, búsqueda, alertas de stock bajo y alta de productos.
- **Diagrama ER Interactivo** — Esquema PostgreSQL con relaciones PK/FK resaltables y SQL copiable.
- **Landing SaaS Interactiva** — Toggle Mensual/Anual, selección de planes y vista Escritorio/Móvil.
- **Biblioteca de Componentes UI** — Tabs, switch accesible, badges, snippet copiable y acordeón FAQ.

## Stack y arquitectura

- **React 19.3** + **Vite 8.4** + **Tailwind CSS 4.3** (`@tailwindcss/vite`)
- Modal nativo `<dialog>` con `closedby="any"` + navegación Anterior/Siguiente
- Code splitting por demo con `React.lazy` y `Suspense`
- Headers de seguridad HTTP configurados en `vercel.json`
- SEO básico (`Open Graph`, `canonical`, `robots.txt`, `sitemap.xml`)

## Desarrollo local

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Despliegue en Vercel

El proyecto está configurado con `base: '/'` en `vite.config.js` y `vercel.json` para headers HTTP. Cada `git push` a la rama `main` despliega automáticamente en Vercel.
