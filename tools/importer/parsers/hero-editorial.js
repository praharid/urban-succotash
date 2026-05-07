/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-editorial
 * Base block: hero
 * Source: https://wknd-trendsetters.site/
 * Selector: header.section.secondary-section
 * Generated: 2026-05-07
 *
 * Structure: Two-column hero with H1 heading, subheading paragraph,
 * two CTA buttons on the left, and a grid of three images on the right.
 */
export default function parse(element, { document }) {
  // Extract heading (H1)
  const heading = element.querySelector('h1, h2, .h1-heading, [class*="heading"]');

  // Extract description/subheading paragraph
  const description = element.querySelector('p.subheading, p[class*="subheading"], .subheading');

  // Extract CTA buttons from button group
  const buttonGroup = element.querySelector('.button-group');
  const ctaLinks = buttonGroup
    ? Array.from(buttonGroup.querySelectorAll('a.button, a[class*="button"]'))
    : Array.from(element.querySelectorAll('a.button, a[class*="button"]'));

  // Extract images from the right-side grid
  const imageGrid = element.querySelectorAll('.grid-layout.grid-gap-xs img, .grid-layout img.cover-image');
  const images = imageGrid.length > 0
    ? Array.from(imageGrid)
    : Array.from(element.querySelectorAll('img.cover-image, img[class*="cover"]'));

  // Build cells array matching hero block structure:
  // Row 1: Images (right-side visual content)
  // Row 2: Heading + description + CTAs (left-side content)
  const cells = [];

  // Row 1: Images - combine all images into one cell
  if (images.length > 0) {
    const imageContainer = document.createElement('div');
    images.forEach((img) => {
      imageContainer.appendChild(img.cloneNode(true));
    });
    cells.push([imageContainer]);
  }

  // Row 2: Content cell - heading, description, and CTA buttons in a single cell
  const contentContainer = document.createElement('div');
  if (heading) contentContainer.appendChild(heading);
  if (description) contentContainer.appendChild(description);
  if (ctaLinks.length > 0) {
    const btnContainer = document.createElement('p');
    ctaLinks.forEach((link) => btnContainer.appendChild(link));
    contentContainer.appendChild(btnContainer);
  }
  cells.push([contentContainer]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-editorial', cells });
  element.replaceWith(block);
}
