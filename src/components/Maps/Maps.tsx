import { useState, type CSSProperties, type ReactNode } from 'react';
import { Icon } from '../Icon';

export type MapType = 'default' | 'satellite';

export interface MapMarker {
  /** Stable identifier */
  id: string;
  /** Pin label */
  label: string;
  /** Horizontal position percentage inside interactive map canvas (0-100) */
  xPercent: number;
  /** Vertical position percentage inside interactive map canvas (0-100) */
  yPercent: number;
  /** Optional subtitle / address displayed in map footer */
  address?: string;
}

export interface MapsProps {
  /** Controlled map layer type (`default` or `satellite`) */
  mapType?: MapType;
  /** Initial uncontrolled map layer type */
  defaultMapType?: MapType;
  /** Map type change callback */
  onMapTypeChange?: (type: MapType) => void;
  /** Controlled zoom level (range 10..20) */
  zoom?: number;
  /** Initial zoom level */
  defaultZoom?: number;
  /** Zoom change callback */
  onZoomChange?: (zoom: number) => void;
  /** Interactive location pin markers */
  markers?: MapMarker[];
  /** Controlled active marker id */
  selectedMarkerId?: string;
  /** Marker click callback */
  onMarkerSelect?: (marker: MapMarker) => void;
  /** Current location reset callback */
  onLocate?: () => void;
  /** Coordinates caption shown in bottom bar */
  coordinatesText?: string;
  /** Container width */
  width?: number | string;
  /** Container height (minimum `300px` matching Figma) */
  height?: number | string;
  /** Optional external map SDK canvas rendered behind Archi map controls */
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * Archi Foundation Maps container (`min 300×300`) with `.Controls / Map Type` switcher,
 * `.Controls / Zoom Controls` (`+`/`-`), current-location action, and pinlet markers.
 */
export function Maps({
  mapType,
  defaultMapType = 'default',
  onMapTypeChange,
  zoom,
  defaultZoom = 14,
  onZoomChange,
  markers = [],
  selectedMarkerId,
  onMarkerSelect,
  onLocate,
  coordinatesText = '-6.2088, 106.8456',
  width = '100%',
  height = 360,
  children,
  className = '',
  style,
}: MapsProps) {
  const [uncontrolledType, setUncontrolledType] = useState<MapType>(defaultMapType);
  const currentType = mapType ?? uncontrolledType;

  const [uncontrolledZoom, setUncontrolledZoom] = useState(defaultZoom);
  const currentZoom = zoom ?? uncontrolledZoom;

  const [uncontrolledMarkerId, setUncontrolledMarkerId] = useState<string | undefined>(
    markers[0]?.id,
  );
  const activeMarkerId = selectedMarkerId ?? uncontrolledMarkerId;
  const activeMarker = markers.find((m) => m.id === activeMarkerId);

  const handleTypeChange = (next: MapType) => {
    if (mapType === undefined) setUncontrolledType(next);
    onMapTypeChange?.(next);
  };

  const handleZoom = (delta: number) => {
    const next = Math.min(20, Math.max(10, currentZoom + delta));
    if (zoom === undefined) setUncontrolledZoom(next);
    onZoomChange?.(next);
  };

  const scaleFactor = 1 + (currentZoom - 14) * 0.08;

  return (
    <div
      className={`archi-map ${currentType === 'satellite' ? 'archi-map--satellite' : ''} ${className}`.trim()}
      style={{ width, height, ...style }}
      role="region"
      aria-label="Peta interaktif Archi"
    >
      <div className="archi-map__type-switch" role="group" aria-label="Tipe peta">
        <button
          type="button"
          className="archi-map__type-btn"
          aria-pressed={currentType === 'default'}
          onClick={() => handleTypeChange('default')}
        >
          Default
        </button>
        <button
          type="button"
          className="archi-map__type-btn"
          aria-pressed={currentType === 'satellite'}
          onClick={() => handleTypeChange('satellite')}
        >
          Satelit
        </button>
      </div>

      <div className="archi-map__controls-right">
        <div className="archi-map__zoom" role="group" aria-label="Kontrol zoom peta">
          <button
            type="button"
            className="archi-map__zoom-btn"
            aria-label="Perbesar peta"
            onClick={() => handleZoom(1)}
          >
            <Icon name="add" variant="outlined" size={16} color="currentColor" />
          </button>
          <button
            type="button"
            className="archi-map__zoom-btn"
            aria-label="Perkecil peta"
            onClick={() => handleZoom(-1)}
          >
            <Icon name="remove" variant="outlined" size={16} color="currentColor" />
          </button>
        </div>

        <button
          type="button"
          className="archi-map__locate-btn"
          aria-label="Pusatkan ke lokasi saya"
          onClick={onLocate}
        >
          <Icon name="my_location" variant="outlined" size={16} color="currentColor" />
        </button>
      </div>

      <div className="archi-map__canvas">
        {children ?? (
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 600 360"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            style={{
              transform: `scale(${scaleFactor})`,
              transformOrigin: 'center center',
              transition: 'transform 180ms ease',
            }}
          >
            <rect
              width="600"
              height="360"
              fill={currentType === 'satellite' ? '#1e353d' : '#eef5f7'}
            />
            {/* Urban blocks */}
            <rect
              x="40"
              y="32"
              width="120"
              height="90"
              rx="8"
              fill={currentType === 'satellite' ? '#27444f' : '#dde9ed'}
            />
            <rect
              x="210"
              y="38"
              width="150"
              height="82"
              rx="8"
              fill={currentType === 'satellite' ? '#2c4c57' : '#d5e6eb'}
            />
            <rect
              x="410"
              y="26"
              width="145"
              height="105"
              rx="8"
              fill={currentType === 'satellite' ? '#24414b' : '#dfecef'}
            />
            <rect
              x="60"
              y="175"
              width="140"
              height="110"
              rx="8"
              fill={currentType === 'satellite' ? '#24414b' : '#d8ebe8'}
            />
            <rect
              x="250"
              y="170"
              width="170"
              height="120"
              rx="8"
              fill={currentType === 'satellite' ? '#2a4a55' : '#e2ecef'}
            />
            {/* Roads */}
            <path
              d="M0 148 H600 M188 0 V360 M392 0 V360 M0 315 Q300 280 600 305"
              stroke={currentType === 'satellite' ? '#4f717d' : '#ffffff'}
              strokeWidth="12"
              fill="none"
            />
            <path
              d="M0 148 H600"
              stroke={currentType === 'satellite' ? '#70b7c7' : '#00a1c2'}
              strokeWidth="2"
              strokeDasharray="6 6"
              fill="none"
              opacity="0.55"
            />
          </svg>
        )}

        {markers.map((marker) => {
          const isSelected = marker.id === activeMarkerId;
          return (
            <button
              key={marker.id}
              type="button"
              className="archi-map__pin"
              style={{ left: `${marker.xPercent}%`, top: `${marker.yPercent}%` }}
              aria-pressed={isSelected}
              onClick={() => {
                if (selectedMarkerId === undefined) setUncontrolledMarkerId(marker.id);
                onMarkerSelect?.(marker);
              }}
            >
              <Icon
                name="location_on"
                variant="outlined"
                size={28}
                color={isSelected ? '#00a1c2' : '#d41b6d'}
              />
              <span className="archi-map__pin-tag">{marker.label}</span>
            </button>
          );
        })}
      </div>

      <div className="archi-map__footer">
        <span>
          {activeMarker
            ? `${activeMarker.label}${activeMarker.address ? ` — ${activeMarker.address}` : ''}`
            : coordinatesText}
        </span>
        <span style={{ fontWeight: 600 }}>Zoom {currentZoom}x</span>
      </div>
    </div>
  );
}
