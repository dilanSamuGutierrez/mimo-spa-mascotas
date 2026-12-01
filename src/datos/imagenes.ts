// Rutas centralizadas. Para reemplazar una foto, sobrescribe el archivo en public/imagenes/ con el mismo nombre.
// Los prompts de cada imagen están en IMAGENES.md.

export const imagenes = {
  hero: { src: "/imagenes/hero-mascotas.png", alt: "Perro mestizo color caramelo con pañoleta mandarina junto a un gato atigrado gris, recién bañados" },
  equipo: [
    { src: "/imagenes/equipo-1.jpg", alt: "Peluquera abrazando a un Shih Tzu recién peinado", rol: "Peluquería canina" },
    { src: "/imagenes/equipo-2.jpg", alt: "Peluquero secando con toalla a un perro criollo negro", rol: "Baño y secado" },
    { src: "/imagenes/equipo-3.jpg", alt: "Mujer sosteniendo un gato blanco de pelo largo recién cepillado", rol: "Spa felino" },
    { src: "/imagenes/equipo-4.jpg", alt: "Peluquero agachado junto a un Beagle que le da la pata", rol: "Uñas y almohadillas" },
    { src: "/imagenes/equipo-5.jpg", alt: "Groomer riendo con un French Poodle albaricoque apoyado en su hombro", rol: "Corte y estilo" },
  ],
  servicios: {
    bano: { src: "/imagenes/servicio-bano.png", alt: "Shih Tzu recién bañado envuelto en una toalla menta" },
    corte: { src: "/imagenes/servicio-corte.png", alt: "French Poodle albaricoque con corte recién hecho y moño mandarina" },
    unas: { src: "/imagenes/servicio-unas.png", alt: "Beagle sentado levantando la pata para mostrar la almohadilla" },
    gatos: { src: "/imagenes/servicio-gatos.png", alt: "Gato persa crema recién cepillado sobre un cojín miel" },
  },
  historia: { src: "/imagenes/historia.jpg", alt: "Peluquera secando a un Schnauzer miniatura en el spa, junto a una ventana" },
  cta: { src: "/imagenes/cta.jpg", alt: "Perro y gato dormitando juntos sobre una manta menta" },
};
