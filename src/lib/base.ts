const configuredBase = import.meta.env.BASE_URL || '/';
const base = configuredBase.endsWith('/') ? configuredBase : `${configuredBase}/`;

/** Resolve a site-root-relative file or route against Astro's configured base. */
export function url(path = '') {
  return `${base}${path.replace(/^\/+/, '')}`;
}

export { base };
