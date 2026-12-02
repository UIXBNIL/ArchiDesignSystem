import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { Icon } from '../Icon';

export interface BannerCarouselSlide {
  /** Stable identifier for the slide */
  id: string;
  /** Headline or accessible slide label */
  title: string;
  /** Optional supporting copy shown on banner slides without custom `content` */
  description?: string;
  /** Optional banner image URL */
  imageSrc?: string;
  /** Accessible alt text for `imageSrc` (defaults to `title`) */
  imageAlt?: string;
  /** Optional eyebrow pill label */
  eyebrow?: string;
  /** Optional link URL making the slide CTA or banner actionable */
  href?: string;
  /** Optional CTA button label rendered inside the default promo banner */
  actionLabel?: string;
  /** Callback invoked when the slide CTA / banner is clicked */
  onActionClick?: () => void;
  /** Custom CSS background color or gradient when no `imageSrc` is supplied */
  background?: string;
  /** Custom slide markup overriding the built-in banner card */
  content?: ReactNode;
}

export interface BannerCarouselProps {
  /** Ordered list of banner slides */
  slides: BannerCarouselSlide[];
  /** Initial active slide index (uncontrolled) */
  defaultIndex?: number;
  /** Controlled active slide index */
  activeIndex?: number;
  /** Figma variant `Center=True` (`true` peeks adjacent slides) vs `Center=False` (`false`) */
  center?: boolean;
  /** Slide viewport height in px or CSS length (defaults to Figma `236px`) */
  height?: number | string;
  /** Display previous/next navigation arrow buttons (default `true`) */
  showArrows?: boolean;
  /** Display pagination dot indicators below the track (default `true`) */
  showIndicators?: boolean;
  /** Loop navigation from last slide back to first and vice versa (default `true`) */
  loop?: boolean;
  /** Automatically advance slides periodically (pauses on hover, focus, or reduced-motion) */
  autoPlay?: boolean;
  /** Interval in ms when `autoPlay` is active (default `5000`) */
  autoPlayInterval?: number;
  /** Callback fired when active slide changes */
  onSlideChange?: (index: number) => void;
  /** Accessible name for the carousel landmark */
  ariaLabel?: string;
  /** Additional wrapper CSS classes */
  className?: string;
  /** Inline wrapper CSS styles */
  style?: CSSProperties;
}

const DEFAULT_SLIDE_GRADIENTS = [
  'linear-gradient(135deg, var(--archi-color-brand-700) 0%, var(--archi-color-brand-500) 100%)',
  'linear-gradient(135deg, var(--archi-color-accent-systems-800) 0%, var(--archi-color-brand-600) 100%)',
  'linear-gradient(135deg, var(--archi-color-neutral-900) 0%, var(--archi-color-brand-800) 100%)',
];

function computeSlideTargetLeft(
  track: HTMLDivElement,
  slideEl: HTMLElement,
  center: boolean,
): number {
  if (!center) return slideEl.offsetLeft;
  return slideEl.offsetLeft - (track.clientWidth - slideEl.clientWidth) / 2;
}

function findNearestSlideIndex(
  track: HTMLDivElement,
  slideNodes: HTMLElement[],
  center: boolean,
): number {
  const scrollCenter = track.scrollLeft + (center ? track.clientWidth / 2 : 0);
  let bestIdx = 0;
  let bestDist = Number.POSITIVE_INFINITY;

  slideNodes.forEach((node, idx) => {
    const anchor = center ? node.offsetLeft + node.clientWidth / 2 : node.offsetLeft;
    const dist = Math.abs(anchor - scrollCenter);
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = idx;
    }
  });

  return bestIdx;
}

/**
 * Archi Foundation Banner Carousel using native horizontal scroll-snap (`Center=True|False`),
 * WCAG 2.5.8 24px+ indicator targets, live polite slide announcements, and autoplay pause-on-hover/focus.
 */
