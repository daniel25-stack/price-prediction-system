export default function ToggleButtonGroup({ options = [], selected, onChange }) {
  return (
    <div className="inline-flex items-center rounded-lg border border-border-default bg-white overflow-hidden">
      {options.map((opt, i) => {
        const isSelected = opt.value === selected;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={[
              'px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:z-10 focus:ring-2 focus:ring-inset focus:ring-primary',
              i > 0 ? 'border-l border-border-default' : '',
              isSelected
                ? 'bg-primary-light text-primary border-primary/20'
                : 'text-text-secondary hover:bg-gray-50 hover:text-text-primary',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
