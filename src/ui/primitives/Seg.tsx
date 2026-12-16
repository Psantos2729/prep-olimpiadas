/** Botones de una sola opción (radios con forma de pastilla). */
export function Seg<T extends string | number | boolean>({ name, value, options, onChange }: {
  name: string; value: T | null; options: [T, string][]; onChange: (v: T) => void;
}) {
  return (
    <span className="seg" role="radiogroup">
      {options.map(([v, label]) => (
        <label key={String(v)}>
          <input type="radio" name={name} checked={value === v} onChange={() => onChange(v)} />
          {label}
        </label>
      ))}
    </span>
  );
}
