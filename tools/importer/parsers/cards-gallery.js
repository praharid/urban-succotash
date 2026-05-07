/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-gallery
 * Base block: cards
 * Source: https://wknd-trendsetters.site/
 * Generated: 2026-05-07
 *
 * Extracts a grid of image-only cards from the source gallery section.
 * Each card is a single image (no text). The source structure is a
 * .grid-layout container with .utility-aspect-1x1 divs each containing
 * a cover-image img element.
 */
export default function parse(element, { document }) {
  // The element received is the .grid-layout container with all image items.
  // Each child div.utility-aspect-1x1 contains an img.cover-image.
  const imageItems = element.querySelectorAll(':scope .utility-aspect-1x1 img.cover-image, :scope .utility-aspect-1x1 img');

  // Build cells array: each row is one card with just the image
  const cells = [];

  imageItems.forEach((img) => {
    // Each card row contains a single cell with the image
    cells.push([img]);
  });

  // If no images found via specific selectors, fallback to all img elements
  if (cells.length === 0) {
    const fallbackImages = element.querySelectorAll('img');
    fallbackImages.forEach((img) => {
      cells.push([img]);
    });
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-gallery', cells });
  element.replaceWith(block);
}
