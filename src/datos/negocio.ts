// Negocio conceptual: dirección, teléfono, horarios y precios son DATOS DE EJEMPLO.

export const negocio = {
  nombre: "mimo.",
  lema: "Spa para perros y gatos",
  barrio: "Cedritos, Bogotá",
  direccion: "Cra. 15 # 145-20, Cedritos (ejemplo)",
  whatsapp: "573001234567", // ejemplo
  telefonoVisible: "300 123 4567",
  correo: "hola@mimospa.co", // ejemplo
  horario: [
    { dias: "Lunes a viernes", horas: "8:00 a. m. – 6:00 p. m." },
    { dias: "Sábados", horas: "8:00 a. m. – 2:00 p. m." },
    { dias: "Domingos y festivos", horas: "Cerrado" },
  ],
};

export const enlaceWhatsApp = (mensaje = "Hola mimo., quiero reservar una cita para mi mascota.") =>
  `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export const enlaceMapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Cedritos, Bogotá")}`;

export const enlaces = [
  { texto: "Servicios", href: "#servicios" },
  { texto: "Equipo", href: "#equipo" },
  { texto: "Precios", href: "#precios" },
  { texto: "Preguntas", href: "#preguntas" },
];

export type Servicio = {
  clave: "bano" | "corte" | "unas" | "gatos";
  titulo: string;
  texto: string;
  desde: string;
  duracion: string;
  cinta: string;
};

export const servicios: Servicio[] = [
  {
    clave: "bano",
    titulo: "Baño y secado",
    texto: "Champú según su piel, enjuague a temperatura tibia y secado suave sin ruido fuerte. Sale limpio, sin nudos y oliendo a poco.",
    desde: "$45.000",
    duracion: "60 min",
    cinta: "var(--color-menta)",
  },
  {
    clave: "corte",
    titulo: "Corte y estilo",
    texto: "Corte de raza o a tu gusto, con tijera y máquina. Te mostramos el largo antes de empezar para que no haya sorpresas.",
    desde: "$65.000",
    duracion: "90 min",
    cinta: "var(--color-miel)",
  },
  {
    clave: "unas",
    titulo: "Uñas y almohadillas",
    texto: "Corte y limado de uñas, limpieza entre almohadillas e hidratación. Lo puedes sumar a cualquier servicio o venir solo por esto.",
    desde: "$20.000",
    duracion: "20 min",
    cinta: "#ffb8a6",
  },
  {
    clave: "gatos",
    titulo: "Spa felino",
    texto: "Horario exclusivo para gatos, sin perros en la sala. Baño o cepillado en seco, deslanado y corte de uñas con calma.",
    desde: "$65.000",
    duracion: "75 min",
    cinta: "var(--color-cielo)",
  },
];

export const pasos = [
  { titulo: "Reservas por WhatsApp", texto: "Nos cuentas raza, peso y qué necesita. Te damos día, hora y precio cerrado." },
  { titulo: "Llegada y revisión", texto: "Revisamos piel, oídos, nudos y uñas contigo antes de empezar." },
  { titulo: "Baño, secado y estilo", texto: "Una mascota a la vez, sin jaulas y a su ritmo. Si se estresa, pausamos." },
  { titulo: "Entrega con foto", texto: "Te avisamos con una foto al terminar y te damos tips para casa." },
];

export type Plan = { nombre: string; para: string; precio: string; color: string; incluye: string[]; destacado?: boolean };

export const planes: Record<"perro" | "gato", Plan[]> = {
  perro: [
    { nombre: "Pequeño", para: "Hasta 10 kg", precio: "$55.000", color: "var(--color-cielo)", incluye: ["Baño y secado", "Cepillado", "Uñas", "Limpieza de oídos"] },
    { nombre: "Mediano", para: "De 10 a 25 kg", precio: "$75.000", color: "var(--color-miel)", incluye: ["Baño y secado", "Corte o rebaje", "Uñas y almohadillas", "Limpieza de oídos"], destacado: true },
    { nombre: "Grande", para: "Más de 25 kg", precio: "$95.000", color: "var(--color-acento)", incluye: ["Baño y secado", "Deslanado", "Uñas y almohadillas", "Limpieza de oídos"] },
  ],
  gato: [
    { nombre: "Pelo corto", para: "Común europeo, siamés…", precio: "$65.000", color: "var(--color-cielo)", incluye: ["Baño o cepillado en seco", "Uñas", "Limpieza de oídos", "Horario solo gatos"] },
    { nombre: "Pelo largo", para: "Persa, angora, Maine coon…", precio: "$85.000", color: "var(--color-miel)", incluye: ["Baño y secado suave", "Desenredado", "Uñas", "Horario solo gatos"], destacado: true },
    { nombre: "Deslanado", para: "Temporada de muda", precio: "$110.000", color: "var(--color-acento)", incluye: ["Baño y secado", "Deslanado completo", "Corte higiénico", "Uñas y oídos"] },
  ],
};

export const preguntas = [
  { p: "¿Necesito reservar o puedo llegar sin cita?", r: "Trabajamos solo con cita para atender una mascota a la vez. Escríbenos por WhatsApp y te damos el primer turno disponible." },
  { p: "¿Qué pasa si mi perro o gato se estresa?", r: "Pausamos, le damos tiempo y, si no está cómodo, te llamamos para que decidas si seguimos otro día. Nunca usamos sedantes." },
  { p: "¿Qué productos usan?", r: "Champús hipoalergénicos de pH adaptado para perros y gatos, sin perfumes fuertes. Si tu mascota tiene una indicación veterinaria, trae su producto y lo usamos." },
  { p: "¿Puedo quedarme mientras lo atienden?", r: "Sí, tenemos una sala de espera con vista al área de trabajo. También puedes dejarlo y te avisamos con una foto cuando esté listo." },
  { p: "¿Atienden cachorros y gatos mayores?", r: "Sí. Para cachorros pedimos que tengan el esquema de vacunas al día; con los mayores vamos más despacio y con pausas." },
];
