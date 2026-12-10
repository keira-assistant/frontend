// mock data until the hub API exists
export const ROOMS = [
  {
    id: "bedroom",
    name: "Recámara",
    lights: [
      { id: "ceiling", name: "Techo", status: "on" },
      { id: "bedside", name: "Buró", status: "off" },
      { id: "desk", name: "Escritorio", status: "on" },
    ],
  },
  {
    id: "kitchen",
    name: "Cocina",
    lights: [
      { id: "ceiling", name: "Techo", status: "on" },
      { id: "hall", name: "Pasillo", status: "offline" },
    ],
  },
  {
    id: "living",
    name: "Sala",
    lights: [
      { id: "ceiling", name: "Techo", status: "off" },
      { id: "lamp", name: "Lámpara", status: "off" },
      { id: "tv", name: "Tele", status: "off" },
    ],
  },
];
