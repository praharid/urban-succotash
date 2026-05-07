/* eslint-disable */
/* global WebImporter */
/**
 * Parser for tabs-testimonial
 * Base block: tabs
 * Source: https://wknd-trendsetters.site/
 * Selector: .tabs-wrapper
 * Generated: 2026-05-07
 *
 * Structure: 2 columns per row.
 *   Cell 1: tab label (person name)
 *   Cell 2: tab content (image, name, role, quote)
 *
 * Source DOM validated selectors:
 *   - .tab-pane (tab content panels, 4 instances)
 *   - .tab-menu-link (tab navigation buttons, 4 instances)
 *   - .tab-pane .grid-layout (grid inside each tab panel)
 *   - .tab-pane img.cover-image (person image per tab)
 *   - .tab-pane .paragraph-xl strong (person name in panel)
 *   - .tab-pane .paragraph-xl (quote text)
 */
export default function parse(element, { document }) {
  // Extract all tab panes (content panels)
  const tabPanes = element.querySelectorAll('.tab-pane');
  // Extract tab menu buttons for labels
  const tabButtons = element.querySelectorAll('.tab-menu-link');

  const cells = [];

  tabPanes.forEach((pane, index) => {
    // Cell 1: Tab label - extract person name from the tab menu button
    let tabLabel;
    if (tabButtons[index]) {
      const nameEl = tabButtons[index].querySelector('strong');
      tabLabel = nameEl ? nameEl.textContent.trim() : `Tab ${index + 1}`;
    } else {
      // Fallback: extract name from the pane content itself
      const nameInPane = pane.querySelector('.paragraph-xl.utility-margin-bottom-0 strong, .paragraph-xl strong');
      tabLabel = nameInPane ? nameInPane.textContent.trim() : `Tab ${index + 1}`;
    }

    // Cell 2: Tab content - build content elements
    const contentContainer = document.createElement('div');

    // Image
    const img = pane.querySelector('img.cover-image');
    if (img) {
      const imgClone = img.cloneNode(true);
      contentContainer.appendChild(imgClone);
    }

    // Person name (as bold paragraph)
    const nameDiv = pane.querySelector('.paragraph-xl.utility-margin-bottom-0');
    if (nameDiv) {
      const namePara = document.createElement('p');
      const nameStrong = document.createElement('strong');
      const nameText = nameDiv.querySelector('strong');
      nameStrong.textContent = nameText ? nameText.textContent.trim() : '';
      namePara.appendChild(nameStrong);
      contentContainer.appendChild(namePara);
    }

    // Person role
    const gridContent = pane.querySelector('.grid-layout > div:nth-child(2)');
    if (gridContent) {
      // Role is the div immediately after the name div (not a paragraph-xl class)
      const roleDiv = gridContent.querySelector(':scope > div > div:not(.paragraph-xl)');
      if (roleDiv && roleDiv.textContent.trim()) {
        const rolePara = document.createElement('p');
        rolePara.textContent = roleDiv.textContent.trim();
        contentContainer.appendChild(rolePara);
      }
    }

    // Quote text
    const quotePara = pane.querySelector('p.paragraph-xl');
    if (quotePara) {
      const quoteClone = document.createElement('p');
      quoteClone.textContent = quotePara.textContent.trim();
      contentContainer.appendChild(quoteClone);
    }

    // Each row: [tab label, tab content]
    cells.push([tabLabel, contentContainer]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'tabs-testimonial', cells });
  element.replaceWith(block);
}
