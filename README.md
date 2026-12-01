# mimo. · Spa para perros y gatos (demo DILNIC Studio)

Landing conceptual para el portafolio y TikTok de DILNIC. Next.js 16 (App Router) + Tailwind CSS 4 + GSAP.

## Ejecutar

```bash
npm install
npm run dev      # http://localhost:3000
# producción
npm run build && npm start
```

## Dónde cambiar las cosas

- **Imágenes:** `public/imagenes/` (los prompts están en `IMAGENES.md`). Sobrescribe cada placeholder con el mismo nombre de archivo. Las rutas y los textos alternativos están en `src/datos/imagenes.ts`.
- **Datos del negocio** (de ejemplo): `src/datos/negocio.ts`. Ahí están el WhatsApp, la dirección, el horario, los servicios, los pasos, los planes y precios y las preguntas.
- **Colores y fuentes:** los tokens están en `src/app/globals.css`. Las fuentes (Baloo 2 y Figtree) son locales, en `src/fuentes/`.
- **Secciones:** `src/components/secciones/`. Las piezas base están en `src/components/base/` (Movimiento, Doodles y Piezas).

## Referencias

- Pet Grooming (Webflow): composición del hero, tipografía redonda y franja de fotos que se mueve con el scroll.
- Pawcare (Webflow): sistema de color y cuadrícula de servicios de 2×2 con la mascota sobre cintas onduladas.
