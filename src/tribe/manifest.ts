import manifest from "./routes.manifest.json";

export type TribeRouteEntry = {
  route: string;
  snapshot: string;
  title: string;
  description: string;
};

export const tribeRoutes = manifest as TribeRouteEntry[];

export function pathFromSlug(slug?: string[]): string {
  if (!slug || slug.length === 0) return "/";
  return `/${slug.map(decodeURIComponent).join("/")}`;
}

export function entryForPath(pathname: string): TribeRouteEntry | undefined {
  const normalized =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;
  return tribeRoutes.find((entry) => entry.route === normalized);
}

export function staticSlugParams(): { slug?: string[] }[] {
  return tribeRoutes
    .filter((entry) => entry.route !== "/")
    .map((entry) => ({
      slug: entry.route.replace(/^\//, "").split("/"),
    }));
}