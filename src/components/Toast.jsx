import { createPortal } from 'react-dom';

export function ToastContainer({ toasts }) {
  if (!toasts?.length) return null;
  return createPortal(
    <div className="toast-container" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          {t.message}
        </div>
      ))}
    </div>,
    document.body
  );
}
