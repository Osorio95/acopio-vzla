"use client";

import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import type { MapPoint, MapPointResource, MapPointStatus } from "./types";

// Import leaflet styles
import "leaflet/dist/leaflet.css";

type LeafletMapProps = {
  points: MapPoint[];
  selectedPointId: string | null;
  onPointSelect: (point: MapPoint) => void;
  addingPin: boolean;
  onMapClickForPin?: (lat: number, lng: number) => void;
  currentZoom: number;
  onZoomChange: (zoom: number) => void;
  mapCenter: [number, number];
  onCenterChange: (center: [number, number]) => void;
};

const RESOURCE_COLORS: Record<string, { bg: string; text: string }> = {
  "Medicamentos": { bg: "bg-rose-100", text: "text-rose-800" },
  "Insumos médicos": { bg: "bg-red-100", text: "text-red-800" },
  "Herramientas manuales": { bg: "bg-amber-100", text: "text-amber-800" },
  "Equipo de protección personal": { bg: "bg-yellow-100", text: "text-yellow-800" },
  "Ropa de cama y abrigo": { bg: "bg-indigo-100", text: "text-indigo-800" },
  "Carpas y camas": { bg: "bg-purple-100", text: "text-purple-800" },
  "Artículos de higiene personal": { bg: "bg-teal-100", text: "text-teal-800" },
  "Agua": { bg: "bg-sky-100", text: "text-sky-800" },
  "Alimentos no perecederos": { bg: "bg-orange-100", text: "text-orange-800" },
  "Pañales": { bg: "bg-pink-100", text: "text-pink-800" },
  "Equipos de energía": { bg: "bg-emerald-100", text: "text-emerald-800" },
};

const STATUS_COLORS: Record<MapPointStatus, string> = {
  Active: "bg-green-500",
  Review: "bg-amber-500",
  Draft: "bg-gray-400",
};

