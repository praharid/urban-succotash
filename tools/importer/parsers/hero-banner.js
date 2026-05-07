/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-banner variant.
 * Base block: hero
 * Source: https://wknd-trendsetters.site/
 * Selector: section.section.inverse-section
 * Generated: 2026-05-07
 *
 * Full-width banner with dark overlay on background image, large heading,
 * descriptive paragraph, and CTA button.
 */
export default function parse(element, { document }) {
  // Extract background image (cover image with overlay)
  const bgImage = element.querySelector('img.cover-image, img[class*="cover"], img[class*="background"], img.utility-overlay');

  // Extract heading (h2 styled as h1, or any heading)
  const heading = element.querySelector('h2.h1-heading, h1, h2, [class*="heading"]');

  // Extract description paragraph
  const description = element.querySelector('p.subheading, p[class*="subheading"], .card-body p, .utility-text-on-overlay p');

  // Extract CTA links from button group
  const ctaLinks = Array.from(element.querySelectorAll('.button-group a.button, .button-group a, a.button.inverse-button, a.button'));

  // Build cells array matching standard EDS hero structure
  const cells = [];

  // Row 1: Background image
  if (bgImage) {
    cells.push([bgImage]);
  }

  // Row 2: Content (heading, description, CTA links) in a single cell
  const contentWrapper = document.createElement('div');
  if (heading) contentWrapper.append(heading);
  if (description) contentWrapper.append(description);
  if (ctaLinks.length > 0) ctaLinks.forEach((link) => contentWrapper.append(link));
  if (contentWrapper.childNodes.length > 0) {
    cells.push([contentWrapper]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-banner', cells });
  element.replaceWith(block);
}
