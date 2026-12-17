import type { ReactNode } from 'react';
import { Link } from '../lib/router';

interface Crumb {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  title: string;
  lede?: ReactNode;
  crumbs?: Crumb[];
}

/** Page title band with the red file-tape ribbon, used on every inner page. */
export function PageHeader({ title, lede, crumbs = [] }: PageHeaderProps) {
  return (
    <div className="page-header">
      <div className="wrap page-header__inner">
        <span className="tape" aria-hidden="true" />
        <div>
          {crumbs.length > 0 && (
            <nav aria-label="Breadcrumb">
              <ol className="crumbs">
                <li>
                  <Link to="/">Overview</Link>
                </li>
                {crumbs.map((c) => (
                  <li key={c.label}>{c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
                ))}
              </ol>
            </nav>
          )}
          <h1 className="page-header__title" tabIndex={-1}>
            {title}
          </h1>
          {lede && <p className="page-header__lede">{lede}</p>}
        </div>
      </div>
    </div>
  );
}
