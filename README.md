# Jhon Segura · Ciencia de datos en fintech

Portafolio en React + Vite, en español e inglés. El parámetro ?lang=en permite compartir directamente la versión inglesa. Los únicos canales de contacto son correo y LinkedIn.

## Uso
Ejecuta npm ci y npm run dev. Para compilar usa npm run build y para revisar la versión compilada npm run preview. La ruta base de GitHub Pages es /jhon-ai-data-portfolio-elite/. Con el remoto origin correcto, npm run deploy compila y publica dist en gh-pages. El repositorio debe servir GitHub Pages desde esa rama y la carpeta raíz.

## Mantenimiento
- src/data/profile.js contiene los casos ilustrativos, el correo y enlaces públicos. Cada par de textos guarda primero español y luego inglés.
- src/components/Lab.jsx calcula WAPE con datos sintéticos y simula alertas por minuto. Los datos de trabajo no alimentan la simulación.
- src/App.jsx incluye experiencia, educación y contacto. Para cambiar de dominio revisa también vite.config.js e index.html.
- Antes de publicar, revisa cargos, permiso de divulgación de las cifras y enlace personal de LinkedIn. No incluyas documentos personales en public.
