// Field for a sheet, on focus it takes the sheet's color and a light border
export default function TextInput(props) {
  return (
    <input
      maxLength={30}
      enterKeyHint="done"
      {...props}
      className="mt-3 h-12 rounded-full border-3 border-transparent bg-canvas px-4 text-body transition-colors outline-none focus:border-focus focus:bg-surface"
    />
  );
}
