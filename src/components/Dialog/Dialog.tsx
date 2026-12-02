import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from 'react';
import { Icon } from '../Icon';

export type DialogSize = 'small' | 'medium' | 'large';

export interface DialogProps {
  /** Controls visibility when rendered as modal `<dialog>` */
  open: boolean;
  /** Callback when the user requests closing via Close button, Esc, or backdrop */
  onClose: () => void;
  /** Figma `dialogs` width preset: `small` (362px), `medium` (742px), `large` (1120px) */
  size?: DialogSize;
  /** Dialog heading displayed in header and wired to `aria-labelledby` */
  title: ReactNode;
  /** Optional subtitle below heading */
  description?: ReactNode;
  /** Dialog body content */
  children?: ReactNode;
  /** Action bar buttons rendered in footer */
  actions?: ReactNode;
  /** Figma `.dialog / actions-bar`: `false` right-aligned, `true` centered */
  actionsCenter?: boolean;
  /** Allow dismissing on backdrop click (default `true`) */
  closeOnBackdropClick?: boolean;
  /** Allow dismissing with Escape key (default `true`) */
  closeOnEscape?: boolean;
  /** Accessible close button label */
  closeLabel?: string;
  /** Renders inline card preview instead of top-layer modal (`showModal()`) — useful in static docs */
  inline?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * Archi Foundation Dialog (`small` 362px / `medium` 742px / `large` 1120px)
 * backed by native `<dialog>` `showModal()` top-layer semantics with `overscroll-behavior: contain`.
 */
export function Dialog({
  open,
  onClose,
  size = 'small',
  title,
  description,
  children,
  actions,
  actionsCenter = false,
  closeOnBackdropClick = true,
  closeOnEscape = true,
  closeLabel = 'Tutup dialog',
  inline = false,
  className = '',
  style,
}: DialogProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (inline) return;
    const dialogEl = dialogRef.current;
    if (!dialogEl) return;

    if (open && !dialogEl.open) {
      dialogEl.showModal();
    } else if (!open && dialogEl.open) {
      dialogEl.close();
    }
  }, [open, inline]);

  const content = (
    <>
      <div className="archi-dialog__header">
        <div>
          <h2 id={titleId} className="archi-dialog__title">
            {title}
          </h2>
          {description ? (
            <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--archi-content-text-body)' }}>
              {description}
            </p>
          ) : null}
        </div>

        <button
          type="button"
          className="archi-dialog__close"
          aria-label={closeLabel}
          onClick={onClose}
        >
          <Icon name="close" variant="outlined" size={20} color="currentColor" />
        </button>
      </div>

      {children ? <div className="archi-dialog__body">{children}</div> : null}

      {actions ? (
        <div
          className={`archi-dialog__actions ${actionsCenter ? 'archi-dialog__actions--center' : ''}`.trim()}
        >
          {actions}
        </div>
      ) : null}
    </>
  );

  if (inline) {
    if (!open) return null;
    return (
      <section
        role="dialog"
        aria-modal="false"
        aria-labelledby={titleId}
        className={`archi-dialog archi-dialog--inline archi-dialog--${size} ${className}`.trim()}
        style={style}
      >
        {content}
      </section>
    );
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className={`archi-dialog archi-dialog--${size} ${className}`.trim()}
      style={style}
      onCancel={(event) => {
        if (!closeOnEscape) {
          event.preventDefault();
          return;
        }
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (closeOnBackdropClick && event.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      {open ? content : null}
    </dialog>
  );
}
