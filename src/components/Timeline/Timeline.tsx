import type { CSSProperties, OlHTMLAttributes, ReactNode } from 'react';
import { Icon } from '../Icon';
import { StatusTag } from '../StatusTag';

export type TimelineItemState = 'default' | 'done' | 'approved' | 'rejected';

export interface TimelineItem {
  /** Stable identifier for list rendering */
  id: string;
  /** Event or milestone heading */
  title: ReactNode;
  /** Optional supporting details or actor message */
  description?: ReactNode;
  /** Formatted timestamp caption (e.g. `'Hari ini, 10:30'`) */
  timestamp?: ReactNode;
  /** Visual milestone state matching Figma `timline-dots` & `Approve`/`Rejected` statuses */
  state?: TimelineItemState;
  /** Custom Material outlined icon for icon timeline nodes */
  iconName?: string;
  /** Optional semantic status pill label (`Approve`, `Rejected`, etc.) */
  statusLabel?: string;
}

export interface TimelineProps extends Omit<OlHTMLAttributes<HTMLOListElement>, 'className' | 'style'> {
  /** Ordered sequence of chronological timeline entries */
  items: TimelineItem[];
  /** Figma toggle `with icon=true|false` showing 24px icon badge vs 8px compact dot */
  showIcon?: boolean;
  /** Additional CSS classes */
  className?: string;
  /** Inline styles on `<ol>` */
  style?: CSSProperties;
}

const DEFAULT_NODE_ICON: Record<TimelineItemState, string> = {
  default: 'schedule',
  done: 'check',
  approved: 'check',
  rejected: 'close',
};

/**
 * Archi Foundation Timeline displaying chronological activity milestones (`with icon` / dots)
 * and approval/rejection status tags matching Figma `timeline` (`880:16472`).
 */
export function Timeline({
  items,
  showIcon = true,
  className = '',
  style,
  ...rest
}: TimelineProps) {
  if (items.length === 0) return null;

  return (
    <ol {...rest} className={`archi-timeline ${className}`.trim()} style={style}>
      {items.map((item, idx) => {
        const state: TimelineItemState = item.state ?? 'default';
        const isLast = idx === items.length - 1;
        const iconName = item.iconName ?? DEFAULT_NODE_ICON[state];

        return (
          <li key={item.id} data-state={state} className="archi-timeline-item">
            <div className="archi-timeline-rail" aria-hidden="true">
              <span className="archi-timeline-node" data-dot-only={showIcon ? 'false' : 'true'}>
                {showIcon && (
                  <Icon name={iconName} variant="outlined" size={14} color="currentColor" />
                )}
              </span>
              {!isLast && <span className="archi-timeline-connector" />}
            </div>

            <div className={`min-w-0 flex-1 ${isLast ? 'pb-0' : 'pb-5'}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-sm font-semibold leading-5 text-[var(--archi-content-text-title)]">
                  {item.title}
                </div>
                <div className="flex items-center gap-2">
                  {item.statusLabel && (
                    <StatusTag
                      variant={
                        state === 'approved' || state === 'done'
                          ? 'positive'
                          : state === 'rejected'
                            ? 'danger'
                            : 'default'
                      }
                    >
                      {item.statusLabel}
                    </StatusTag>
                  )}
                  {item.timestamp && (
                    <span className="text-xs text-[var(--archi-content-text-caption)]">
                      {item.timestamp}
                    </span>
                  )}
                </div>
              </div>

              {item.description && (
                <p className="mt-1 text-xs leading-[18px] text-[var(--archi-content-text-body)]">
                  {item.description}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
