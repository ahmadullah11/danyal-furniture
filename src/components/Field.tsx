type Props = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
  type?: "text" | "tel";
  autoComplete?: string;
  rows?: number;
  placeholder?: string;
};

export function Field({ id, label, value, onChange, error, hint, type = "text", autoComplete, rows, placeholder }: Props) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  const shared = {
    id,
    value,
    placeholder,
    className: "field",
    "aria-invalid": Boolean(error),
    "aria-describedby": describedBy,
  };
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold">
        {label}
      </label>
      {rows ? (
        <textarea {...shared} rows={rows} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input {...shared} type={type} autoComplete={autoComplete} onChange={(e) => onChange(e.target.value)} />
      )}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-[0.95rem] font-medium text-[#b3261e]">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1.5 text-[0.95rem] text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

export function Stepper({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="inline-flex items-center rounded-full border-[1.5px] border-[#9db5ad]">
      <button
        type="button"
        aria-label="One fewer"
        disabled={value <= 1}
        onClick={() => onChange(Math.max(1, value - 1))}
        className="grid size-11 place-items-center rounded-full text-xl text-brand hover:bg-tint disabled:cursor-not-allowed disabled:opacity-35"
      >
        −
      </button>
      <span aria-live="polite" className="min-w-8 text-center font-semibold tabular-nums">
        {value}
      </span>
      <button
        type="button"
        aria-label="One more"
        disabled={value >= 99}
        onClick={() => onChange(Math.min(99, value + 1))}
        className="grid size-11 place-items-center rounded-full text-xl text-brand hover:bg-tint disabled:cursor-not-allowed disabled:opacity-35"
      >
        +
      </button>
    </div>
  );
}
