/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-feature
 * Base block: columns
 * Source: https://wknd-trendsetters.site/
 * Layout: Two-column grid with large image on left, breadcrumbs + heading + author + date on right
 * Generated: 2026-05-07
 */
export default function parse(element, { document }) {
  // Column 1: Extract the image
  const image = element.querySelector('img.cover-image, img[class*="cover"], img[class*="aspect"]');

  // Column 2: Extract text content elements
  // Breadcrumbs
  const breadcrumbs = element.querySelector('.breadcrumbs');

  // Heading
  const heading = element.querySelector('h2.h2-heading, h2, h1, h3');

  // Author and date info - the container divs after the heading
  const rightColumn = element.querySelector('.grid-layout > div:nth-child(2), .grid-gap-lg > div:nth-child(2)');

  // Build the right column content cell
  const rightCell = [];

  if (breadcrumbs) {
    // Recreate breadcrumbs as linked text
    const breadcrumbLinks = Array.from(breadcrumbs.querySelectorAll('a.text-link, a'));
    if (breadcrumbLinks.length > 0) {
      const breadcrumbContainer = document.createElement('p');
      breadcrumbLinks.forEach((link, index) => {
        if (index > 0) {
          breadcrumbContainer.append(document.createTextNode(' > '));
        }
        breadcrumbContainer.append(link);
      });
      rightCell.push(breadcrumbContainer);
    }
  }

  if (heading) {
    rightCell.push(heading);
  }

  // Author info
  if (rightColumn) {
    const authorName = rightColumn.querySelector('.utility-text-black, [class*="text-black"]');
    const dateSpan = rightColumn.querySelector('.utility-text-secondary, [class*="text-secondary"]');

    if (authorName) {
      const authorP = document.createElement('p');
      authorP.textContent = `By ${authorName.textContent.trim()}`;
      rightCell.push(authorP);
    }

    // Date and read time
    const dateContainer = rightColumn.querySelector('.utility-margin-top-0-5rem, .flex-horizontal:last-child');
    if (dateContainer) {
      const dateTexts = Array.from(dateContainer.querySelectorAll('span'));
      if (dateTexts.length > 0) {
        const dateP = document.createElement('p');
        dateP.textContent = dateTexts.map((s) => s.textContent.trim()).join(' ');
        rightCell.push(dateP);
      }
    }
  }

  // Build cells: one row with two columns (image | text content)
  const leftCell = [];
  if (image) {
    leftCell.push(image);
  }

  const cells = [
    [leftCell, rightCell],
  ];

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-feature', cells });
  element.replaceWith(block);
}
