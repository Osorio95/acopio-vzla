"use client";

import { useState, useEffect } from "react";
import {
  X,
  MapPin,
  Phone,
  Clock,
  User,
  HeartPulse,
  Soup,
  Home,
  Droplet,
  Compass,
  AlertCircle,
  CheckCircle2,
  HelpCircle,
  Pill,
  Wrench,
  Shield,
  Bed,
  Sparkles,
  Baby,
  Zap,
  Truck,
} from "lucide-react";
import type { MapPoint, MapPointResource, MapPointStatus } from "./types";

type SidebarDrawerProps = {
  selectedPoint: MapPoint | null;
  isOpen: boolean;
  onClose: () => void;
  // Creating Point attributes
  isCreating: boolean;
  creationCoords: { lat: number; lng: number } | null;
  onCreateSubmit: (pointData: Omit<MapPoint, "id">) => void;
  onCancelCreate: () => void;
};

const RESOURCES: MapPointResource[] = [
  "Medicamentos",
  "Insumos médicos",
  "Herramientas manuales",
  "Equipo de protección personal",
  "Ropa de cama y abrigo",
  "Carpas y camas",
  "Artículos de higiene personal",
  "Agua",
  "Alimentos no perecederos",
  "Pañales",
  "Equipos de energía",
];

const RESOURCE_CONFIG: Record<
  MapPointResource,
  { text: string; bg: string; border: string; icon: React.ComponentType<any> }
> = {
  "Medicamentos": { text: "Medicamentos", bg: "bg-rose-50 text-rose-800", border: "border-rose-200", icon: Pill },
  "Insumos médicos": { text: "Insumos médicos", bg: "bg-red-50 text-red-800", border: "border-red-200", icon: HeartPulse },
  "Herramientas manuales": { text: "Herramientas manuales", bg: "bg-amber-50 text-amber-800", border: "border-amber-200", icon: Wrench },
  "Equipo de protección personal": { text: "EPP / Protección", bg: "bg-yellow-50 text-yellow-800", border: "border-yellow-200", icon: Shield },
  "Ropa de cama y abrigo": { text: "Ropa y Abrigo", bg: "bg-indigo-50 text-indigo-800", border: "border-indigo-200", icon: Bed },
  "Carpas y camas": { text: "Carpas y Camas", bg: "bg-purple-50 text-purple-800", border: "border-purple-200", icon: Home },
  "Artículos de higiene personal": { text: "Higiene Personal", bg: "bg-teal-50 text-teal-800", border: "border-teal-200", icon: Sparkles },
  "Agua": { text: "Agua Potable", bg: "bg-sky-50 text-sky-800", border: "border-sky-200", icon: Droplet },
  "Alimentos no perecederos": { text: "Alimentos No Perecederos", bg: "bg-orange-50 text-orange-800", border: "border-orange-200", icon: Soup },
  "Pañales": { text: "Pañales", bg: "bg-pink-50 text-pink-800", border: "border-pink-200", icon: Baby },
  "Equipos de energía": { text: "Equipos de Energía", bg: "bg-emerald-50 text-emerald-800", border: "border-emerald-200", icon: Zap },
};

const STATUS_CONFIG: Record<MapPointStatus, { text: string; bg: string; fg: string; icon: React.ComponentType<any> }> = {
  Active: { text: "Activo / Verificado", bg: "bg-green-50 text-green-800 border-green-200", fg: "text-green-600", icon: CheckCircle2 },
  Review: { text: "En Revisión", bg: "bg-amber-50 text-amber-800 border-amber-200", fg: "text-amber-600", icon: AlertCircle },
  Draft: { text: "Borrador", bg: "bg-slate-100 text-slate-800 border-slate-200", fg: "text-slate-500", icon: HelpCircle },
};

