import { MapShell } from "@/components/map/map-shell";
import type { MapPoint } from "@/components/map/types";

const samplePoints: MapPoint[] = [
  {
    id: "caracas-central",
    label: "Caracas Central",
    description: "Primary collection reference point.",
    status: "Active",
    position: { x: 42, y: 46 },
  },
  {
    id: "valencia-west",
    label: "Valencia West",
    description: "Potential intake and sorting location.",
    status: "Review",
    position: { x: 31, y: 53 },
  },
  {
    id: "barquisimeto",
    label: "Barquisimeto",
    description: "Regional coordination marker.",
    status: "Draft",
    position: { x: 26, y: 39 },
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f4ee] text-[#20211d]">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-5 sm:px-8 lg:px-10">
        <header className="flex flex-col gap-3 border-b border-[#d9d1c3] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase text-[#7a4f32]">
              Acopio Venezuela
            </p>
            <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">
              Collection point map
            </h1>
          </div>
          <p className="max-w-xl text-sm leading-6 text-[#5b6058]">
            A minimal provider-neutral scaffold for visualizing points and
            their tooltip information before choosing the map SDK.
          </p>
        </header>

        <section className="flex flex-1 items-center py-8">
          <MapShell points={samplePoints} />
        </section>
      </div>
    </main>
  );
}
