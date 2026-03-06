import type { ReactNode } from "react";

type SimplePopoverProps = {
  open: boolean;
  title: string;
  submitLabel: string;
  onClose: () => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  children: ReactNode;
};

const SimplePopover = ({
  open,
  title,
  submitLabel,
  onClose,
  onSubmit,
  children,
}: SimplePopoverProps) => {
  if (!open) {
    return null;
  }

  return (
    <div className="popover-backdrop" role="dialog" aria-modal="true" aria-label={title}>
      <div className="popover-card" onClick={(event) => event.stopPropagation()}>
        <div className="popover-header">
          <h3>{title}</h3>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <form className="popover-form" onSubmit={onSubmit}>
          {children}

          <div className="popover-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {submitLabel}
            </button>
          </div>
        </form>
      </div>

      <style>{`
        .popover-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(45, 27, 14, 0.35);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: var(--space-4);
          z-index: 1400;
        }

        .popover-card {
          width: min(560px, 100%);
          background: var(--color-bg-modal);
          border-radius: var(--radius-lg);
          border: var(--border-subtle);
          box-shadow: var(--shadow-card);
          padding: var(--space-5);
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .popover-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-2);
        }

        .popover-header h3 {
          margin: 0;
          font-size: 1.2rem;
        }

        .close-btn {
          border: var(--border-subtle);
          border-radius: var(--radius-md);
          width: 32px;
          height: 32px;
          background: var(--color-bg-page);
          cursor: pointer;
          font-size: 1.2rem;
          line-height: 1;
          color: var(--color-text-heading);
        }

        .popover-form {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .popover-actions {
          display: flex;
          justify-content: flex-end;
          gap: var(--space-3);
        }
      `}</style>
    </div>
  );
};

export default SimplePopover;
