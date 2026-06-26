export type MapPointStatus = "Active" | "Review" | "Draft";

export type MapPoint = {
  id: string;
  label: string;
  description: string;
  status: MapPointStatus;
  position: {
    x: number;
    y: number;
  };
};
