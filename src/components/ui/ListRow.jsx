import { Link } from "react-router";
import { CaretRightIcon } from "@phosphor-icons/react";

// With to or onClick the whole row opens and shows a chevron unless it has a value
export default function ListRow({ label, detail, value, valueClassName = "text-subtle", to, onClick }) {
  const opens = to || onClick;
  const body = (
    <>
      <span className="flex flex-1 flex-col gap-0.5 text-left">
        <span className="text-body font-medium">{label}</span>
        {detail && (
          <span className="text-caption text-muted">{detail}</span>
        )}
      </span>
      {value && (
        <span className={`text-body ${valueClassName}`}>{value}</span>
      )}
      {opens && !value && (
        <CaretRightIcon className="size-4 text-subtle" aria-hidden="true" />
      )}
    </>
  );
  const className = "flex h-16 w-full items-center gap-3 px-6";
  if (to) return <Link to={to} className={className}>{body}</Link>;
  if (onClick)
    return (
      <button type="button" onClick={onClick} className={className}>
        {body}
      </button>
    );
  return <div className={className}>{body}</div>;
}
