export default function Checkbox({ label, checked, onChange, disabled = false, id, className = '' }) {
  return (
    <label
      htmlFor={id}
      className={`inline-flex items-center gap-2.5 cursor-pointer select-none ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="w-4 h-4 rounded border-border-default text-primary focus:ring-primary focus:ring-2 cursor-pointer"
      />
      {label && <span className="text-sm text-text-primary">{label}</span>}
    </label>
  );
}
