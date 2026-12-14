import scale from "@/assets/garden/dial-scale.svg";

const C = 2 * Math.PI * 100;

// Geometry in percent of the 320×280 Figma frame so it scales on narrow phones
export default function SoilDial({ moisture, watering, offline }) {
  return (
    <div className="relative aspect-[320/280] w-full max-w-80 text-caption text-muted">
      <span aria-hidden="true" className="absolute top-0 left-1/2 -translate-x-1/2">Húmedo</span>
      {/* Side labels hang off the dial edges since Spanish words run longer */}
      <span aria-hidden="true" className="absolute top-[38.6%] right-[93%]">Seco</span>
      <span aria-hidden="true" className="absolute top-[38.6%] left-[93%]">Mojado</span>

      <div className="absolute top-[10%] left-[11.25%] aspect-square w-[77.5%] rounded-full bg-canvas inset-shadow-well">
        <img src={scale} alt="" className="absolute inset-0 size-full" />
        {!offline && (
          // The arc covers 270° from the bottom left, filled by moisture
          <svg viewBox="0 0 248 248" className="absolute inset-0 size-full text-accent" aria-hidden="true">
            <circle
              cx="124"
              cy="124"
              r="100"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={`${(0.75 * C * moisture) / 100} ${C}`}
              transform="rotate(135 124 124)"
            />
          </svg>
        )}
        <p
          aria-live="polite"
          className="absolute inset-[15.3%] flex flex-col items-center justify-center rounded-full bg-canvas text-center shadow-raised"
        >
          {offline ? (
            <>
              <span aria-hidden="true" className="text-value text-ink">—</span>
              <span className="sr-only">Sin lectura de humedad</span>
            </>
          ) : (
            <>
              <span className="text-value text-ink">{moisture}%</span>
              <span className={watering ? "text-accent" : undefined}>
                {watering ? "regando" : "humedad del suelo"}
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
