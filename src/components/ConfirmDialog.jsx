import { useRef, useEffect } from 'react';

export default function ConfirmDialog({ open, title, message, onConfirm, onCancel }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [open]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      onCancel();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClick={handleBackdropClick}
      onClose={onCancel}
      className="rounded-2xl border border-surface-lighter/50 bg-surface-light p-0 shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm max-w-md w-full"
      aria-labelledby="dialog-title"
      aria-describedby="dialog-message"
    >
      <div className="p-6">
        <h2 id="dialog-title" className="text-lg font-bold text-text-primary">
          {title}
        </h2>
        <p id="dialog-message" className="mt-2 text-sm text-text-secondary leading-relaxed">
          {message}
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="rounded-xl px-5 py-2.5 text-sm font-medium text-text-secondary bg-surface-lighter/50 transition-all duration-200 hover:bg-surface-lighter hover:text-text-primary"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="rounded-xl px-5 py-2.5 text-sm font-semibold text-white bg-primary transition-all duration-200 hover:bg-primary-dark hover:scale-105 active:scale-95"
          >
            Confirmar
          </button>
        </div>
      </div>
    </dialog>
  );
}
