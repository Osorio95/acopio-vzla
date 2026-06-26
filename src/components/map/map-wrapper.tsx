"use client";

import { useState, useEffect, useMemo } from "react";
import dynamic from "next/dynamic";
import {
  Search,
  Plus,
  Compass,
  X,
  MapPin,
  Menu,
  RotateCcw,
  HeartPulse,
  Soup,
  Home,
  Droplet,
  ChevronRight,
  Filter,
} from "lucide-react";
import { SAMPLE_POINTS } from "./sample-data";
import type { MapPoint, MapPointResource, MapPointStatus } from "./types";
import SidebarDrawer from "./sidebar-drawer";

// Dynamically import Leaflet map with no server-side rendering
const LeafletMap = dynamic(() => import("./leaflet-map"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#f7f4ee] text-slate-500">
      <Compass className="h-10 w-10 animate-spin text-[#7a4f32]" />
      <span className="mt-3 text-sm font-medium tracking-wide text-slate-600">
        Iniciando Mapa de Acopio...
      </span>
    </div>
  ),
});

const RESOURCES_FILTERS: {
  label: string;
  value: MapPointResource | "All";
}[] = [
  { label: "Todos", value: "All" },
  { label: "Alimentos", value: "Alimentos no perecederos" },
  { label: "Medicamentos", value: "Medicamentos" },
  { label: "Insumos Médicos", value: "Insumos médicos" },
  { label: "Agua", value: "Agua" },
  { label: "Ropa y Abrigo", value: "Ropa de cama y abrigo" },
  { label: "Carpas y Camas", value: "Carpas y camas" },
  { label: "Higiene Personal", value: "Artículos de higiene personal" },
  { label: "Pañales", value: "Pañales" },
  { label: "Energía / Luz", value: "Equipos de energía" },
  { label: "Herramientas", value: "Herramientas manuales" },
  { label: "Protección EPP", value: "Equipo de protección personal" },
];

