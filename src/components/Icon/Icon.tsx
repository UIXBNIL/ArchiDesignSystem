import type { CSSProperties } from 'react';
import checkOutlined from '../../assets/icons/check-outlined.svg';
import checkRound from '../../assets/icons/check-round.svg';
import closeOutlined from '../../assets/icons/close-outlined.svg';
import closeRound from '../../assets/icons/close-round.svg';
import refreshOutlined from '../../assets/icons/refresh-outlined.svg';
import radioUncheckedOutlined from '../../assets/icons/radio-unchecked-outlined.svg';
import radioCheckedOutlined from '../../assets/icons/radio-checked-outlined.svg';
import checkBoxOutlined from '../../assets/icons/check-box-outlined.svg';
import infoRound from '../../assets/icons/info-round.svg';
import infoOutlined from '../../assets/icons/info-outlined.svg';
import errorOutlined from '../../assets/icons/error-outlined.svg';
import errorRound from '../../assets/icons/error-round.svg';
import notificationsOutlined from '../../assets/icons/notifications-outlined.svg';
import personOutlined from '../../assets/icons/person-outlined.svg';
import menuOutlined from '../../assets/icons/menu-outlined.svg';
import searchOutlined from '../../assets/icons/search-outlined.svg';
import homeOutlined from '../../assets/icons/home-outlined.svg';
import archiProfile from '../../assets/avatar/profile-icon.svg';
import archiNotification from '../../assets/banner/icon-notification-bold.svg';

export type IconVariant =
  | 'filled'
  | 'outlined'
  | 'round'
  | 'sharp'
  | 'two-tone';

export type IconSizeToken = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface IconProps {
  /**
   * Icon name matching Archi Foundation Figma Icon library (`202:1815`),
   * e.g. `check`, `close`, `refresh`, `info`, `error`, `notifications`, `person`,
   * or Archi custom icons `archi-profile`, `archi-notification`.
   */
  name: string;
  /** Material style variant from Figma `202:1815` (default: `outlined`) */
  variant?: IconVariant;
  /** Pixel size or Archi size token (`xs`=12, `sm`=16, `md`=20, `lg`=24, `xl`=32) */
  size?: number | IconSizeToken;
  /** CSS color value or Archi token (defaults to `currentColor`) */
  color?: string;
  /** Accessible label for meaningful icons; omit when icon is purely decorative */
  label?: string;
  className?: string;
  style?: CSSProperties;
}

const SIZE_MAP: Record<IconSizeToken, number> = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
};

/** Exact SVGs exported directly from Archi Foundation Figma (`202:1815` & component nodes) */
const CORE_FIGMA_ICONS: Record<string, string> = {
  'check:outlined': checkOutlined,
  'check:round': checkRound,
  'close:outlined': closeOutlined,
  'close:round': closeRound,
  'refresh:outlined': refreshOutlined,
  'radio_button_unchecked:outlined': radioUncheckedOutlined,
  'radio_button_checked:outlined': radioCheckedOutlined,
  'check_box:outlined': checkBoxOutlined,
  'info:round': infoRound,
  'info:outlined': infoOutlined,
  'error:outlined': errorOutlined,
  'error:round': errorRound,
  'notifications:outlined': notificationsOutlined,
  'person:outlined': personOutlined,
  'menu:outlined': menuOutlined,
  'search:outlined': searchOutlined,
  'home:outlined': homeOutlined,
  'archi-profile': archiProfile,
  'archi-notification': archiNotification,
};

let archiIconBaseUrl = '/icons/material';

/**
 * Configures the base URL used to resolve Material SVG icon assets when running
 * inside a host application (default: `/icons/material`).
 */
export function setArchiIconBaseUrl(baseUrl: string): void {
  archiIconBaseUrl = baseUrl.replace(/\/+$/, '');
}

/** Returns the active Material SVG icon base URL. */
export function getArchiIconBaseUrl(): string {
  return archiIconBaseUrl;
}

export function resolveIconSrc(name: string, variant: IconVariant): string {
  if (name === 'archi-profile' || name === 'archi-notification') {
    return CORE_FIGMA_ICONS[name];
  }
  const exactKey = `${name}:${variant}`;
  if (CORE_FIGMA_ICONS[exactKey]) {
    return CORE_FIGMA_ICONS[exactKey];
  }
  return `${archiIconBaseUrl}/${variant}/${name}.svg`;
}

/**
 * Archi Foundation Icon Component
 *
 * Supports all 2,122 icons across 18 categories and 5 styles (`filled`, `outlined`,
 * `round`, `sharp`, `two-tone`) from Archi Foundation Figma (`202:1815`), plus
 * Archi custom component icons (`archi-profile`, `archi-notification`).
 */
export function Icon({
  name,
  variant = 'outlined',
  size = 'lg',
  color = 'currentColor',
  label,
  className = '',
  style,
}: IconProps) {
  const px = typeof size === 'number' ? size : SIZE_MAP[size];
  const src = resolveIconSrc(name, variant);
  const safeSrc = src.replaceAll('"', '%22');
  const isArchiProfile = name === 'archi-profile';

  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-icon={name}
      data-variant={variant}
      className={`archi-icon inline-block shrink-0 align-middle ${className}`.trim()}
      style={{
        width: isArchiProfile ? `${Math.round(px * 0.8 * 100) / 100}px` : `${px}px`,
        height: `${px}px`,
        backgroundColor: color,
        maskImage: `url("${safeSrc}")`,
        WebkitMaskImage: `url("${safeSrc}")`,
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
        maskPosition: 'center',
        WebkitMaskPosition: 'center',
        ...style,
      }}
    />
  );
}

export default Icon;
