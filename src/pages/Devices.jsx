import { useState } from "react";
import { Link, useOutletContext } from "react-router";
import {
  CaretDownIcon,
  CaretRightIcon,
  FolderSimplePlusIcon,
  LightbulbFilamentIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  XIcon,
  WarningIcon,
  WifiSlashIcon,
} from "@phosphor-icons/react";
import Header from "@/components/Header.jsx";
import GroupSheet from "@/components/devices/GroupSheet.jsx";
import MenuButton from "@/components/ui/MenuButton.jsx";

function DeviceRow({ id, name, room, status }) {
  return (
    <Link
      to={`/dispositivos/${id}`}
      className="flex min-h-14 items-center gap-2 px-6 py-2 text-body"
    >
      <span className="flex flex-1 flex-col">
        {/* Medium only in search over the room name */}
        <span className={room ? "text-label" : undefined}>{name}</span>
        {room && <span className="text-caption text-subtle">{room}</span>}
      </span>
      {status === "offline" && (
        <>
          <WifiSlashIcon className="size-5 text-warning" aria-hidden="true" />
          <span className="sr-only">Sin conexión</span>
        </>
      )}
      <CaretRightIcon className="size-4 text-subtle" aria-hidden="true" />
    </Link>
  );
}

function RoomGroup({ room, expanded, onToggle, onEdit }) {
  const offline = room.lights.some((l) => l.status === "offline");
  const Caret = expanded ? CaretDownIcon : CaretRightIcon;
  return (
    <section
      className={`rounded-container bg-surface ${expanded ? "pb-3" : ""}`}
    >
      {/* Edit sits beside the toggle since a button can't nest another */}
      <div className="flex h-20 items-center">
        <button
          type="button"
          aria-expanded={expanded}
          onClick={onToggle}
          className="flex h-full flex-1 items-center gap-2 pl-6 text-body-strong"
        >
          {room.name}
          <Caret className="size-4" aria-hidden="true" />
          {offline && (
            <>
              <WarningIcon className="size-5 text-warning" aria-hidden="true" />
              <span className="sr-only">Hay dispositivos sin conexión</span>
            </>
          )}
        </button>
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Editar ${room.name}`}
          className="flex h-full items-center px-6 text-body text-accent underline underline-offset-4"
        >
          Editar
        </button>
      </div>
      {expanded &&
        (room.lights.length > 0 ? (
          room.lights.map((l) => <DeviceRow key={l.id} {...l} />)
        ) : (
          <p className="flex min-h-14 items-center px-6 text-body text-muted">
            Sin dispositivos
          </p>
        ))}
    </section>
  );
}

export default function Devices() {
  const { rooms, setRooms } = useOutletContext();
  const [query, setQuery] = useState("");
  // One room open at a time
  const [open, setOpen] = useState(rooms[0]?.id);
  // Group in the sheet, an empty object for a new one and null while closed
  const [group, setGroup] = useState(null);
  const q = query.trim().toLowerCase();

  const results = rooms.flatMap((room) =>
    room.lights
      .filter((l) => l.name.toLowerCase().includes(q))
      .map((l) => ({ ...l, room: room.name })),
  );

  const saveGroup = (name) => {
    if (group.id) {
      setRooms((all) =>
        all.map((r) => (r.id === group.id ? { ...r, name } : r)),
      );
    } else {
      // Time based id since randomUUID needs https and the panel runs on plain LAN http
      const id = `group-${Date.now().toString(36)}`;
      setRooms((all) => [...all, { id, name, lights: [] }]);
      setOpen(id);
    }
    setGroup(null);
  };

  const deleteGroup = () => {
    setRooms((all) => all.filter((r) => r.id !== group.id));
    setGroup(null);
  };

  return (
    <div className="flex flex-col gap-8">
      <Header title="Dispositivos">
        <MenuButton
          label="Agregar"
          Icon={PlusIcon}
          items={[
            // Shortcut pairing does nothing until the hub API exists
            {
              label: "Agregar dispositivo",
              Icon: LightbulbFilamentIcon,
              onSelect: () => {},
            },
            {
              label: "Nuevo grupo",
              Icon: FolderSimplePlusIcon,
              onSelect: () => setGroup({}),
            },
          ]}
        />
      </Header>

      <div className="flex flex-col gap-3">
        <label className="mb-3 flex h-12 items-center gap-3 rounded-full border-3 border-transparent bg-surface px-4 has-focus:border-focus">
          <MagnifyingGlassIcon className="size-5" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar dispositivos"
            aria-label="Buscar dispositivos"
            className="flex-1 bg-transparent text-body outline-none [&::-webkit-search-cancel-button]:appearance-none"
          />
          {query && (
            <button
              type="button"
              aria-label="Borrar búsqueda"
              onClick={() => setQuery("")}
              className="-mr-1.5 flex size-8 items-center justify-center rounded-full"
            >
              <XIcon className="size-5" aria-hidden="true" />
            </button>
          )}
        </label>

        {q ? (
          <section aria-live="polite">
            <p className="mb-2 text-caption text-muted">
              {results.length}{" "}
              {results.length === 1 ? "resultado" : "resultados"}
            </p>
            {results.length > 0 && (
              <div className="rounded-container bg-surface py-1">
                {results.map((d) => (
                  <DeviceRow key={d.id} {...d} />
                ))}
              </div>
            )}
          </section>
        ) : (
          rooms.map((room) => (
            <RoomGroup
              key={room.id}
              room={room}
              expanded={open === room.id}
              onToggle={() => setOpen(open === room.id ? null : room.id)}
              onEdit={() => setGroup(room)}
            />
          ))
        )}
      </div>

      {/* Remounts on each open so the sheet starts with a fresh name */}
      <GroupSheet
        key={group ? (group.id ?? "new") : "closed"}
        group={group}
        onClose={() => setGroup(null)}
        onSave={saveGroup}
        onDelete={deleteGroup}
        last={rooms.length === 1}
      />
    </div>
  );
}
