/**
 * Where invitation links point.
 *
 * NEXT_PUBLIC_SITE_URL is the one place the public domain is configured: set it in the
 * hosting environment (and at build time) when the site moves to a custom domain.
 * If it is missing we fall back to the project's own production domain, which Vercel
 * exposes as VERCEL_PROJECT_PRODUCTION_URL, and finally to localhost for development.
 * A preview deployment therefore still hands out the production link, not its own host.
 */
const DEV_ORIGIN = "http://localhost:3000";

function normalize(origin: string): string {
  const withScheme = /^https?:\/\//i.test(origin) ? origin : `https://${origin}`;
  return withScheme.replace(/\/+$/, "");
}

export function siteOrigin(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return normalize(configured);
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (production) return normalize(production);
  return DEV_ORIGIN;
}

export function invitationUrl(slug: string): string {
  return `${siteOrigin()}/i/${slug}`;
}
