import type { MetadataRoute } from "next";
import { readdirSync } from "node:fs";
import { join } from "node:path";

// Built from the page files themselves, so a new page is listed without anyone remembering to.
function routes(dir: string, base = ""): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.isDirectory()) return routes(join(dir, e.name), `${base}/${e.name}`);
    return e.name === "page.tsx" ? [base || "/"] : [];
  });
}

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return routes(join(process.cwd(), "src/app"))
    .sort()
    .map((r) => ({ url: `https://4-lab.io${r === "/" ? "" : r}` }));
}
