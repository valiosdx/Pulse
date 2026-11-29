import { Link } from 'react-router-dom';
import { pathFor } from '../routes.generated.js';

/**
 * A link from the design. `href="Name.dc.html"` points to another
 * artboard: it becomes a router link to that screen's route.
 * Other hrefs (`#id`, `https://…`) stay plain anchors.
 */
export function resolveHref(href) {
  if (typeof href !== 'string') return null;
  const m = href.match(/^(?:\.\/|\/)?([A-Za-z0-9_-]+)\.dc\.html(\?[^#]*)?(#.*)?$/);
  if (!m) return null;
  const path = pathFor[m[1]];
  return path ? path + (m[2] || '') + (m[3] || '') : null;
}

export default function DcLink({ href, children, ...rest }) {
  const to = resolveHref(href);
  if (to) {
    return (
      <Link to={to} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}