export default function MapWrapper() {
  // State: Points (with persistence in localStorage)
  const [points, setPoints] = useState<MapPoint[]>([]);

  // Filters State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedResource, setSelectedResource] = useState<
    MapPointResource | "All"
  >("All");
  const [selectedStatus, setSelectedStatus] = useState<MapPointStatus | "All">(
    "All",
  );

  // Interaction State
  const [selectedPointId, setSelectedPointId] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [addingPin, setAddingPin] = useState(false);

  // New Pin Creation state
  const [isCreating, setIsCreating] = useState(false);
  const [creationCoords, setCreationCoords] = useState<{
    lat: number;
    lng: number;
  } | null>(null);

  // Map state
  const [currentZoom, setCurrentZoom] = useState(6); // Default wide view of Venezuela
  const [mapCenter, setMapCenter] = useState<[number, number]>([8.0, -66.0]); // Centered in Venezuela

  // Load points from localStorage or default sample points
  useEffect(() => {
    const saved = localStorage.getItem("acopio_points");
    if (saved) {
      try {
        setPoints(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved points, loading defaults.", e);
        setPoints(SAMPLE_POINTS);
      }
    } else {
      setPoints(SAMPLE_POINTS);
    }
  }, []);

  // Save points helper
  const savePoints = (newPoints: MapPoint[]) => {
    setPoints(newPoints);
    localStorage.setItem("acopio_points", JSON.stringify(newPoints));
  };

  // Reset/Restore default points
  const handleRestoreDefaults = () => {
    if (
      window.confirm(
        "¿Seguro que deseas restablecer los puntos originales del mapa? Esto borrará tus pines guardados.",
      )
    ) {
      savePoints(SAMPLE_POINTS);
      setSelectedPointId(null);
      setIsDrawerOpen(false);
    }
  };

  // Find the selected point
  const selectedPoint = useMemo(() => {
    return points.find((p) => p.id === selectedPointId) || null;
  }, [points, selectedPointId]);

  // Filtered Points
  const filteredPoints = useMemo(() => {
    return points.filter((p) => {
      const matchesSearch =
        p.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.address &&
          p.address.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesResource =
        selectedResource === "All" || p.resources.includes(selectedResource);
      const matchesStatus =
        selectedStatus === "All" || p.status === selectedStatus;

      return matchesSearch && matchesResource && matchesStatus;
    });
  }, [points, searchQuery, selectedResource, selectedStatus]);

  // Click on a point on the map
  const handlePointSelect = (point: MapPoint) => {
    // If adding a pin, click on points should do nothing
    if (addingPin) return;

    setSelectedPointId(point.id);
    setIsCreating(false);
    setCreationCoords(null);
    setIsDrawerOpen(true);

    // Pan map to center on selected point
    setMapCenter([point.lat, point.lng]);
    // Optionally zoom in a bit if we're far out
    if (currentZoom < 14) {
      setCurrentZoom(14);
    }
  };

  // Toggle "Add Pin" mode
  const handleToggleAddPin = () => {
    setAddingPin(!addingPin);
    setIsCreating(false);
    setCreationCoords(null);

    if (!addingPin) {
      // Prompt user with a minimal notification/toast
      setIsDrawerOpen(false);
    }
  };

  // Map click triggers pin creation
  const handleMapClickForPin = (lat: number, lng: number) => {
    if (!addingPin) return;

    setCreationCoords({ lat, lng });
    setIsCreating(true);
    setAddingPin(false); // Turn off placement crosshair
    setIsDrawerOpen(true); // Open Sidebar in creation mode
  };

  // Submit new pin
  const handleCreateSubmit = (pointData: Omit<MapPoint, "id">) => {
    const newPoint: MapPoint = {
      ...pointData,
      id: `custom-pin-${Date.now()}`,
    };

    const updated = [newPoint, ...points];
    savePoints(updated);

    // Select the newly created point and open its details
    setSelectedPointId(newPoint.id);
    setIsCreating(false);
    setCreationCoords(null);
    setIsDrawerOpen(true);
  };

  // Cancel pin creation
  const handleCancelCreate = () => {
    setIsCreating(false);
    setCreationCoords(null);
    setIsDrawerOpen(false);
  };

  // User trigger Center on Me
  const handleCenterOnUser = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setMapCenter([latitude, longitude]);
          setCurrentZoom(13);
        },
        (error) => {
          alert(
            "No pudimos obtener tu ubicación. Verifica los permisos de tu navegador.",
          );
        },
      );
    } else {
      alert("La geolocalización no es compatible con tu navegador.");
    }
  };

  // Zoom controls
  const handleZoomIn = () => {
    if (currentZoom < 19) setCurrentZoom((prev) => prev + 1);
  };

  const handleZoomOut = () => {
    if (currentZoom > 3) setCurrentZoom((prev) => prev - 1);
  };

  /* SidebarDrawer is imported statically at the top */

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-slate-100 flex font-sans antialiased text-slate-800">
      {/* 1. Fullscreen Map Layer */}
      <div className="absolute inset-0 h-full w-full z-0">
        <LeafletMap
          points={filteredPoints}
          selectedPointId={selectedPointId}
          onPointSelect={handlePointSelect}
          addingPin={addingPin}
          onMapClickForPin={handleMapClickForPin}
          currentZoom={currentZoom}
          onZoomChange={setCurrentZoom}
          mapCenter={mapCenter}
          onCenterChange={setMapCenter}
        />
      </div>

      {/* 2. Floating Top Overlay HUD (Search & Category Quick Filters) */}
      <div className="absolute top-0 left-0 right-0 z-50 p-4 max-w-xl mx-auto md:left-auto md:right-4 md:mx-0 pointer-events-none">
        <div className="flex flex-col gap-2.5 pointer-events-auto">
          {/* Main Search Input Card */}
          <div className="relative flex items-center bg-white/90 backdrop-blur-md rounded-2xl shadow-xl shadow-slate-900/10 border border-slate-200/50 p-1">
            <div className="flex h-10 w-10 items-center justify-center text-slate-400 pl-1">
              <Search className="h-5 w-5" />
            </div>
            <input
              type="text"
              placeholder="Buscar centros de acopio o insumos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent px-2 text-sm font-medium text-slate-800 focus:outline-none placeholder:text-slate-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition"
              >
                <X className="h-4 w-4" />
              </button>
            )}

            {/* Quick action buttons on search bar */}
            <div className="flex items-center gap-1 pr-1 border-l border-slate-200/60 pl-1.5 ml-1">
              <button
                type="button"
                onClick={handleRestoreDefaults}
                title="Restablecer puntos por defecto"
                className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Horizontal Quick Filter Pills */}
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 md:mx-0 md:px-0">
            {RESOURCES_FILTERS.map((filter) => {
              const active = selectedResource === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setSelectedResource(filter.value)}
                  className={`flex flex-shrink-0 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold shadow-md transition-all
                    ${
                      active
                        ? "bg-slate-900 text-white ring-2 ring-slate-900/20 scale-102"
                        : "bg-white/85 hover:bg-white text-slate-600 border border-slate-100 backdrop-blur-sm"
                    }
                  `}
                >
                  <span>{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Floating Bottom-Right Overlay Controls HUD (Zoom, Geolocation, Add Pin) */}
      <div className="absolute bottom-6 right-4 z-[400] flex flex-col gap-3 pointer-events-auto items-end">
        {/* Helper Badge if filtering yields no results */}
        {filteredPoints.length === 0 && points.length > 0 && (
          <div className="mr-2 mb-1 max-w-[220px] rounded-xl bg-slate-900/90 backdrop-blur px-3.5 py-2 text-xs text-white shadow-lg flex flex-col gap-1">
            <span className="font-bold text-amber-400">Sin resultados</span>
            <span>Intenta limpiar tus términos de búsqueda o filtros.</span>
          </div>
        )}

        {/* Minimal zoom and location controls group */}
        <div className="flex flex-col rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/50 shadow-xl shadow-slate-950/5 overflow-hidden w-12 items-center">
          {/* Zoom In */}
          <button
            type="button"
            onClick={handleZoomIn}
            className="flex h-12 w-12 items-center justify-center border-b border-slate-100 hover:bg-slate-50 text-slate-700 font-bold text-lg transition"
            title="Acercar mapa"
          >
            +
          </button>

          {/* Zoom Out */}
          <button
            type="button"
            onClick={handleZoomOut}
            className="flex h-12 w-12 items-center justify-center border-b border-slate-100 hover:bg-slate-50 text-slate-700 font-bold text-lg transition"
            title="Alejar mapa"
          >
            −
          </button>

          {/* Locate Me */}
          <button
            type="button"
            onClick={handleCenterOnUser}
            className="flex h-12 w-12 items-center justify-center hover:bg-slate-50 text-slate-600 hover:text-slate-950 transition"
            title="Mi ubicación actual"
          >
            <Compass className="h-5 w-5" />
          </button>
        </div>
        {/* Floating action: REGISTER PIN TRIGGER */}
        <button
          type="button"
          onClick={handleToggleAddPin}
          className={`flex items-center gap-2 rounded-2xl px-5 py-4 shadow-xl font-bold text-sm transition-all duration-300
            ${
              addingPin
                ? "bg-rose-500 hover:bg-rose-600 text-white animate-pulse ring-4 ring-rose-100"
                : "bg-slate-950 hover:bg-slate-800 text-white hover:scale-102 shadow-slate-950/20"
            }
          `}
        >
          {addingPin ? (
            <>
              <X className="h-5 w-5" />
              <span>Cancelar Registro</span>
            </>
          ) : (
            <>
              <Plus className="h-5 w-5" />
              <span>Registrar Punto</span>
            </>
          )}
        </button>
      </div>

      {/* 4. Slide-up bottom drawer (mobile) or slide-out sidebar (desktop) */}
      <SidebarDrawer
        selectedPoint={selectedPoint}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        isCreating={isCreating}
        creationCoords={creationCoords}
        onCreateSubmit={handleCreateSubmit}
        onCancelCreate={handleCancelCreate}
      />

      {/* 5. HUD Map Status Indicator (Bottom-Left) */}
      <div className="absolute bottom-5 left-4 z-40 hidden md:block pointer-events-none">
        <div className="rounded-xl border border-slate-200/40 bg-white/80 backdrop-blur px-3 py-2 text-[10px] font-bold tracking-wide text-slate-500 shadow-lg flex gap-1.5 items-center pointer-events-auto">
          <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          <span>VENEZUELA • {filteredPoints.length} Puntos de Acopio</span>
        </div>
      </div>
    </div>
  );
}
