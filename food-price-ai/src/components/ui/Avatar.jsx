const sizes = {
  sm: 'w-8 h-8 text-xs',   // 32px
  md: 'w-10 h-10 text-sm', // 40px
  lg: 'w-12 h-12 text-base', // 48px
};

export default function Avatar({
  src,
  alt = 'Profile avatar',
  initials,
  size = 'md',
  bordered = false,
  className = '',
}) {
  return (
    <div
      className={[
        sizes[size],
        'rounded-full flex items-center justify-center overflow-hidden flex-shrink-0',
        src ? '' : 'bg-primary text-white font-semibold',
        bordered ? 'ring-2 ring-primary ring-offset-1' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}
