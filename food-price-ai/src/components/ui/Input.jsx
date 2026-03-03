export default function Input({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  helperText,
  error,
  disabled = false,
  className = '',
  id,
  ...props
}) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-text-primary">
          {label}
        </label>
      )}

      <div className="relative">
        {LeftIcon && (
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-text-muted">
            <LeftIcon size={16} />
          </span>
        )}

        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={[
            'w-full bg-white border rounded-lg py-3 text-sm transition',
            'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
            LeftIcon ? 'pl-10' : 'px-4',
            RightIcon ? 'pr-10' : 'px-4',
            LeftIcon && RightIcon ? 'pl-10 pr-10' : '',
            error ? 'border-danger' : 'border-border-default',
            disabled ? 'bg-gray-50 cursor-not-allowed text-text-muted' : '',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          {...props}
        />

        {RightIcon && (
          <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-text-muted">
            <RightIcon size={16} />
          </span>
        )}
      </div>

      {(helperText || error) && (
        <p className={`text-xs ${error ? 'text-danger' : 'text-text-secondary'}`}>
          {error || helperText}
        </p>
      )}
    </div>
  );
}
