import { useState } from "react";
import { TrashIcon } from "@phosphor-icons/react";
import Button from "@/components/ui/Button.jsx";
import Sheet from "@/components/ui/Sheet.jsx";

// Creates a group when it has no id, otherwise renames or deletes it
export default function GroupSheet({ group, onClose, onSave, onDelete, last }) {
  const editing = Boolean(group?.id);
  const [name, setName] = useState(group?.name ?? "");
  const [deleting, setDeleting] = useState(false);
  // Deleting a group takes its devices with it
  const count = group?.lights?.length ?? 0;

  const save = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed) onSave(trimmed);
    else onClose();
  };

  return (
    // One sheet that swaps its content, remounting an open dialog loses focus
    <Sheet
      open={group !== null}
      onClose={onClose}
      title={
        deleting ? "Eliminar grupo" : editing ? "Editar grupo" : "Nuevo grupo"
      }
      icon={
        deleting && (
          <span className="flex size-20 items-center justify-center rounded-full bg-danger/10 text-danger">
            <TrashIcon className="size-10" aria-hidden="true" />
          </span>
        )
      }
    >
      {deleting ? (
        <>
          <p className="text-center text-body text-balance text-muted">
            {count === 0
              ? `El grupo ${group.name} se eliminará.`
              : `Se eliminarán el grupo ${group.name} y ${count === 1 ? "su dispositivo" : `sus ${count} dispositivos`}. Dejarán de responder a la app y a tu voz, y para usarlos otra vez tendrás que vincularlos de nuevo.`}
          </p>
          <div className="mt-6 flex flex-col gap-2">
            <Button variant="danger" onClick={onDelete}>
              Eliminar
            </Button>
            {/* The dialog is already open so autoFocus works here */}
            <Button autoFocus onClick={() => setDeleting(false)}>
              Cancelar
            </Button>
          </div>
        </>
      ) : (
        <form onSubmit={save} className="flex flex-col">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={30}
            placeholder="Nombre del grupo"
            aria-label="Nombre del grupo"
            enterKeyHint="done"
            data-autofocus
            autoFocus
            className="mt-3 h-12 rounded-full border-3 border-transparent bg-canvas px-4 text-body outline-none focus:border-focus"
          />
          <div className="mt-6 flex flex-col gap-2">
            <Button type="submit" variant="primary">
              {editing ? "Guardar" : "Crear grupo"}
            </Button>
            <Button onClick={onClose}>Cancelar</Button>
          </div>
          {/* Home needs at least one group */}
          {editing && !last && (
            // Space alone sets it apart from Guardar and Cancelar
            <div className="mt-6">
              <Button
                variant="surface-danger"
                Icon={TrashIcon}
                onClick={() => setDeleting(true)}
              >
                Eliminar grupo
              </Button>
            </div>
          )}
        </form>
      )}
    </Sheet>
  );
}
