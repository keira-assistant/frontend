import { useState } from "react";
import Header from "@/components/Header/Header.jsx";
import LightKey from "@/components/ui/LightKey.jsx";
import Lamp from "@/components/ui/Lamp.jsx";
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

  const anyOn = lights.some((l) => l.status === "on");

  return (
    <div className="flex h-[calc(100svh-9rem)] flex-col wide:h-[calc(100svh-3rem)]">
      <Header title={room.name} />
      <div className="mt-6 flex min-h-0 w-full max-w-85.5 flex-1 flex-col">
        <Lamp on={anyOn} />
        <div className="mt-6 grid grid-cols-3 gap-6">
          {lights.map((light) => (
            <LightKey
              key={light.id}
              name={light.name}
              status={light.status}
              onToggle={() => toggle(light.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
