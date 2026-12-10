import lampOn from "@/assets/lamp-on.svg";
import lampOff from "@/assets/lamp-off.svg";

export default function Lamp({ on, children }) {
  return (
    <div className="relative max-h-100 min-h-0 flex-1">
      <img
        src={on ? lampOn : lampOff}
        alt=""
        className="pointer-events-none absolute -top-22 left-1/2 h-[calc(100%+4.375rem)] w-auto max-w-none -translate-x-1/2"
      />
      {children}
    </div>
  );
}
