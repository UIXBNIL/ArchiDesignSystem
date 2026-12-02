import { useState, type CSSProperties, type ImgHTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../Icon';

export type ThumbnailVariant = 'square' | 'landscape' | 'circle';
export type ThumbnailSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ThumbnailProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'className' | 'style'> {
  /** Frame geometry matching Figma `thumbnail` (`square`, `landscape`, `circle`) */
  variant?: ThumbnailVariant;
  /** Size tier (`md` = Figma `32×32` square/circle & `56×32` landscape) */
  size?: ThumbnailSize;
  /** Optional fallback node displayed when `src` is missing or fails to load */
  fallback?: ReactNode;
  /** Optional wrapper CSS classes */
  className?: string;
  /** Inline styles on the thumbnail frame */
  style?: CSSProperties;
}

const THUMBNAIL_DIMS: Record<ThumbnailSize, { height: number; squareWidth: number; landscapeWidth: number; iconSize: number }> = {
  sm: { height: 24, squareWidth: 24, landscapeWidth: 42, iconSize: 14 },
  md: { height: 32, squareWidth: 32, landscapeWidth: 56, iconSize: 16 },
  lg: { height: 48, squareWidth: 48, landscapeWidth: 84, iconSize: 22 },
  xl: { height: 64, squareWidth: 64, landscapeWidth: 112, iconSize: 26 },
};

/**
 * Archi Foundation Thumbnail rendering `square`, `landscape`, and `circle` media previews
 * with Figma proportions and accessible broken-image fallback.
 */
export function Thumbnail({
  variant = 'square',
  size = 'md',
  src,
  alt = '',
  fallback,
  className = '',
  style,
  onError,
  ...rest
}: ThumbnailProps) {
  const [errored, setErrored] = useState(false);
  const dim = THUMBNAIL_DIMS[size];
  const width = variant === 'landscape' ? dim.landscapeWidth : dim.squareWidth;
  const radius =
    variant === 'circle'
      ? 'var(--archi-rounded-full)'
      : size === 'sm'
        ? 'var(--archi-rounded-md)'
        : 'var(--archi-rounded-xl)';

  const showFallback = !src || errored;

  return (
    <span
      data-variant={variant}
      data-size={size}
      className={`archi-thumbnail ${className}`.trim()}
      style={{
        width: `${width}px`,
        height: `${dim.height}px`,
        borderRadius: radius,
        ...style,
      }}
    >
      {showFallback ? (
        fallback ?? (
          <Icon
            name={errored ? 'broken_image' : 'image'}
            variant="outlined"
            size={dim.iconSize}
            color="currentColor"
            label={alt || 'Thumbnail placeholder'}
          />
        )
      ) : (
        <img
          {...rest}
          src={src}
          alt={alt}
          onError={(e) => {
            setErrored(true);
            onError?.(e);
          }}
          className="h-full w-full object-cover"
        />
      )}
    </span>
  );
}
