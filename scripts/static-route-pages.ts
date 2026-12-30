import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Plugin } from "vite";
import {
  type PublicRoutePath,
  publicRoutes,
  routeSeoConfig,
  SITE_NAME,
  SITE_URL,
} from "../src/route-manifest";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildHeadTags(route: PublicRoutePath): string {
  const meta = routeSeoConfig[route];
  const canonicalUrl = `${SITE_URL}${meta.path === "/" ? "" : meta.path}`;

  const jsonLdScripts = meta.structuredData
    .map(
      (schema) =>
        `    <script type="application/ld+json" data-seo-jsonld="true">${JSON.stringify(
          schema,
        )}</script>`,
    )
    .join("\n");

  return [
    `    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `    <meta name="keywords" content="${escapeHtml(meta.keywords.join(", "))}" />`,
    `    <meta name="robots" content="index, follow, max-image-preview:large" />`,
    `    <meta property="og:type" content="${escapeHtml(meta.ogType)}" />`,
    `    <meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
    `    <meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `    <meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `    <meta property="og:image" content="${escapeHtml(meta.ogImage)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `    <meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `    <meta name="twitter:image" content="${escapeHtml(meta.ogImage)}" />`,
    jsonLdScripts,
  ].join("\n");
}

function buildSemanticRootFallback(route: PublicRoutePath): string {
  const meta = routeSeoConfig[route];
  const navLinks = Object.values(publicRoutes)
    .map((p) => {
      const item = routeSeoConfig[p];
      return `<a href="${escapeHtml(p)}">${escapeHtml(item.h1)}</a>`;
    })
    .join(" | ");

  return `<div id="root"></div>
    <noscript>
      <main>
        <h1>${escapeHtml(meta.h1)}</h1>
        <p>${escapeHtml(meta.summary)}</p>
        <nav aria-label="Site navigation">${navLinks}</nav>
      </main>
    </noscript>`;
}

function injectRouteSeoIntoHtml(
  baseHtml: string,
  route: PublicRoutePath,
): string {
  const meta = routeSeoConfig[route];

  let result = baseHtml.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(meta.title)}</title>`,
  );

  result = result.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
  );

  result = result.replace(
    /<\/head>/i,
    `${buildHeadTags(route)}\n  </head>`,
  );

  result = result.replace(
    /<div id="root"><\/div>/i,
    buildSemanticRootFallback(route),
  );

  return result;
}

export async function generateRoutePages(
  outDir: string,
  routes: readonly string[],
): Promise<string[]> {
  const baseHtml = await readFile(path.join(outDir, "index.html"), "utf8");

  // Enrich root index.html for "/"
  const rootHtml = injectRouteSeoIntoHtml(baseHtml, publicRoutes.home);
  await writeFile(path.join(outDir, "index.html"), rootHtml, "utf8");

  const targets = new Set<PublicRoutePath>();

  for (const route of routes) {
    if (route === "/") continue;

    if (!/^\/[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*$/.test(route)) {
      throw new Error(`Invalid static route: ${route}`);
    }

    const typedRoute = route as PublicRoutePath;
    if (targets.has(typedRoute)) {
      throw new Error(`Duplicate static route: ${route}`);
    }

    targets.add(typedRoute);
  }

  const files: string[] = ["index.html"];

  for (const route of targets) {
    const directory = route.slice(1);
    const target = path.join(outDir, directory, "index.html");

    await mkdir(path.dirname(target), {
      recursive: true,
    });

    const routeHtml = injectRouteSeoIntoHtml(baseHtml, route);
    await writeFile(target, routeHtml, "utf8");

    files.push(directory + "/index.html");
  }

  return files;
}

export function staticRoutePages(routes: readonly string[]): Plugin {
  return {
    name: "oxyglobal-static-route-pages",
    apply: "build",

    async writeBundle(outputOptions, bundle) {
      if (!Object.prototype.hasOwnProperty.call(bundle, "index.html")) {
        return;
      }

      if (!outputOptions.dir) {
        throw new Error("Static routes require an output directory");
      }

      const files = await generateRoutePages(outputOptions.dir, routes);

      console.log(
        `[static routes] Generated ${files.length} SEO-enriched HTML files`,
      );

      for (const file of files) {
        console.log(`  ${file}`);
      }
    },
  };
}
