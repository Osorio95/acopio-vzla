export type MapPointStatus = "Active" | "Review" | "Draft";

export type MapPointCategory = "Food" | "Medical" | "Shelter" | "Water" | "Other";

export type MapPoint = {
  id: string;
  label: string;
  description: string;
  status: MapPointStatus;
  category: MapPointCategory;
  lat: number;
  lng: number;
  address?: string;
  contact?: string;
  updatedAt?: string;
  reporter?: string;
};
