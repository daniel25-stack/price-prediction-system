import { useEffect, useId, useRef } from 'react';
import Button from '../ui/Button';

export default function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  icon: Icon,
  title,
  body,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  confirmVariant = 'primary',
  cancelVariant = 'secondary',
}) {
  const panelRef = useRef(null);
  const titleId = useId();
  const bodyId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusable = panelRef.current?.querySelectorAll(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
    );
    focusable?.[0]?.focus();

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !panelRef.current) return;
      const candidates = panelRef.current.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      );
      if (!candidates.length) return;

      const first = candidates[0];
      const last = candidates[candidates.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={body ? bodyId : undefined}
        className="relative mx-4 flex w-full max-w-md flex-col items-center rounded-2xl bg-white p-8 text-center shadow-xl"
      >
        {Icon && (
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary-light">
            <Icon size={26} className="text-primary" />
          </div>
        )}

        {title && (
          <h2 id={titleId} className="mb-2 text-lg font-bold text-text-primary">
            {title}
          </h2>
        )}

        {body && (
          <p id={bodyId} className="mb-8 text-sm leading-relaxed text-text-secondary">
            {body}
          </p>
        )}

        <div className="flex w-full gap-3">
          <Button variant={cancelVariant} fullWidth onClick={onClose}>
            {cancelLabel}
          </Button>
          <Button variant={confirmVariant} fullWidth onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
