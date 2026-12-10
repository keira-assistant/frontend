import { useState } from "react";
import Header from "@/components/Header/Header.jsx";
import LightKey from "@/components/ui/LightKey.jsx";
import { ROOMS } from "@/data/rooms.js";

const room = ROOMS[0];

export default function Home() {
  const [lights, setLights] = useState(room.lights);

  const toggle = (id) =>
    setLights((all) =>
      all.map((l) =>
        l.id === id ? { ...l, status: l.status === "on" ? "off" : "on" } : l,
      ),
    );

  return (
    <>
      <Header title={room.name} />
      <div className="mt-6 grid max-w-85.5 grid-cols-3 gap-6">
        {lights.map((light) => (
          <LightKey
            key={light.id}
            name={light.name}
            status={light.status}
            onToggle={() => toggle(light.id)}
          />
        ))}
      </div>
    </>
  );
}
