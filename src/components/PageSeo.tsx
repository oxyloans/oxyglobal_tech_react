import React, { useEffect } from "react";
import {
  type PublicRoutePath,
  routeSeoConfig,
  SITE_NAME,
  SITE_URL,
} from "../route-manifest";

type PageSeoProps = {
  route: PublicRoutePath;
};

function upsertMetaTag(
  attrName: "name" | "property",
  attrValue: string,
  content: string,
) {
  let tag = document.head.querySelector<HTMLMetaElement>(
    `meta[${attrName}="${attrValue}"]`,
  );
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

const PageSeo: React.FC<PageSeoProps> = ({ route }) => {
  const meta = routeSeoConfig[route];

  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${meta.path === "/" ? "" : meta.path}`;

    document.title = meta.title;
    upsertMetaTag("name", "description", meta.description);
    upsertMetaTag("name", "keywords", meta.keywords.join(", "));
    upsertMetaTag("name", "robots", "index, follow, max-image-preview:large");
    upsertCanonical(canonicalUrl);

    // Open Graph
    upsertMetaTag("property", "og:type", meta.ogType);
    upsertMetaTag("property", "og:site_name", SITE_NAME);
    upsertMetaTag("property", "og:title", meta.title);
    upsertMetaTag("property", "og:description", meta.description);
    upsertMetaTag("property", "og:url", canonicalUrl);
    upsertMetaTag("property", "og:image", meta.ogImage);

    // Twitter
    upsertMetaTag("name", "twitter:card", "summary_large_image");
    upsertMetaTag("name", "twitter:title", meta.title);
    upsertMetaTag("name", "twitter:description", meta.description);
    upsertMetaTag("name", "twitter:image", meta.ogImage);

    // JSON-LD Structured Data
    document.head
      .querySelectorAll('script[data-seo-jsonld="true"]')
      .forEach((node) => node.remove());

    for (const schema of meta.structuredData) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seo-jsonld", "true");
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }, [meta]);

  return null;
};

export default PageSeo;
