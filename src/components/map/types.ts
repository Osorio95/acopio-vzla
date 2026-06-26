export type MapPointStatus = "Active" | "Review" | "Draft";

export type MapPointResource = "Alimentos" | "Medicinas" | "Agua" | "Ropa" | "Refugio" | "Otros";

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
};
