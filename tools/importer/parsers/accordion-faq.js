/* eslint-disable */
/* global WebImporter */

/**
 * Parser: accordion-faq
 * Base block: accordion
 * Source: https://wknd-trendsetters.site/
 * Selector: .faq-list
 * Generated: 2026-05-07
 *
 * Extracts FAQ items from details/summary pattern.
 * Each details.faq-item becomes a row with question (cell 1) and answer (cell 2).
 */
export default function parse(element, { document }) {
  // Extract all FAQ items from the details/summary pattern
  const faqItems = element.querySelectorAll('details.faq-item, details');

  const cells = [];

  faqItems.forEach((item) => {
    // Cell 1: Question text from summary > span
    const questionSpan = item.querySelector('summary span, summary');
    const questionText = questionSpan ? questionSpan.textContent.trim() : '';

    // Cell 2: Answer content from .faq-answer or the content div after summary
    const answerDiv = item.querySelector('.faq-answer, summary ~ div');
    const answerElements = [];

    if (answerDiv) {
      // Collect all child elements (paragraphs, lists, etc.) from the answer
      const children = answerDiv.querySelectorAll('p, ul, ol, a, h1, h2, h3, h4, h5, h6');
      if (children.length > 0) {
        children.forEach((child) => answerElements.push(child));
      } else {
        // Fallback: use the text content if no structured elements found
        const p = document.createElement('p');
        p.textContent = answerDiv.textContent.trim();
        answerElements.push(p);
      }
    }

    if (questionText) {
      // Build question cell as a simple text node
      const questionEl = document.createElement('p');
      questionEl.textContent = questionText;

      // Build answer cell
      const answerCell = answerElements.length > 0 ? answerElements : [''];

      cells.push([questionEl, answerCell]);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-faq', cells });
  element.replaceWith(block);
}
