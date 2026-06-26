import type { MapPoint } from "./types";

export const SAMPLE_POINTS: MapPoint[] = [
  {
    id: "acopio-las-mercedes",
    label: "Centro de Acopio Las Mercedes",
    description: "Recibiendo alimentos no perecederos, agua potable embotellada y cobijas. Coordinado por voluntarios locales de la comunidad de Baruta.",
    status: "Active",
    resources: ["Alimentos no perecederos", "Agua", "Ropa de cama y abrigo", "Pañales"],
    lat: 10.4812,
    lng: -66.8604,
    address: "Av. Principal de Las Mercedes, diagonal al Tolón Fashion Mall, Caracas",
    contact: "+58 412-555-1234 (María Alejandra)",
    updatedAt: "Hace 10 minutos",
    reporter: "María A."
  },
  {
    id: "cruz-roja-caracas",
    label: "Sede Cruz Roja Venezolana",
    description: "Punto central de atención de emergencias y recolección de insumos médicos de primera necesidad, gasas, alcohol y medicamentos.",
    status: "Active",
    resources: ["Medicamentos", "Insumos médicos", "Equipo de protección personal"],
    lat: 10.5054,
    lng: -66.9021,
    address: "Av. Andrés Bello, Edif. Cruz Roja, San Bernardino, Caracas",
    contact: "+58 212-564-7474",
    updatedAt: "Hace 1 hora",
    reporter: "Oficial Cruz Roja"
  },
  {
    id: "acopio-chacao",
    label: "Plaza Altamira - Punto de Distribución",
    description: "Punto de coordinación y refugio temporal de contingencia. Se requiere apoyo con colchonetas, linternas y baterías.",
    status: "Active",
    resources: ["Carpas y camas", "Alimentos no perecederos", "Equipos de energía", "Herramientas manuales"],
    lat: 10.4961,
    lng: -66.8488,
    address: "Plaza Francia de Altamira, Chacao, Caracas",
    contact: "+58 414-222-9876 (Carlos Gómez)",
    updatedAt: "Hace 30 minutos",
    reporter: "Carlos G."
  },
  {
    id: "san-bernardino-agua",
    label: "Centro de Acopio Parroquia San Bernardino",
    description: "Punto de recolección y potabilización de agua. Se aceptan pastillas potabilizadoras y botellones de agua vacíos.",
    status: "Review",
    resources: ["Agua"],
    lat: 10.5145,
    lng: -66.8998,
    address: "Calle Los Próceres, Iglesia de San Bernardino, Caracas",
    contact: "+58 424-888-4321 (Padre Luis)",
    updatedAt: "Hace 4 horas",
    reporter: "Comunidad"
  },
  {
    id: "acopio-valencia-norte",
    label: "Centro de Acopio Valencia El Viñedo",
    description: "Sede de recolección en Carabobo. Preparando logística para distribución en zonas afectadas del sur de Valencia.",
    status: "Draft",
    resources: ["Alimentos no perecederos", "Medicamentos", "Artículos de higiene personal"],
    lat: 10.2185,
    lng: -68.0055,
    address: "C.C. El Viñedo, Planta Baja, Valencia, Edo. Carabobo",
    contact: "+58 416-333-5566 (Juan Pérez)",
    updatedAt: "Hace 1 día",
    reporter: "Juan P."
  },
  {
    id: "maracaibo-este-agua",
    label: "Punto de Agua Maracaibo El Milagro",
    description: "Distribución de agua potable comunitaria. Equipado con planta potabilizadora y llenado rápido.",
    status: "Active",
    resources: ["Agua"],
    lat: 10.6654,
    lng: -71.6022,
    address: "Av. El Milagro, al lado del Parque Vereda del Lago, Maracaibo, Edo. Zulia",
    contact: "+58 261-777-1122",
    updatedAt: "Hace 2 horas",
    reporter: "Alcaldía"
  },
  {
    id: "barquisimeto-medical",
    label: "Acopio Barquisimeto - Colegio de Médicos",
    description: "Recepción de medicamentos pediátricos y fórmulas infantiles para distribución comunitaria en Lara.",
    status: "Active",
    resources: ["Medicamentos", "Alimentos no perecederos", "Pañales", "Insumos médicos"],
    lat: 10.0678,
    lng: -69.3412,
    address: "Av. Vargas con Carrera 19, Barquisimeto, Edo. Lara",
    contact: "+58 412-999-4455 (Dra. Elena)",
    updatedAt: "Hace 5 horas",
    reporter: "Dra. Elena R."
  }
];
