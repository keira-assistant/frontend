import { useState } from "react";
import { Navigate, useNavigate, useOutletContext, useParams } from "react-router";
import { PlusIcon } from "@phosphor-icons/react";
import Header from "@/components/Header.jsx";
import Button from "@/components/ui/Button.jsx";
import ListRow from "@/components/ui/ListRow.jsx";
import Sheet from "@/components/ui/Sheet.jsx";

export default function RoomEdit() {
  const { roomId } = useParams();
  const { rooms, setRooms } = useOutletContext();
  const navigate = useNavigate();
  const room = rooms.find((r) => r.id === roomId);
  const [name, setName] = useState(room?.name ?? "");
  // Null is closed, pick lists devices and an object confirms the move
  const [sheet, setSheet] = useState(null);

  if (!room) return <Navigate to="/dispositivos" replace />;

  const others = rooms
    .filter((r) => r.id !== room.id)
    .flatMap((r) => r.lights.map((light) => ({ light, from: r })));

  const save = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed)
      setRooms((all) =>
        all.map((r) => (r.id === room.id ? { ...r, name: trimmed } : r)),
      );
    navigate("/dispositivos");
  };

  // A device can only be in one room
  const move = ({ light, from }) => {
    setRooms((all) =>
      all.map((r) =>
        r.id === from.id
          ? { ...r, lights: r.lights.filter((l) => l.id !== light.id) }
          : r.id === room.id
            ? { ...r, lights: [...r.lights, light] }
            : r,
      ),
    );
    setSheet(null);
  };

  return (
    <form onSubmit={save} className="flex flex-1 flex-col gap-8">
      <Header title={room.name} back="/dispositivos" />

      <div className="flex flex-1 flex-col gap-8">
        <div className="flex flex-col gap-2">
          <label htmlFor="room-name" className="text-label text-muted">
            Nombre
          </label>
          <input
            id="room-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="h-12 rounded-full border-3 border-transparent bg-surface px-4 text-body outline-none focus:border-focus"
          />
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-label text-muted">Dispositivos</h2>
          {room.lights.length > 0 ? (
            <div className="rounded-container bg-surface py-1">
              {room.lights.map((l) => (
                <ListRow key={l.id} label={l.name} detail="Luz" to={`/dispositivos/${l.id}`} />
              ))}
            </div>
          ) : (
            <p className="text-body text-muted">Este cuarto no tiene dispositivos.</p>
          )}
        </div>

        <div className="mt-auto flex flex-col gap-3">
          <Button type="submit" variant="primary">
            Guardar
          </Button>
          <Button Icon={PlusIcon} onClick={() => setSheet("pick")}>
            Agregar dispositivo
          </Button>
        </div>
      </div>

      <Sheet
        open={sheet !== null}
        onClose={() => setSheet(null)}
        title={
          sheet?.light
            ? `${sheet.light.name} está en ${sheet.from.name}`
            : "Agregar dispositivo"
        }
      >
        {sheet?.light ? (
          <>
            <p className="text-center text-body text-muted">
              Un dispositivo solo puede estar en un cuarto.
            </p>
            <div className="mt-6 flex flex-col gap-2">
              <Button variant="primary" onClick={() => move(sheet)}>
                Mover a {room.name}
              </Button>
              <Button onClick={() => setSheet(null)}>Cancelar</Button>
            </div>
          </>
        ) : others.length > 0 ? (
          <div className="-mx-6 max-h-80 overflow-y-auto">
            {others.map((o) => (
              <ListRow
                key={o.light.id}
                label={o.light.name}
                detail={o.from.name}
                onClick={() => setSheet(o)}
              />
            ))}
          </div>
        ) : (
          <p className="text-body text-muted">No hay dispositivos en otros cuartos.</p>
        )}
      </Sheet>
    </form>
  );
}
