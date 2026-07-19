---
name: seo-optimization
description: Enforces flawless technical SEO, crawlability, modern metadata standards, nested JSON-LD schema markup, and performance optimization aligned directly with Core Web Vitals.
---
## What I do
- Audit and construct bulletproof Semantic HTML structures, replacing non-semantic layout elements with rich accessibility landmarks.
- Programmatically configure dynamic metadata, including Open Graph (OG) headers, Twitter/X cards, canonicalization strategies, and self-referential links.
- Write perfectly formatted, nested JSON-LD structured schema maps (Product, Article, Organization, BreadcrumbList, LocalBusiness) to secure search engine rich snippets.
- Enforce strict Core Web Vitals optimization criteria directly into the frontend layout (preventing CLS, optimizing LCP assets, and securing responsive image systems).
- Direct optimal crawling behavior using precision routing directives, lowercase canonical normalization, hreflang alternate links, and automated sitemap rules.

## When to use me
Use this when building frontend interfaces, structuring UI layouts (React, Next.js, Vue, Svelte, or raw HTML5), designing landing pages, building e-commerce product detail grids, setting up routing directories, or optimizing a site's page speed score (Lighthouse/PageSpeed Insights).

## Directives

### 1. Hardened Semantic HTML & Document Hierarchy
* **Single Heading Core:** Exactly *one* `<h1>` per page, representing the primary topical entity. Never use nested `<h1>` tags inside sectional wrappers.
* **Semantic Landmarks:** Ban the use of `<div>` elements for core layout structures. Enforce `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, and `<footer>` to establish clear document landmarks.
* **Heading Flow:** Maintain strict sequential order for headings (`<h1>` followed by `<h2>`, which can branch into `<h3>`, then back to `<h2>`). Never skip a level (e.g., jumping from `<h2>` to `<h4>`).
* **Interactive Element Semantics:** Use anchors `<a>` for navigational hops (must contain a valid `href`) and `<button>` for in-page javascript interactions.

### 2. Microdata & JSON-LD Structured Schema
* **Zero-Syntax Faults:** All schema blocks must be written in raw, minified `<script type="application/ld+json">` formats, eliminating trailing commas or invalid JSON attributes.
* **Nested Entities:** Avoid fragmented schemas. Deeply nest related schemas (e.g., an `Organization` or `Brand` and its `AggregateRating` should be nested recursively directly inside the primary `Product` schema).
* **Relative vs Absolute URLs:** All schema entity URLs (including images, author profiles, and canonical targets) must be absolute, fully-qualified URL strings (e.g., `https://example.com/item` instead of `/item`).

### 3. Dynamic Meta Management & Canonicalization
* **Canonical Enforcement:** Every indexable URL must have a matching self-referential canonical tag `<link rel="canonical" href="..." />` to prevent duplicate content flags from parameter mutations.
* **Dynamic Title & Description Constraints:** 
  * Title tags must remain between **50 to 60 characters** (max 600px width limit).
  * Meta descriptions must remain between **120 to 155 characters** (max 960px width limit).
* **Social Graph Coverage:** Mandate complete Open Graph and Twitter Card tags (`og:title`, `og:description`, `og:image`, `og:type`, `twitter:card`).

### 4. Core Web Vitals & Asset Delivery
* **Prevent CLS (Cumulative Layout Shift):** All visual layouts—specifically `<img>`, `<iframe>`, and `<video>` tags—must have explicit, hardcoded `width` and `height` aspect-ratio indicators or be wrapped in container blocks with locked aspect ratios.
* **Responsive Art Direction:** Mandate modern responsive formats (`AVIF` or `WebP`) accompanied by fully populated responsive image attributes (`srcset` and `sizes`) to prevent cellular network congestion.
* **LCP & Lazy Loading:** 
  * Ensure the Largest Contentful Paint (LCP) asset is preloaded using `<link rel="preload" as="image" ...>` and features `loading="eager"` with `fetchpriority="high"`.
  * All secondary below-the-fold images must explicitly implement `loading="lazy"`.

### 5. Crawlability, Sitemaps, & Link Architecture
* **Crawl Directives:** Enforce lowercase url routing. Force absolute canonical structures, ensuring all dynamic system URLs resolve with uniform trailing slash configurations (either strictly trailing-slash or non-trailing-slash, never both).
* **Anchor Descriptive Texts:** Ban generic anchor texts like "click here", "read more", or raw URL links. Anchor text must clearly describe the destination page using contextually rich keywords.
* **Link Trust Profiles:** Explicitly inject relationships into outward anchor connections: use `rel="sponsored"` for paid placements, `rel="ugc"` for community content, and `rel="nofollow"` for untrusted outbound links.
* **Localization Signaling:** When building multi-region structures, implement matching `hreflang` alternative declarations containing valid ISO 639-1 language codes and ISO 3166-1 alpha-2 country codes.

---

## Example Implementation (Optimal Next.js 14+ App Router & HTML5 Schema Setup)

### ❌ INSUFFICIENT FRONTEND (Naive, Weak SEO Layout)
```tsx
// app/products/[id]/page.tsx
export default function Page({ product }) {
  return (
    <div>
      <div className="custom-header">
        <h1>{product.name}</h1>
        <h1>Our Company Name</h1> {/* Multiple H1s - Fatal SEO issue */}
      </div>
      <img src={product.imageUrl} /> {/* No explicit dimensions (CLS), missing Alt text */}
      <p>{product.description}</p>
      <a href={`/buy/${product.id}`}>Click Here to Buy!</a> {/* Non-descriptive anchor text */}
    </div>
  );
}