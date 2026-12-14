import { useState } from "react";
import { useOutletContext } from "react-router";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import Header from "@/components/Header.jsx";
import IconButton from "@/components/ui/IconButton.jsx";
import LightKey from "@/components/lights/LightKey.jsx";
import Lamp from "@/components/lights/Lamp.jsx";
import Dots from "@/components/lights/Dots.jsx";

export default function Home() {
  const { rooms, setRooms } = useOutletContext();
  const [index, setIndex] = useState(0);
  const room = rooms[index];

  // After the last room comes the first
  const go = (step) =>
    setIndex((i) => (i + step + rooms.length) % rooms.length);

  const toggle = (id) =>
    setRooms((all) =>
      all.map((r, i) =>
        i !== index
          ? r
          : {
              ...r,
              lights: r.lights.map((l) =>
                l.id === id
                  ? { ...l, status: l.status === "on" ? "off" : "on" }
                  : l,
              ),
            },
      ),
    );

  const onCount = room.lights.filter((l) => l.status === "on").length;

  return (
    <div className="flex flex-1 flex-col">
      <Header title={room.name} />
      <div className="mt-8 flex min-h-0 w-full max-w-85.5 flex-1 flex-col">
        <Lamp on={onCount > 0}>
          <IconButton
            label="Habitación anterior"
            Icon={CaretLeftIcon}
            onClick={() => go(-1)}
            className="absolute top-2/5 -left-2"
          />
          <IconButton
            label="Habitación siguiente"
            Icon={CaretRightIcon}
            onClick={() => go(1)}
            className="absolute top-2/5 -right-2"
          />
          <div className="absolute inset-x-0 bottom-4 flex flex-col items-center">
            <p aria-live="polite" className="flex flex-col items-center">
              <span className="text-body-strong">
                {onCount} de {room.lights.length}
              </span>
              <span className="text-caption text-muted">
                encendidas
              </span>
            </p>
          </div>
        </Lamp>
        {/* Keys sit 24px from the count and from the dots */}
        <div className="mt-2 flex flex-col gap-6">
          <div className="flex justify-center gap-4">
            {room.lights.map((light) => (
              <LightKey
                key={light.id}
                name={light.name}
                status={light.status}
                onToggle={() => toggle(light.id)}
                className="basis-[calc((100%-2rem)/3)]"
              />
            ))}
          </div>
          <div className="flex justify-center">
            <Dots count={rooms.length} active={index} />
          </div>
        </div>
      </div>
    </div>
  );
}
