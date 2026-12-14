import { useState } from "react";
import {
  Navigate,
  useNavigate,
  useOutletContext,
  useParams,
} from "react-router";
import { TrashIcon } from "@phosphor-icons/react";
import Header from "@/components/Header.jsx";
import Button from "@/components/ui/Button.jsx";
import ListRow from "@/components/ui/ListRow.jsx";
import Sheet from "@/components/ui/Sheet.jsx";
import lampOn from "@/assets/device-lamp-on.svg";
import lampOff from "@/assets/device-lamp-off.svg";

export default function DeviceDetail() {
  const { id } = useParams();
  const { rooms, setRooms } = useOutletContext();
  const navigate = useNavigate();
  const [confirming, setConfirming] = useState(false);

  const room = rooms.find((r) => r.lights.some((l) => l.id === id));
  // Unknown id, or the device was just removed
  if (!room) return <Navigate to="/dispositivos" replace />;
  const light = room.lights.find((l) => l.id === id);
  const on = light.status === "on";
  const offline = light.status === "offline";

  const updateLights = (fn) =>
    setRooms((all) =>
      all.map((r) => (r.id === room.id ? { ...r, lights: fn(r.lights) } : r)),
    );

  const toggle = () =>
    updateLights((lights) =>
      lights.map((l) =>
        l.id === id ? { ...l, status: on ? "off" : "on" } : l,
      ),
    );

  const remove = () => {
    updateLights((lights) => lights.filter((l) => l.id !== id));
    navigate("/dispositivos");
  };

  return (
    <div className="flex flex-1 flex-col gap-8">
      <Header title={light.name} back="/dispositivos" />

      <div className="flex flex-1 flex-col items-center gap-8">
        {/* The svg's cord reaches above its box, behind the header */}
        <div className="relative aspect-[163.8/197.4] w-41">
          <img
            src={on ? lampOn : lampOff}
            alt=""
            className="absolute bottom-0 -z-10 w-full max-w-none"
          />
        </div>

        <div className="flex w-full flex-col gap-2">
          <div className="w-full rounded-container bg-surface py-1">
            {offline ? (
              <ListRow
                label="Estado"
                value="Sin conexión"
                valueClassName="text-warning"
              />
            ) : (
              <button
                type="button"
                role="switch"
                aria-checked={on}
                onClick={toggle}
                className="flex h-16 w-full items-center gap-3 px-6"
              >
                <span className="flex-1 text-left text-body font-medium">
                  Encendido
                </span>
                {/* Scaled down iOS switch with a 44×26 track and a sliding 22px knob */}
                <span
                  className={`flex h-[26px] w-[44px] shrink-0 items-center rounded-full p-0.5 transition-colors ${
                    on ? "bg-accent" : "bg-[#e9e9eb]"
                  }`}
                >
                  <span
                    className={`size-[22px] rounded-full bg-white transition-transform ${
                      on ? "translate-x-[18px]" : ""
                    }`}
                  />
                </span>
              </button>
            )}
            <ListRow
              label="Cuarto"
              value={room.name}
              to={offline ? undefined : `/dispositivos/cuarto/${room.id}`}
            />
            {!offline && <ListRow label="Tipo" value="Luz" />}
          </div>

          {offline && (
            <p className="w-full px-6 text-caption text-muted">
              Revisa su apagador o el Wi-Fi. Sigue en sus grupos mientras está
              sin conexión.
            </p>
          )}
        </div>

        <div className="mt-auto flex w-full flex-col gap-3">
          {offline && <Button variant="primary">Reconectar</Button>}
          <Button
            variant="surface-danger"
            Icon={TrashIcon}
            onClick={() => setConfirming(true)}
          >
            Eliminar dispositivo
          </Button>
        </div>
      </div>

      <Sheet
        open={confirming}
        onClose={() => setConfirming(false)}
        title="Eliminar dispositivo"
        icon={
          <span className="flex size-20 items-center justify-center rounded-full bg-danger/10 text-danger">
            <TrashIcon className="size-10" aria-hidden="true" />
          </span>
        }
      >
        <p className="text-center text-body text-balance text-muted">
          Este dispositivo se eliminará y dejará de responder a la app y a tu
          voz. Para usarlo otra vez tendrás que vincularlo de nuevo.
        </p>
        <div className="mt-6 flex flex-col gap-2">
          <Button variant="danger" onClick={remove}>
            Eliminar
          </Button>
          <Button data-autofocus onClick={() => setConfirming(false)}>
            Cancelar
          </Button>
        </div>
      </Sheet>
    </div>
  );
}
