# Hogar Seguro · Landing Page

Sitio estático de Hogar Seguro, una plataforma de monitoreo preventivo para el hogar. Incluye la landing principal y las páginas independientes de Privacidad, Preguntas frecuentes, Términos y condiciones y Registro.

## Estructura

```
.
├── index.html
├── politica-de-privacidad.html
├── preguntas-frecuentes.html
├── terminos-y-condiciones.html
├── registro.html
└── assets/
    ├── css/
    │   ├── styles.css   # Estilos generales, componentes y páginas internas
    │   └── footer.css   # Estilos exclusivos del pie de página
    ├── js/
    │   ├── main.js      # Navegación móvil y buscador de la landing
    │   ├── faq.js       # Búsqueda, filtros y resaltado de Preguntas frecuentes
    │   └── registro.js  # Confirmación del formulario de registro
    ├── images/          # Favicon e imágenes del sitio
    └── videos/
```

## Ejecutar en local

```bash
python3 -m http.server 8000
```

Abre `http://localhost:8000` en el navegador.

## Sprint 2

- Página de Privacidad con índice de secciones, datos recopilados, finalidades, proveedores, derechos y contacto.
- Página de Preguntas frecuentes con buscador, filtros por categoría, conteo de resultados, resaltado del término y enlaces de contacto.
- Accesos a Privacidad y Preguntas frecuentes desde el menú y el pie de página.
- Botones unificados como "Probar gratis" y enlaces del pie de página con contraste AA.

## Despliegue

El sitio se publica con GitHub Pages desde la rama `main`.
