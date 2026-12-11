import { useState } from "react";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import Header from "@/components/Header/Header.jsx";
import IconButton from "@/components/ui/IconButton.jsx";
import LightKey from "@/components/ui/LightKey.jsx";
import Lamp from "@/components/ui/Lamp.jsx";
import Dots from "@/components/ui/Dots.jsx";
import { ROOMS } from "@/data/rooms.js";

export default function Home() {
  const [rooms, setRooms] = useState(ROOMS);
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
    <div className="flex h-[calc(100svh-9rem)] flex-col wide:h-[calc(100svh-3rem)]">
      <Header title={room.name} />
      <div className="mt-6 flex min-h-0 w-full max-w-85.5 flex-1 flex-col">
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
          <div className="absolute inset-x-0 bottom-3.5 flex flex-col items-center gap-5.5">
            <p aria-live="polite" className="flex flex-col items-center">
              <span className="text-body-strong font-semibold">
                {onCount} de {room.lights.length}
              </span>
              <span className="text-caption font-medium text-muted">
                encendidas
              </span>
            </p>
            <Dots count={rooms.length} active={index} />
          </div>
        </Lamp>
        <div className="mt-6 flex justify-center gap-6">
          {room.lights.map((light) => (
            <LightKey
              key={light.id}
              name={light.name}
              status={light.status}
              onToggle={() => toggle(light.id)}
              // Always a third of the row, so 2 keys match the size of 3
              className="basis-[calc((100%-3rem)/3)]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
