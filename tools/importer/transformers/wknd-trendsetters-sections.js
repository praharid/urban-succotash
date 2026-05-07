/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: wknd-trendsetters sections.
 * Inserts section breaks (<hr>) and Section Metadata blocks based on template sections.
 * All selectors verified against captured DOM in migration-work/cleaned.html.
 *
 * Template sections (homepage):
 *   1. Hero Section: header.section.secondary-section (style: "secondary")
 *   2. Featured Article: section.section (no style)
 *   3. Photo Gallery: section.section.secondary-section (style: "secondary")
 *   4. Testimonials: section.section with .tabs-wrapper (no style)
 *   5. Latest Articles: section.section.secondary-section (style: "secondary")
 *   6. FAQ: section.section with .faq-list (no style)
 *   7. CTA Banner: section.section.inverse-section (no style)
 *
 * Note: The importer framework extracts the <header> element (section 1) before
 * transformers run, leaving 6 direct children of main corresponding to sections 2-7.
 * We map them positionally and handle section 1 separately.
 */
const H = { before: 'beforeTransform', after: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === H.after) {
    const sections = payload && payload.template && payload.template.sections;
    if (!sections || sections.length < 2) return;

    const document = element.ownerDocument;

    // Get all direct children of element. The importer extracts section 1 (hero/header),
    // so remaining direct children correspond to sections 2-7 in order.
    const directChildren = Array.from(element.children);
    const remainingSections = sections.slice(1); // sections 2-7
    const mappedSections = [];

    for (let i = 0; i < remainingSections.length && i < directChildren.length; i++) {
      mappedSections.push({ section: remainingSections[i], el: directChildren[i] });
    }

    // Process in reverse order to preserve DOM positions
    for (let i = mappedSections.length - 1; i >= 0; i--) {
      const { section, el } = mappedSections[i];

      // Add Section Metadata block if section has a style
      if (section.style) {
        const metadataBlock = WebImporter.Blocks.createBlock(document, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        el.append(metadataBlock);
      }

      // Insert <hr> before the section element to create a section break.
      // Skip the first mapped section (index 0) because the hero section's
      // <hr> already provides the boundary between section 1 and section 2.
      if (i > 0) {
        const hr = document.createElement('hr');
        el.before(hr);
      }
    }

    // Handle section 1 (hero) which was extracted by the importer framework.
    // Insert its Section Metadata at the top of element, followed by <hr>
    // to create the boundary between section 1 and section 2.
    if (sections[0].style) {
      const heroMetadata = WebImporter.Blocks.createBlock(document, {
        name: 'Section Metadata',
        cells: { style: sections[0].style },
      });
      const firstChild = element.firstElementChild;
      if (firstChild) {
        firstChild.before(heroMetadata);
        const hr = document.createElement('hr');
        heroMetadata.after(hr);
      }
    }
  }
}
