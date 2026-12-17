import { useEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from 'react';

/**
 * Minimal hash router. URLs look like  .../tier2-chamber/#/practice
 * so every page works on GitHub Pages without server rewrites.
 */
function currentPath(): string {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw.startsWith('/')) return '/';
  return raw.replace(/\/+$/, '') || '/';
}

export function useRoute(): string {
  const [path, setPath] = useState(currentPath);
  useEffect(() => {
    const onChange = () => setPath(currentPath());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return path;
}

export function href(path: string): string {
  return `#${path}`;
}

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function Link({ to, onClick, ...rest }: LinkProps) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
  };
  return <a href={href(to)} onClick={handle} {...rest} />;
}
