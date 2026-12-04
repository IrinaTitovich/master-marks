# Project architecture

- Use `public/favicon.svg` as the canonical logo artwork for the header and derive raster icons from it; this keeps the site and browser identity consistent.
- Keep a newly generated multi-size ICO fallback alongside the SVG favicon; this supports legacy browsers without retaining the template icon.