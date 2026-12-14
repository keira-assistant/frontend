// Mock data until the hub API exists
// Light ids are unique across rooms since a light can move and has its own page
export const ROOMS = [
  {
    id: "bedroom",
    name: "Recámara",
    lights: [
      { id: "bedroom-ceiling", name: "Techo", status: "on" },
      { id: "bedroom-bedside", name: "Buró", status: "off" },
      { id: "bedroom-desk", name: "Escritorio", status: "on" },
    ],
  },
  {
    id: "kitchen",
    name: "Cocina",
    lights: [
      { id: "kitchen-ceiling", name: "Techo", status: "on" },
      { id: "kitchen-hall", name: "Pasillo", status: "offline" },
    ],
  },
  {
    id: "living",
    name: "Sala",
    lights: [
      { id: "living-ceiling", name: "Techo", status: "off" },
      { id: "living-lamp", name: "Lámpara", status: "off" },
      { id: "living-tv", name: "Tele", status: "off" },
    ],
  },
];
