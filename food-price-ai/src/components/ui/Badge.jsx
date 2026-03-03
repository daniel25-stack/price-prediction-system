const config = {
  blue: {
    filled: 'bg-primary text-white',
    outlined: 'bg-white border border-primary text-primary',
  },
  green: {
    filled: 'bg-success text-white',
    outlined: 'bg-white border border-success text-success',
  },
  grey: {
    filled: 'bg-text-secondary text-white',
    outlined: 'bg-white border border-border-default text-text-secondary',
  },
};

export default function Badge({ children, variant = 'blue', outlined = false, className = '' }) {
  const styles = config[variant] ?? config.blue;
  return (
    <span
      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
        outlined ? styles.outlined : styles.filled
      } ${className}`}
    >
      {children}
    </span>
  );
}
