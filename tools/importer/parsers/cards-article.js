/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-article variant.
 * Base block: cards
 * Source: https://wknd-trendsetters.site/
 * Selector: .article-card
 *
 * Extracts article cards from a grid of linked cards, each containing:
 * - Image (img.cover-image inside div.article-card-image)
 * - Category tag (span.tag inside div.article-card-meta)
 * - Date (span.paragraph-sm inside div.article-card-meta)
 * - Heading title (h3.h4-heading inside div.article-card-body)
 * - Link (the card itself is an <a> element)
 *
 * Target structure: standard EDS cards block with 2 cells per row.
 * Row N: [image, text content (tag + date + heading + link)]
 */
export default function parse(element, { document }) {
  // Skip if element is no longer in the DOM (already processed by a sibling call)
  if (!element.isConnected) return;

  // The element is a single .article-card <a> element.
  // Gather all sibling .article-card elements from the parent container
  // to produce one cards block with all article cards as rows.
  const parent = element.parentElement;
  const allCards = parent
    ? Array.from(parent.querySelectorAll(':scope > a.article-card, :scope > .article-card'))
    : [element];
  const cards = allCards.length > 0 ? allCards : [element];

  const cells = [];

  cards.forEach((card) => {
    // Cell 1: Image
    const image = card.querySelector('.article-card-image img, img.cover-image, img');

    // Cell 2: Text content - category tag, date, heading, and link
    const tag = card.querySelector('.article-card-meta .tag, .tag');
    const date = card.querySelector('.article-card-meta .paragraph-sm, .article-card-meta span:not(.tag)');
    const heading = card.querySelector('h3, h4, .h4-heading, [class*="heading"]');
    const href = card.getAttribute('href') || card.href;

    const contentCell = [];

    // Build text content for cell 2
    if (tag) {
      const tagEl = document.createElement('p');
      tagEl.textContent = tag.textContent.trim();
      contentCell.push(tagEl);
    }

    if (date) {
      const dateEl = document.createElement('p');
      dateEl.textContent = date.textContent.trim();
      contentCell.push(dateEl);
    }

    if (heading) {
      const headingEl = document.createElement('h3');
      headingEl.textContent = heading.textContent.trim();
      contentCell.push(headingEl);
    }

    // Add the link to the blog post
    if (href) {
      const link = document.createElement('a');
      link.href = href;
      link.textContent = heading ? heading.textContent.trim() : 'Read more';
      contentCell.push(link);
    }

    // Build row: [image cell, content cell]
    const imageCell = image ? [image] : [];
    cells.push([imageCell, contentCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-article', cells });

  // Remove all sibling cards from the DOM so they won't be processed again
  cards.forEach((card) => {
    if (card !== element && card.isConnected) {
      card.remove();
    }
  });

  // Replace the matched element with the full block
  element.replaceWith(block);
}