export default function LeafletMap({
  points,
  selectedPointId,
  onPointSelect,
  addingPin,
  onMapClickForPin,
  currentZoom,
  onZoomChange,
  mapCenter,
  onCenterChange,
}: LeafletMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const userMarkerRef = useRef<L.Marker | null>(null);

  // Initialize Map
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    // Create Leaflet Map centered on coordinates
    const map = L.map(containerRef.current, {
      center: mapCenter,
      zoom: currentZoom,
      zoomControl: false, // We render our own UI overlay zoom controls
      attributionControl: false, // We will show minimal clean attribution
    });

    // Add Tile Layer (OpenStreetMap with clean CartoDB Voyager tiles for modern visual style)
    L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
      maxZoom: 19,
    }).addTo(map);

    // Create markers layer
    const markersLayer = L.layerGroup().addTo(map);
    markersLayerRef.current = markersLayer;
    mapRef.current = map;

    // Set map cursor if adding pin
    if (addingPin) {
      containerRef.current.style.cursor = "crosshair";
    }

    // Listen to zoom changes
    map.on("zoomend", () => {
      onZoomChange(map.getZoom());
    });

    // Listen to pan changes
    map.on("moveend", () => {
      const center = map.getCenter();
      onCenterChange([center.lat, center.lng]);
    });

    // Listen to map click (for adding pin)
    map.on("click", (e) => {
      // Direct click check
      if (onMapClickForPin) {
        onMapClickForPin(e.latlng.lat, e.latlng.lng);
      }
    });

    // Request and show User Location if available
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const userLatLng: L.LatLngExpression = [latitude, longitude];

          // Center map on user location immediately
          map.setView(userLatLng, 13);
          onZoomChange(13);
          onCenterChange([latitude, longitude]);

          // Create custom user location pulse marker
          const userIcon = L.divIcon({
            html: `
              <div class="relative flex h-5 w-5 items-center justify-center">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-3.5 w-3.5 bg-blue-500 border-2 border-white shadow-md"></span>
              </div>
            `,
            className: "",
            iconSize: [20, 20],
            iconAnchor: [10, 10],
          });

          const userMarker = L.marker(userLatLng, { icon: userIcon }).addTo(map);
          userMarkerRef.current = userMarker;
        },
        (error) => {
          console.log("Geolocation error or permission denied, staying on default Venezuela view.", error);
        }
      );
    }

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Sync cursor when addingPin state changes
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.style.cursor = addingPin ? "crosshair" : "";
    }
  }, [addingPin]);

  // Sync Map View if mapCenter is updated externally (e.g. Center on Me or Sidebar selected)
  useEffect(() => {
    if (mapRef.current) {
      const currentMapCenter = mapRef.current.getCenter();
      const dist = mapRef.current.distance(currentMapCenter, L.latLng(mapCenter));
      // Only set view if the distance is significant (to prevent infinite loops on dragging)
      if (dist > 10) {
        mapRef.current.setView(mapCenter, currentZoom);
      }
    }
  }, [mapCenter]);

  // Redraw Pins based on Zoom Level (LOD) and points state
  useEffect(() => {
    if (!mapRef.current || !markersLayerRef.current) return;

    const markersLayer = markersLayerRef.current;
    markersLayer.clearLayers();

    points.forEach((point) => {
      const statusColor = STATUS_COLORS[point.status] || "bg-slate-400";
      const isSelected = point.id === selectedPointId;

      let markerIcon: L.DivIcon;

      // LEVEL OF DETAIL (LOD) IMPLEMENTATION
      if (currentZoom < 11) {
        // LOD 1: Low zoom - minimal colored dots representing presence
        markerIcon = L.divIcon({
          html: `
            <div class="group relative flex h-4 w-4 items-center justify-center">
              <span class="absolute h-3 w-3 rounded-full ${statusColor} ${
            isSelected ? "ring-4 ring-white animate-pulse" : "ring-1 ring-white"
          } shadow-md"></span>
              <span class="absolute hidden group-hover:flex bottom-5 left-1/2 -translate-x-1/2 rounded bg-slate-900 px-2 py-0.5 text-[10px] text-white whitespace-nowrap shadow-md z-50">
                ${point.label}
              </span>
            </div>
          `,
          className: "",
          iconSize: [16, 16],
          iconAnchor: [8, 8],
        });
      } else if (currentZoom >= 11 && currentZoom < 14) {
        // LOD 2: Medium zoom - standard beautiful pins with no emojis
        markerIcon = L.divIcon({
          html: `
            <div class="relative flex flex-col items-center">
              <div class="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 border-2 border-white shadow-lg transition-transform ${
            isSelected ? "scale-115 ring-2 ring-blue-500" : "hover:scale-105"
          }">
                <span class="h-2.5 w-2.5 rounded-full ${statusColor} border border-white"></span>
              </div>
              <div class="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[7px] border-t-slate-900 -mt-0.5 filter drop-shadow-[0_2px_1px_rgba(0,0,0,0.15)]"></div>
              
              <!-- Clean minimal label underneath -->
              <span class="mt-1 max-w-[110px] text-center text-[10px] font-bold text-slate-800 bg-white/95 px-1.5 py-0.5 rounded shadow-sm border border-slate-200/50 truncate">
                ${point.label}
              </span>
            </div>
          `,
          className: "",
          iconSize: [110, 50],
          iconAnchor: [55, 15],
        });
      } else {
        // LOD 3: High zoom (>= 14) - detailed rich UI cards with resources list instead of emojis!
        const resourcesHtml = point.resources.map((res) => {
          const style = RESOURCE_COLORS[res] || { bg: "bg-slate-100", text: "text-slate-800" };
          return `<span class="${style.bg} ${style.text} text-[8px] font-extrabold px-1.5 py-0.5 rounded shadow-sm border border-black/5">${res}</span>`;
        }).join("");

        const destinationsHtml = point.destinations && point.destinations.length > 0
          ? `<div class="text-[9.5px] text-indigo-600 font-bold truncate">Hacia: ${point.destinations.join(", ")}</div>`
          : "";

        markerIcon = L.divIcon({
          html: `
            <div class="flex flex-col bg-white/95 hover:bg-white border-2 ${
              isSelected ? "border-blue-500 scale-102 ring-2 ring-blue-100" : "border-slate-200"
            } rounded-xl px-2.5 py-2 shadow-md backdrop-blur-sm transition-all text-left pointer-events-auto max-w-[240px] gap-1">
              <div class="flex items-center gap-1.5">
                <span class="h-2 w-2 rounded-full ${statusColor}"></span>
                <span class="text-[11px] font-bold text-slate-900 leading-tight truncate max-w-[150px]">${point.label}</span>
              </div>
              
              ${destinationsHtml}
              
              <!-- Resource Tag List -->
              <div class="flex flex-wrap gap-1 mt-0.5">
                ${resourcesHtml}
              </div>
            </div>
          `,
          className: "",
          iconSize: [200, 50],
          iconAnchor: [100, 25], // Anchor center
        });
      }

      // Create Leaflet Marker
      const marker = L.marker([point.lat, point.lng], { icon: markerIcon });

      // Handle click to select point
      marker.on("click", (e) => {
        // Prevent click propagation to map itself
        L.DomEvent.stopPropagation(e);
        onPointSelect(point);
      });

      marker.addTo(markersLayer);
    });
  }, [points, currentZoom, selectedPointId, addingPin]);

  return (
    <div className="relative h-full w-full">
      <div ref={containerRef} className="h-full w-full bg-[#f4ebd0]" />

      {/* Crosshair indicator in center of screen if adding pin */}
      {addingPin && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-[400]">
          <div className="relative flex items-center justify-center">
            <div className="h-0.5 w-8 bg-slate-900/50 absolute" />
            <div className="h-8 w-0.5 bg-slate-900/50 absolute" />
            <div className="h-3 w-3 rounded-full border-2 border-slate-900/60 bg-transparent animate-pulse" />
            <div className="absolute top-6 whitespace-nowrap rounded bg-slate-900/90 px-2.5 py-1 text-xs font-medium text-white shadow-md">
              Tap anywhere on map to pin location
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
