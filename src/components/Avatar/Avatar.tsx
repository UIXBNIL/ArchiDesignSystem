import { useState, type CSSProperties } from 'react';
import { Icon } from '../Icon';

export type FormalAvatarSize = 'xl' | 'lg' | 'md' | 'sm' | 'xs';
export type FormalAvatarShape = 'circle' | 'square' | 'landscape';
export type CasualAvatarSize = 96 | 80 | 64 | 56 | 48 | 40 | 32 | 24;
export type CasualAvatarType = 'photo' | 'default';

export interface BaseAvatarProps {
  /** Image source URL for photo avatars */
  src?: string;
  /** Accessible alternative text describing the person/profile. Leave empty if purely decorative. */
  alt?: string;
  /** Optional additional CSS classes */
  className?: string;
  /** Optional inline CSS styles */
  style?: CSSProperties;
}

export interface FormalAvatarProps extends BaseAvatarProps {
  /** Archi Foundation avatar style: "formal" */
  variant?: 'formal';
  /** Formal size tier: xl (48px) down to xs (16px) */
  size?: FormalAvatarSize;
  /** Formal shape variant: circle, square, or landscape (7:4) */
  shape?: FormalAvatarShape;
  /** Online indicator is only supported on casual avatars */
  online?: never;
  /** Photo vs default profile icon is for casual avatars */
  type?: never;
}

export interface CasualAvatarProps extends BaseAvatarProps {
  /** Archi Foundation avatar style: "casual" */
  variant: 'casual';
  /** Casual numbered size tier in px (96 down to 24) */
  size?: CasualAvatarSize;
  /** Casual visual type: photo or default brand-600 profile icon */
  type?: CasualAvatarType;
  /**
   * Online status green indicator.
   * Per Archi Foundation Behavior #01: disabled (false) by default;
   * only enable when the product explicitly supports online presence.
   */
  online?: boolean;
}

export type AvatarProps = FormalAvatarProps | CasualAvatarProps;

const FORMAL_SIZE_MAP: Record<FormalAvatarSize, number> = {
  xl: 48,
  lg: 32,
  md: 24,
  sm: 20,
  xs: 16,
};

interface CasualDotSpec {
  size: number;
  strokeWidth: number;
}

const CASUAL_DOT_MAP: Record<CasualAvatarSize, CasualDotSpec> = {
  96: { size: 24, strokeWidth: 3 },
  80: { size: 20, strokeWidth: 3 },
  64: { size: 16, strokeWidth: 2.5 },
  56: { size: 14, strokeWidth: 2.5 },
  48: { size: 12, strokeWidth: 2 },
  40: { size: 10, strokeWidth: 2 },
  32: { size: 8, strokeWidth: 1.5 },
  24: { size: 6, strokeWidth: 1 },
};

/**
 * Archi Foundation Avatar Component (v1.0)
 *
 * Supports two primary styles from the Archi Foundation Design System:
 * - `formal`: xl–xs sizes with `circle`, `square`, or `landscape` (7:4) shapes and 1px white border.
 * - `casual`: 96–24px numbered tiers with `photo` or `default` brand icon, plus optional `online` indicator.
 */
export function Avatar(props: AvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const { src, alt = '', className = '', style } = props;

  if (props.variant === 'casual') {
    const size: CasualAvatarSize = props.size ?? 48;
    const resolvedType: CasualAvatarType =
      props.type === 'default' || !src || imgFailed ? 'default' : 'photo';
    const online = props.online ?? false;
    const dotSpec = CASUAL_DOT_MAP[size];
    const isSmallIcon = size <= 32;

    return (
      <span
        className={`archi-avatar-casual relative inline-flex shrink-0 select-none items-center justify-center ${className}`.trim()}
        style={{
          width: `${size}px`,
          height: `${size}px`,
          ...style,
        }}
        data-variant="casual"
        data-size={size}
        data-type={resolvedType}
        data-online={online ? 'true' : 'false'}
      >
        {resolvedType === 'photo' && src ? (
          <img
            src={src}
            alt={alt}
            onError={() => setImgFailed(true)}
            className="archi-avatar-frame block size-full object-cover"
            style={{
              borderRadius: 'var(--archi-rounded-full)',
            }}
          />
        ) : (
          <span
            className="archi-avatar-frame relative flex size-full items-center justify-center overflow-hidden"
            style={{
              borderRadius: 'var(--archi-rounded-full)',
              backgroundColor: 'var(--archi-color-brand-600)',
            }}
            role={alt ? 'img' : undefined}
            aria-label={alt || undefined}
            aria-hidden={alt ? undefined : true}
          >
            <span
              className="relative block"
              style={{
                width: isSmallIcon ? '44.44%' : '33.33%',
                height: isSmallIcon ? '55.56%' : '41.67%',
              }}
            >
              <Icon
                name="archi-profile"
                color="#1e1e1e"
                style={{ width: '100%', height: '100%' }}
              />
            </span>
          </span>
        )}

        {online && (
          <span
            className="archi-avatar-dot absolute bottom-0 right-0 box-border block"
            style={{
              width: `${dotSpec.size}px`,
              height: `${dotSpec.size}px`,
              borderRadius: 'var(--archi-rounded-full)',
              backgroundColor: 'var(--archi-background-positive-strong)',
              borderStyle: 'solid',
              borderWidth: `${dotSpec.strokeWidth}px`,
              borderColor: 'var(--archi-background-default)',
            }}
          >
            <span className="visually-hidden">Online</span>
          </span>
        )}
      </span>
    );
  }

  // Formal variant (default)
  const sizeKey: FormalAvatarSize = props.size ?? 'xl';
  const shape: FormalAvatarShape = props.shape ?? 'circle';
  const widthPx = FORMAL_SIZE_MAP[sizeKey];
  const heightPx =
    shape === 'landscape' ? Number(((widthPx * 4) / 7).toFixed(3)) : widthPx;
  const borderRadius =
    shape === 'circle'
      ? 'var(--archi-rounded-full)'
      : 'var(--archi-rounded-l)';

  return (
    <span
      className={`archi-avatar-formal archi-avatar-frame relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden border border-solid ${className}`.trim()}
      style={{
        width: `${widthPx}px`,
        height: `${heightPx}px`,
        borderRadius,
        borderColor: 'var(--archi-color-base-white)',
        backgroundColor: 'var(--archi-background-neutral-muted)',
        ...style,
      }}
      data-variant="formal"
      data-size={sizeKey}
      data-shape={shape}
    >
      {src && !imgFailed ? (
        <img
          src={src}
          alt={alt}
          onError={() => setImgFailed(true)}
          className="block size-full object-cover"
        />
      ) : (
        <span
          className="flex size-full items-center justify-center"
          style={{ backgroundColor: 'var(--archi-color-brand-600)' }}
          role={alt ? 'img' : undefined}
          aria-label={alt || undefined}
          aria-hidden={alt ? undefined : true}
        >
          <Icon
            name="archi-profile"
            color="#1e1e1e"
            style={{ width: '40%', height: '50%' }}
          />
        </span>
      )}
    </span>
  );
}

export default Avatar;
