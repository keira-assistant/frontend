import { useEffect, useState } from "react";
import { DropSlashIcon, StopIcon, WifiSlashIcon } from "@phosphor-icons/react";
import DropletIcon from "@/components/DropletIcon.jsx";
import Header from "@/components/Header.jsx";
import IconBadge from "@/components/ui/IconBadge.jsx";
import SoilDial from "@/components/garden/SoilDial.jsx";
import Button from "@/components/ui/Button.jsx";
import ListRow from "@/components/ui/ListRow.jsx";
import Sheet from "@/components/ui/Sheet.jsx";
import Stat from "@/components/ui/Stat.jsx";
import { GARDEN, WATER_MINUTES, WET } from "@/data/garden.js";

export default function Garden() {
  const { moisture, air, light, sensor } = GARDEN;
  const offline = sensor === "offline";
  // Minutes of watering left, null while idle
  const [left, setLeft] = useState(null);
  const [confirming, setConfirming] = useState(false);
  const watering = left !== null;

  // Shortcut the countdown lives in the page and resets on leave, move it to the hub
  useEffect(() => {
    if (left === null) return;
    const t = setTimeout(() => setLeft(left > 1 ? left - 1 : null), 60_000);
    return () => clearTimeout(t);
  }, [left]);

  const water = () => {
    setConfirming(false);
    setLeft(WATER_MINUTES);
  };

  return (
    <div className="flex flex-col gap-6">
      <Header title="Jardín" />

      <div className="flex flex-col items-center gap-5">
        <SoilDial moisture={moisture} watering={watering} offline={offline} />

        {/* Keeps its height while empty so nothing jumps */}
        <p className="flex h-6 items-center gap-3 text-warning">
          {offline && (
            <>
              <WifiSlashIcon className="size-6" aria-hidden="true" />
              <DropSlashIcon className="size-6" aria-hidden="true" />
              <span className="sr-only">
                Sensor sin conexión, el riego automático está en pausa
              </span>
            </>
          )}
        </p>

        <div className="flex w-full justify-between px-10">
          <Stat value={`${air}°`} label="Aire" />
          <Stat value={`${light} lx`} label="Luz" />
        </div>

        {/* Shortcut opens nothing until the auto watering settings screen exists */}
        <ListRow
          label="Riego automático"
          detail={offline ? "En pausa" : undefined}
          onClick={() => {}}
        />

        {watering ? (
          <Button
            Icon={StopIcon}
            onClick={() => setLeft(null)}
            aria-label={`Detener riego, ${left} min restantes`}
          >
            {left} min restantes
          </Button>
        ) : (
          <Button
            variant="primary"
            Icon={DropletIcon}
            onClick={() =>
              !offline && moisture >= WET ? setConfirming(true) : water()
            }
          >
            Regar ahora
          </Button>
        )}
      </div>

      <Sheet
        open={confirming}
        onClose={() => setConfirming(false)}
        title="El suelo ya está húmedo"
        icon={<IconBadge Icon={DropletIcon} />}
      >
        <p className="text-center text-body text-balance text-muted">
          La humedad es de {moisture}%. Regar ahora podría ahogar las plantas.
        </p>
        <div className="mt-6 flex flex-col gap-2">
          <Button variant="primary" onClick={water}>
            Regar de todos modos
          </Button>
          <Button data-autofocus onClick={() => setConfirming(false)}>
            Cancelar
          </Button>
        </div>
      </Sheet>
    </div>
  );
}