export default function SidebarDrawer({
  selectedPoint,
  isOpen,
  onClose,
  isCreating,
  creationCoords,
  onCreateSubmit,
  onCancelCreate,
}: SidebarDrawerProps) {
  // Form State
  const [label, setLabel] = useState("");
  const [description, setDescription] = useState("");
  const [selectedResources, setSelectedResources] = useState<MapPointResource[]>([]);
  const [status, setStatus] = useState<MapPointStatus>("Active");
  const [address, setAddress] = useState("");
  const [contact, setContact] = useState("");
  const [reporter, setReporter] = useState("");
  const [destinationsInput, setDestinationsInput] = useState("");

  // Reset form when creation coords or state changes
  useEffect(() => {
    if (isCreating) {
      setLabel("");
      setDescription("");
      setSelectedResources(["Alimentos no perecederos"]);
      setStatus("Active");
      setAddress("");
      setContact("");
      setReporter("");
      setDestinationsInput("");
    }
  }, [isCreating, creationCoords]);

  if (!isOpen) return null;

  const toggleResource = (res: MapPointResource) => {
    if (selectedResources.includes(res)) {
      setSelectedResources(selectedResources.filter((r) => r !== res));
    } else {
      setSelectedResources([...selectedResources, res]);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!label.trim() || !description.trim()) return;

    const destinations = destinationsInput
      ? destinationsInput
          .split(",")
          .map((d) => d.trim())
          .filter((d) => d.length > 0)
      : undefined;

    onCreateSubmit({
      label: label.trim(),
      description: description.trim(),
      resources: selectedResources.length > 0 ? selectedResources : ["Alimentos no perecederos"],
      status,
      lat: creationCoords?.lat || 0,
      lng: creationCoords?.lng || 0,
      address: address.trim() || undefined,
      contact: contact.trim() || undefined,
      updatedAt: "Hace un momento",
      reporter: reporter.trim() || "Anónimo",
      destinations,
    });
  };

  const statusStyles = selectedPoint ? STATUS_CONFIG[selectedPoint.status] : null;
  const StatusIconComponent = statusStyles?.icon;

  return (
    <>
      {/* Drawer Overlay for Mobile Backdrop */}
      <div
        className="fixed inset-0 z-[500] bg-slate-900/40 backdrop-blur-sm md:hidden transition-opacity"
        onClick={isCreating ? onCancelCreate : onClose}
      />

      {/* Main Container: Mobile Slide-up Bottom Sheet & Desktop Left Sidebar */}
      <aside
        className={`fixed z-[1000] flex flex-col bg-white shadow-2xl transition-all duration-300 ease-in-out
          bottom-0 left-0 right-0 max-h-[85vh] rounded-t-3xl border-t border-slate-100 md:rounded-t-none
          md:top-0 md:left-0 md:right-auto md:w-[410px] md:h-screen md:max-h-screen md:border-r md:border-t-0 md:border-slate-100
          ${
            isOpen
              ? "translate-y-0 md:translate-x-0"
              : "translate-y-full md:-translate-x-full"
          }
        `}
      >
        {/* Mobile Swipe Handle/Bar */}
        <div className="flex justify-center py-3 md:hidden">
          <div className="h-1.5 w-12 rounded-full bg-slate-200" />
        </div>

        {/* Top Header Row */}
        <div className="flex items-center justify-between px-6 pb-4 pt-1 border-b border-slate-50 md:pt-6">
          <h2 className="text-lg font-bold text-slate-800">
            {isCreating ? "Registrar Nuevo Punto" : "Detalles del Punto"}
          </h2>
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition"
            onClick={isCreating ? onCancelCreate : onClose}
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {isCreating ? (
            /* CREATE POINT FORM MODE */
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="rounded-lg bg-blue-50 border border-blue-100 p-3.5 text-xs text-blue-800 flex gap-2.5">
                <MapPin className="h-5 w-5 text-blue-500 flex-shrink-0" />
                <div>
                  <span className="font-semibold block mb-0.5">Ubicación seleccionada:</span>
                  Lat: {creationCoords?.lat.toFixed(6)}, Lng: {creationCoords?.lng.toFixed(6)}
                </div>
              </div>

              {/* Title Input */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Nombre del Punto *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Sede Vecinal Chacao, Iglesia El Carmen"
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition"
                />
              </div>

              {/* Multi-Select Resources Checkbox Group */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Recursos que Recibe * (Selecciona múltiples)
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-2">
                  {RESOURCES.map((res) => {
                    const config = RESOURCE_CONFIG[res];
                    const ResIcon = config.icon;
                    const active = selectedResources.includes(res);
                    return (
                      <button
                        type="button"
                        key={res}
                        onClick={() => toggleResource(res)}
                        className={`flex items-center gap-2 rounded-xl border p-2.5 text-xs font-semibold transition ${
                          active
                            ? `${config.bg} border-slate-900 ring-2 ring-slate-900/10`
                            : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <ResIcon className="h-4 w-4" />
                        <span>{config.text}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Status Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Estado Inicial *
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as MapPointStatus)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition"
                >
                  <option value="Active">Activo (Listo para recibir/entregar)</option>
                  <option value="Review">Bajo Revisión (Por verificar detalles)</option>
                  <option value="Draft">Borrador (Solo registro inicial)</option>
                </select>
              </div>

              {/* Description textarea */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Descripción e Insumos requeridos *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="¿Qué reciben? ¿Qué necesitan de inmediato? Horarios de atención o detalles importantes..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition resize-none"
                />
              </div>

              {/* Address input */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Dirección Detallada
                </label>
                <input
                  type="text"
                  placeholder="Ej. Av. Francisco de Miranda, edificio..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition"
                />
              </div>

              {/* Destinations input */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Destino(s) de la Ayuda
                </label>
                <input
                  type="text"
                  placeholder="Ej. Las Tejerías, Sector El Béisbol, Cumanacoa (separar por comas)"
                  value={destinationsInput}
                  onChange={(e) => setDestinationsInput(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition"
                />
              </div>

              {/* Contact phone */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Teléfono o Contacto de Enlace
                </label>
                <input
                  type="text"
                  placeholder="Ej. +58 412-555-5555"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition"
                />
              </div>

              {/* Reporter name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Tu Nombre o Apodo
                </label>
                <input
                  type="text"
                  placeholder="Ej. Juan P., Voluntario de Chacao"
                  value={reporter}
                  onChange={(e) => setReporter(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={onCancelCreate}
                  className="flex-1 rounded-xl border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white hover:bg-slate-800 shadow-md shadow-slate-900/10 transition"
                >
                  Registrar Pin
                </button>
              </div>
            </form>
          ) : selectedPoint ? (
            /* VIEW POINT DETAILS MODE */
            <div className="space-y-6">
              {/* Resources Tag List and Status Row */}
              <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 pb-4.5">
                <div className="flex flex-wrap gap-1.5">
                  {selectedPoint.resources.map((res) => {
                    const config = RESOURCE_CONFIG[res] || RESOURCE_CONFIG["Alimentos no perecederos"];
                    const ResIcon = config.icon;
                    return (
                      <span
                        key={res}
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold border ${config.bg} ${config.border}`}
                      >
                        <ResIcon className="h-3.5 w-3.5" />
                        <span>{config.text}</span>
                      </span>
                    );
                  })}
                </div>

                {statusStyles && (
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles.bg} self-start sm:self-auto`}>
                    {StatusIconComponent && <StatusIconComponent className="h-3.5 w-3.5" />}
                    <span>{statusStyles.text}</span>
                  </span>
                )}
              </div>

              {/* Title & Description block */}
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 leading-snug">
                  {selectedPoint.label}
                </h3>
                <p className="mt-3.5 text-sm text-slate-600 leading-relaxed bg-slate-50 rounded-2xl p-4 border border-slate-100">
                  {selectedPoint.description}
                </p>
              </div>

              {/* Details List */}
              <div className="space-y-4 border-t border-b border-slate-100 py-4.5">
                {selectedPoint.address && (
                  <div className="flex gap-3.5">
                    <MapPin className="h-5 w-5 text-slate-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Dirección</span>
                      <span className="text-sm text-slate-800 leading-normal mt-0.5 block">{selectedPoint.address}</span>
                    </div>
                  </div>
                )}

                {selectedPoint.destinations && selectedPoint.destinations.length > 0 && (
                  <div className="flex gap-3.5">
                    <Truck className="h-5 w-5 text-slate-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Destinos de Distribución</span>
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {selectedPoint.destinations.map((dest) => (
                          <span
                            key={dest}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 border border-indigo-100 px-2.5 py-1 text-xs font-bold text-indigo-800 shadow-sm"
                          >
                            <Truck className="h-3.5 w-3.5 text-indigo-500" />
                            <span>{dest}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {selectedPoint.contact && (
                  <div className="flex gap-3.5">
                    <Phone className="h-5 w-5 text-slate-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Contacto</span>
                      <a href={`tel:${selectedPoint.contact}`} className="text-sm text-blue-600 font-medium hover:underline mt-0.5 block">
                        {selectedPoint.contact}
                      </a>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex gap-3">
                    <Clock className="h-4.5 w-4.5 text-slate-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Actualizado</span>
                      <span className="text-xs font-medium text-slate-700 mt-0.5 block">{selectedPoint.updatedAt || "Reciente"}</span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <User className="h-4.5 w-4.5 text-slate-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Reportado por</span>
                      <span className="text-xs font-medium text-slate-700 mt-0.5 block truncate max-w-[120px]">{selectedPoint.reporter || "Anónimo"}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* External Navigation Button */}
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${selectedPoint.lat},${selectedPoint.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-3 text-sm font-bold text-white hover:bg-slate-800 shadow-md shadow-slate-900/10 transition"
              >
                <Compass className="h-4.5 w-4.5" />
                <span>Cómo llegar (Google Maps)</span>
              </a>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-48 text-center text-slate-400">
              <Compass className="h-10 w-10 stroke-1 mb-2 animate-spin-slow text-slate-300" />
              <p className="text-sm">Selecciona un punto en el mapa para ver los detalles.</p>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
