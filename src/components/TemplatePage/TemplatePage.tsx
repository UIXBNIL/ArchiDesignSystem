import type { CSSProperties, ReactNode } from 'react';
import { AppBar, type AppBarAction } from '../AppBar';
import { Breadcrumb, type BreadcrumbItem } from '../Breadcrumb';
import { BottomNavigationBar, NavigationBar, type NavigationItem } from '../NavigationBar';
import { Spot } from '../Spot';

export type TemplatePageVariant = 'desktop' | 'mobile';

export interface TemplatePageProps {
  /** Figma template shell: `desktop` (1280×832 frame) or `mobile` (390×844 viewport) */
  variant?: TemplatePageVariant;
  /** Page heading rendered above main content */
  pageTitle: string;
  /** Supporting subtitle */
  pageDescription?: string;
  /** Top desktop navigation links (used when `variant="desktop"`) */
  navItems?: NavigationItem[];
  /** Optional breadcrumb trail rendered above page heading */
  breadcrumbs?: BreadcrumbItem[];
  /** Optional mobile bottom bar destinations (used when `variant="mobile"`) */
  bottomItems?: NavigationItem[];
  /** Active mobile bottom bar id */
  activeBottomId?: string;
  /** Mobile app bar trailing actions */
  mobileActions?: AppBarAction[];
  /** Desktop header trailing action slot (e.g. primary CTA button) */
  headerActions?: ReactNode;
  /** Custom page body; renders `Spot` placeholder slots when omitted */
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * Archi Foundation TemplatePage page-shell composing `NavigationBar` / `AppBar`,
 * `Breadcrumb`, content header, and `Spot` body layout for `desktop` and `mobile`.
 */
export function TemplatePage({
  variant = 'desktop',
  pageTitle,
  pageDescription,
  navItems = [],
  breadcrumbs = [],
  bottomItems = [],
  activeBottomId,
  mobileActions = [],
  headerActions,
  children,
  className = '',
  style,
}: TemplatePageProps) {
  return (
    <div
      className={`archi-template-page ${variant === 'mobile' ? 'archi-template-page--mobile' : ''} ${className}`.trim()}
      style={style}
    >
      {variant === 'desktop' ? (
        <NavigationBar
          variant="formal"
          items={navItems}
          notificationCount={2}
          userName="Archi User"
        />
      ) : (
        <AppBar
          variant="small"
          leadingIcon="menu"
          title={pageTitle}
          actions={mobileActions}
        />
      )}

      <main className="archi-template-page__main">
        {variant === 'desktop' && breadcrumbs.length > 0 ? (
          <Breadcrumb items={breadcrumbs} />
        ) : null}

        {variant === 'desktop' ? (
          <div className="archi-template-page__header">
            <div>
              <h1 className="archi-template-page__title">{pageTitle}</h1>
              {pageDescription ? (
                <p className="archi-template-page__desc">{pageDescription}</p>
              ) : null}
            </div>
            {headerActions}
          </div>
        ) : pageDescription ? (
          <p className="archi-template-page__desc" style={{ margin: 0 }}>
            {pageDescription}
          </p>
        ) : null}

        <div className="archi-template-page__content">
          {children ?? (
            <>
              <Spot
                variant="area"
                title="Ringkasan Utama"
                description="Area konten utama dapat diisi komponen tabel, kartu proyek, atau analitik."
                iconName="dashboard"
              />
              <Spot
                variant="text"
                title="Catatan Bagian"
                description="Gunakan slot Spot untuk menandai area dinamis di wireframe halaman."
              />
            </>
          )}
        </div>
      </main>

      {variant === 'mobile' && bottomItems.length > 0 ? (
        <BottomNavigationBar
          styleVariant="fill"
          items={bottomItems}
          activeId={activeBottomId}
        />
      ) : null}
    </div>
  );
}
