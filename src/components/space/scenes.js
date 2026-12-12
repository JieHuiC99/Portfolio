// Page sections in scroll order. Each one is a stop on the camera's flight
// through the 3D solar system (see three/SolarScene.jsx for the planets).
export const STOPS = [
  { id: "top", name: "Earth" },
  { id: "about", name: "The Moon" },
  { id: "experience", name: "Mars" },
  { id: "projects", name: "Jupiter" },
  { id: "skills", name: "Saturn" },
  { id: "contact", name: "The Solar System" },
];

export const SECTION_IDS = STOPS.map((s) => s.id);

export function stopFor(id) {
  const index = STOPS.findIndex((s) => s.id === id);
  return { ...STOPS[index], index };
}