export function BannerCarousel({
  slides,
  defaultIndex = 0,
  activeIndex: controlledIndex,
  center = false,
  height = 236,
  showArrows = true,
  showIndicators = true,
  loop = true,
  autoPlay = false,
  autoPlayInterval = 5000,
  onSlideChange,
  ariaLabel = 'Banner Carousel',
  className = '',
  style,
}: BannerCarouselProps) {
  const isControlled = controlledIndex !== undefined;
  const clampedDefault = Math.max(0, Math.min(defaultIndex, Math.max(0, slides.length - 1)));
  const [uncontrolledIndex, setUncontrolledIndex] = useState(clampedDefault);
  const currentIndex = isControlled
    ? Math.max(0, Math.min(controlledIndex, Math.max(0, slides.length - 1)))
    : uncontrolledIndex;

  const [announcement, setAnnouncement] = useState('');
  const [userPaused, setUserPaused] = useState(false);
  const [hoverOrFocusPaused, setHoverOrFocusPaused] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const prevBtnRef = useRef<HTMLButtonElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);
  const pendingTargetRef = useRef<number | null>(null);
  const lastSettledRef = useRef<number>(currentIndex);
  const scrollRafRef = useRef<number | null>(null);
  const scrollDebounceRef = useRef<number | null>(null);

  const slideCount = slides.length;
  const canLoop = loop && slideCount >= 2;
  const resolvedHeight = typeof height === 'number' ? `${height}px` : height;

  const commitIndex = useCallback(
    (nextIdx: number, announce: boolean) => {
      if (!isControlled) setUncontrolledIndex(nextIdx);
      if (nextIdx !== currentIndex) {
        onSlideChange?.(nextIdx);
      }
      if (announce && nextIdx !== lastSettledRef.current) {
        lastSettledRef.current = nextIdx;
        setAnnouncement(`Slide ${nextIdx + 1} dari ${slideCount}`);
      } else if (nextIdx !== lastSettledRef.current) {
        lastSettledRef.current = nextIdx;
      }
    },
    [currentIndex, isControlled, onSlideChange, slideCount],
  );

  const scrollToSlide = useCallback(
    (rawTargetIdx: number, sourceControl?: 'prev' | 'next') => {
      if (slideCount === 0) return;

      const targetIdx = canLoop
        ? (rawTargetIdx + slideCount) % slideCount
        : Math.max(0, Math.min(slideCount - 1, rawTargetIdx));

      // Redirect focus cleanly before a non-looping boundary button disables
      if (!canLoop) {
        if (sourceControl === 'prev' && targetIdx === 0 && document.activeElement === prevBtnRef.current) {
          nextBtnRef.current?.focus();
        } else if (
          sourceControl === 'next' &&
          targetIdx === slideCount - 1 &&
          document.activeElement === nextBtnRef.current
        ) {
          prevBtnRef.current?.focus();
        }
      }

      const track = trackRef.current;
      if (!track) {
        commitIndex(targetIdx, true);
        return;
      }

      const slideNodes = Array.from(
        track.querySelectorAll<HTMLElement>('[data-carousel-slide="true"]'),
      );
      const targetNode = slideNodes[targetIdx];
      if (!targetNode) return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      pendingTargetRef.current = targetIdx;
      commitIndex(targetIdx, prefersReducedMotion);

      track.scrollTo({
        left: computeSlideTargetLeft(track, targetNode, center),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });

      if (prefersReducedMotion) {
        pendingTargetRef.current = null;
      }
    },
    [canLoop, center, commitIndex, slideCount],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track || slideCount === 0) return;

    const slideNodes = Array.from(
      track.querySelectorAll<HTMLElement>('[data-carousel-slide="true"]'),
    );
    const initialNode = slideNodes[currentIndex];
    if (initialNode && pendingTargetRef.current === null) {
      track.scrollLeft = computeSlideTargetLeft(track, initialNode, center);
    }
    // Sync only on mount or controlled index / center prop shift
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [controlledIndex, center, slideCount]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || slideCount === 0) return;

    const handleSettle = () => {
      const slideNodes = Array.from(
        track.querySelectorAll<HTMLElement>('[data-carousel-slide="true"]'),
      );
      const settledIdx =
        pendingTargetRef.current ?? findNearestSlideIndex(track, slideNodes, center);
      pendingTargetRef.current = null;
      commitIndex(settledIdx, true);
    };

    const supportsScrollEnd = 'onscrollend' in window;

    const handleScroll = () => {
      if (pendingTargetRef.current !== null) {
        if (!supportsScrollEnd) {
          if (scrollDebounceRef.current) window.clearTimeout(scrollDebounceRef.current);
          scrollDebounceRef.current = window.setTimeout(handleSettle, 110);
        }
        return;
      }

      if (scrollRafRef.current === null) {
        scrollRafRef.current = window.requestAnimationFrame(() => {
          scrollRafRef.current = null;
          const slideNodes = Array.from(
            track.querySelectorAll<HTMLElement>('[data-carousel-slide="true"]'),
          );
          const nearest = findNearestSlideIndex(track, slideNodes, center);
          if (nearest !== currentIndex) {
            if (!isControlled) setUncontrolledIndex(nearest);
            onSlideChange?.(nearest);
          }
        });
      }

      if (!supportsScrollEnd) {
        if (scrollDebounceRef.current) window.clearTimeout(scrollDebounceRef.current);
        scrollDebounceRef.current = window.setTimeout(handleSettle, 110);
      }
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener('scrollend', handleSettle);
    }

    return () => {
      track.removeEventListener('scroll', handleScroll);
      if (supportsScrollEnd) track.removeEventListener('scrollend', handleSettle);
      if (scrollRafRef.current) window.cancelAnimationFrame(scrollRafRef.current);
      if (scrollDebounceRef.current) window.clearTimeout(scrollDebounceRef.current);
    };
  }, [center, commitIndex, currentIndex, isControlled, onSlideChange, slideCount]);

  useEffect(() => {
    if (!autoPlay || userPaused || hoverOrFocusPaused || slideCount < 2) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      scrollToSlide(currentIndex + 1);
    }, Math.max(2000, autoPlayInterval));

    return () => window.clearInterval(timer);
  }, [autoPlay, autoPlayInterval, currentIndex, hoverOrFocusPaused, scrollToSlide, slideCount, userPaused]);

  if (slideCount === 0) return null;

  const isPrevDisabled = !canLoop && currentIndex <= 0;
  const isNextDisabled = !canLoop && currentIndex >= slideCount - 1;

  return (
    <section
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => setHoverOrFocusPaused(true)}
      onMouseLeave={() => setHoverOrFocusPaused(false)}
      onFocusCapture={() => setHoverOrFocusPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setHoverOrFocusPaused(false);
        }
      }}
      className={`archi-carousel ${className}`.trim()}
      data-center={center ? 'true' : 'false'}
      style={style}
    >
      <div className="relative overflow-hidden rounded-[var(--archi-rounded-2-xl)]">
        {showArrows && slideCount > 1 && (
          <div className="archi-carousel-controls" aria-hidden="false">
            <button
              ref={prevBtnRef}
              type="button"
              disabled={isPrevDisabled}
              aria-label="Slide sebelumnya"
              onClick={() => scrollToSlide(currentIndex - 1, 'prev')}
              className="archi-carousel-arrow"
            >
              <Icon name="chevron_left" variant="outlined" size={20} color="currentColor" />
            </button>

            <button
              ref={nextBtnRef}
              type="button"
              disabled={isNextDisabled}
              aria-label="Slide berikutnya"
              onClick={() => scrollToSlide(currentIndex + 1, 'next')}
              className="archi-carousel-arrow"
            >
              <Icon name="chevron_right" variant="outlined" size={20} color="currentColor" />
            </button>
          </div>
        )}

        {autoPlay && slideCount > 1 && (
          <button
            type="button"
            aria-label={userPaused ? 'Putar otomatis carousel' : 'Jeda putar otomatis carousel'}
            aria-pressed={userPaused}
            onClick={() => setUserPaused((p) => !p)}
            className="archi-carousel-autoplay-btn"
          >
            <Icon
              name={userPaused ? 'play_arrow' : 'pause'}
              variant="outlined"
              size={16}
              color="currentColor"
            />
          </button>
        )}

        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Daftar slide banner"
          className="archi-carousel-track"
          style={{ height: resolvedHeight }}
        >
          {slides.map((slide, idx) => (
            <div
              key={slide.id}
              data-carousel-slide="true"
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} dari ${slideCount}: ${slide.title}`}
              className="archi-carousel-slide"
            >
              {slide.content ? (
                slide.content
              ) : (
                <div
                  className="relative flex h-full w-full items-center overflow-hidden rounded-[var(--archi-rounded-2-xl)] px-14 py-6 text-[var(--archi-content-text-body-invert)]"
                  style={{
                    background:
                      slide.background ??
                      DEFAULT_SLIDE_GRADIENTS[idx % DEFAULT_SLIDE_GRADIENTS.length],
                  }}
                >
                  {slide.imageSrc && (
                    <img
                      src={slide.imageSrc}
                      alt={slide.imageAlt ?? slide.title}
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                    />
                  )}
                  <div className="relative z-10 max-w-[78%] space-y-1.5">
                    {slide.eyebrow && (
                      <span className="inline-block rounded-[var(--archi-rounded-full)] bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide backdrop-blur-xs">
                        {slide.eyebrow}
                      </span>
                    )}
                    <h3 className="text-lg font-bold leading-6 text-white sm:text-xl">
                      {slide.title}
                    </h3>
                    {slide.description && (
                      <p className="line-clamp-2 text-xs leading-5 text-white/90 sm:text-sm">
                        {slide.description}
                      </p>
                    )}
                    {slide.actionLabel &&
                      (slide.href ? (
                        <a
                          href={slide.href}
                          onClick={slide.onActionClick}
                          className="mt-2 inline-flex h-8 items-center rounded-[var(--archi-rounded-xl)] bg-white px-3 text-xs font-semibold text-[var(--archi-content-text-brand-strong)] no-underline transition hover:bg-[var(--archi-color-brand-50)]"
                        >
                          {slide.actionLabel}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={slide.onActionClick}
                          className="mt-2 inline-flex h-8 cursor-pointer items-center rounded-[var(--archi-rounded-xl)] bg-white px-3 text-xs font-semibold text-[var(--archi-content-text-brand-strong)] transition hover:bg-[var(--archi-color-brand-50)]"
                        >
                          {slide.actionLabel}
                        </button>
                      ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <p className="visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p>

      {showIndicators && slideCount > 1 && (
        <nav className="archi-carousel-markers" aria-label="Pilih slide banner">
          {slides.map((slide, idx) => {
            const isCurrent = idx === currentIndex;
            return (
              <button
                key={slide.id}
                type="button"
                aria-label={`Buka slide ${idx + 1}: ${slide.title}`}
                aria-current={isCurrent ? 'true' : undefined}
                onClick={() => scrollToSlide(idx)}
                className="archi-carousel-dot"
              />
            );
          })}
        </nav>
      )}
    </section>
  );
}
