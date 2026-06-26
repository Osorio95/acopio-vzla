export type MapPointStatus = "Active" | "Review" | "Draft";

export type MapPointResource =
  | "Medicamentos"
  | "Insumos médicos"
  | "Herramientas manuales"
  | "Equipo de protección personal"
  | "Ropa de cama y abrigo"
  | "Carpas y camas"
  | "Artículos de higiene personal"
  | "Agua"
  | "Alimentos no perecederos"
  | "Pañales"
  | "Equipos de energía";

export type MapPoint = {
  id: string;
  label: string;
  description: string;
  status: MapPointStatus;
  resources: MapPointResource[];
  lat: number;
  lng: number;
  address?: string;
  contact?: string;
  updatedAt?: string;
  reporter?: string;
  destinations?: string[];
};
