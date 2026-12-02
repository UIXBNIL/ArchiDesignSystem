import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from 'react';
import { Icon } from '../Icon';

export type DrawerPlacement = 'right' | 'left' | 'bottom';
export type DrawerSize = 'desktop' | 'mobile';
export type DrawerHeaderVariant = 'main' | 'child';

export interface DrawerProps {
  /** Controls visibility */
  open: boolean;
  /** Callback when closing the drawer */
  onClose: () => void;
  /** Sheet docking side: Side sheet (`right` / `left`) or Bottom sheet (`bottom`) */
  placement?: DrawerPlacement;
  /** Side sheet width preset matching Figma `sidesheets`: `desktop` (460px) or `mobile` (360px) */
  size?: DrawerSize;
  /** Figma `.drawer / header`: `main` (title + close) or `child` (back arrow + title + close) */
  headerVariant?: DrawerHeaderVariant;
  /** Drawer header title */
  title: ReactNode;
  /** Back button callback used when `headerVariant="child"` */
  onBack?: () => void;
  /** Drawer scrollable body content */
  children?: ReactNode;
  /** Optional pinned footer slot */
  footer?: ReactNode;
  /** Allow dismissing when clicking backdrop (default `true`) */
  closeOnBackdropClick?: boolean;
  /** Renders inline panel instead of native `<dialog>.showModal()` overlay */
  inline?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * Archi Foundation Drawer covering `sidesheets` (`desktop` 460px / `mobile` 360px)
 * and `bottomsheets` (`416×327` with drag handle) with `main` / `child` headers.
 */
export function Drawer({
  open,
  onClose,
  placement = 'right',
  size = 'desktop',
  headerVariant = 'main',
  title,
  onBack,
  children,
  footer,
  closeOnBackdropClick = true,
  inline = false,
  className = '',
  style,
}: DrawerProps) {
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

  const sizeClass = placement === 'bottom' ? '' : `archi-drawer--${size}`;
  const drawerContent = (
    <>
      {placement === 'bottom' ? <div className="archi-drawer__handle" aria-hidden="true" /> : null}

      <div className="archi-drawer__header">
        <div className="archi-drawer__header-left">
          {headerVariant === 'child' ? (
            <button
              type="button"
              className="archi-drawer__icon-btn"
              aria-label="Kembali"
              onClick={onBack}
            >
              <Icon name="arrow_back" variant="outlined" size={20} color="currentColor" />
            </button>
          ) : null}
          <h2 id={titleId} className="archi-drawer__title">
            {title}
          </h2>
        </div>

        <button
          type="button"
          className="archi-drawer__icon-btn"
          aria-label="Tutup panel"
          onClick={onClose}
        >
          <Icon name="close" variant="outlined" size={20} color="currentColor" />
        </button>
      </div>

      <div className="archi-drawer__body">{children}</div>

      {footer ? <div className="archi-drawer__footer">{footer}</div> : null}
    </>
  );

  if (inline) {
    if (!open) return null;
    return (
      <aside
        aria-labelledby={titleId}
        className={`archi-drawer archi-drawer--inline archi-drawer--${placement} ${sizeClass} ${className}`.trim()}
        style={style}
      >
        {drawerContent}
      </aside>
    );
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className={`archi-drawer archi-drawer--${placement} ${sizeClass} ${className}`.trim()}
      style={style}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (closeOnBackdropClick && event.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      {open ? drawerContent : null}
    </dialog>
  );
}
