import {
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type DragEvent,
  type ReactNode,
} from 'react';
import { Icon } from '../Icon';
import { FieldShell, type FieldState } from './FieldShell';

export interface FileUploadProps {
  /** Field label */
  label?: ReactNode;
  /** Optional hint text */
  optionalText?: string;
  /** Allow selecting/dropping multiple files */
  multiple?: boolean;
  /** Accepted MIME types or extensions (e.g. `.png,.jpg,.pdf`) */
  accept?: string;
  /** Helper caption under upload box */
  helperText?: ReactNode;
  /** Error/status message */
  statusMessage?: ReactNode;
  /** Field state (`default` or `error`) */
  state?: Extract<FieldState, 'default' | 'error'>;
  /** Disables drag-and-drop and click selection */
  disabled?: boolean;
  /** Controlled uploaded file list */
  files?: File[];
  /** Callback fired when selected files change */
  onFilesChange?: (files: File[]) => void;
  /** Additional wrapper CSS classes */
  className?: string;
  /** Inline CSS styles */
  style?: CSSProperties;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Archi Foundation File Upload dropzone matching Figma `file-uploader-default` & preview list.
 */
export function FileUpload({
  label,
  optionalText,
  multiple = false,
  accept,
  helperText,
  statusMessage,
  state = 'default',
  disabled = false,
  files: controlledFiles,
  onFilesChange,
  className = '',
  style,
}: FileUploadProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const isControlled = controlledFiles !== undefined;
  const [uncontrolledFiles, setUncontrolledFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);

  const activeFiles = isControlled ? controlledFiles : uncontrolledFiles;

  const commitFiles = (next: File[]) => {
    if (!isControlled) setUncontrolledFiles(next);
    onFilesChange?.(next);
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(event.currentTarget.files ?? []);
    if (picked.length === 0) return;
    commitFiles(multiple ? [...activeFiles, ...picked] : [picked[0]]);
    event.currentTarget.value = '';
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    if (disabled) return;
    const dropped = Array.from(event.dataTransfer.files ?? []);
    if (dropped.length === 0) return;
    commitFiles(multiple ? [...activeFiles, ...dropped] : [dropped[0]]);
  };

  return (
    <FieldShell
      inputId={inputId}
      label={label}
      optionalText={optionalText}
      helperText={helperText}
      helperId={`${inputId}-helper`}
      statusMessage={statusMessage}
      statusId={`${inputId}-status`}
      state={state}
      disabled={disabled}
      className={className}
    >
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        data-dragging={dragging ? 'true' : undefined}
        data-state={state}
        data-disabled={disabled ? 'true' : undefined}
        className="archi-file-dropzone"
        style={style}
      >
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          multiple={multiple}
          accept={accept}
          disabled={disabled}
          onChange={handleInputChange}
          className="visually-hidden"
        />

        <div className="flex flex-col items-center gap-1.5 text-center">
          <span className="inline-flex size-9 items-center justify-center rounded-full bg-[var(--archi-background-brand-muted)] text-[var(--archi-content-text-brand-strong)]">
            <Icon name="upload_file" variant="outlined" size={18} color="currentColor" />
          </span>
          <div className="text-xs text-[var(--archi-content-text-body)]">
            <button
              type="button"
              disabled={disabled}
              onClick={() => inputRef.current?.click()}
              className="cursor-pointer font-semibold text-[var(--archi-content-text-brand-strong)] underline-offset-2 hover:underline disabled:cursor-not-allowed disabled:text-[var(--archi-content-text-disable)]"
            >
              Pilih file
            </button>{' '}
            atau seret ke area ini
          </div>
          {accept && (
            <span className="text-[11px] text-[var(--archi-content-text-caption)]">
              Format didukung: {accept}
            </span>
          )}
        </div>
      </div>

      {activeFiles.length > 0 && (
        <ul className="mt-2 space-y-1.5">
          {activeFiles.map((file, idx) => (
            <li
              key={`${file.name}-${file.size}-${idx}`}
              className="flex items-center justify-between gap-2 rounded-[var(--archi-rounded-xl)] border border-[var(--archi-stroke-neutral)] bg-[var(--archi-background-default)] px-3 py-2 text-xs"
            >
              <span className="min-w-0 truncate font-medium text-[var(--archi-content-text-title)]">
                {file.name}{' '}
                <span className="font-normal text-[var(--archi-content-text-caption)]">
                  ({formatFileSize(file.size)})
                </span>
              </span>
              <button
                type="button"
                disabled={disabled}
                aria-label={`Hapus ${file.name}`}
                onClick={() => commitFiles(activeFiles.filter((_, i) => i !== idx))}
                className="inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--archi-content-icon-body)] hover:bg-[var(--archi-background-neutral-fainted)]"
              >
                <Icon name="close" variant="outlined" size={14} color="currentColor" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </FieldShell>
  );
}
