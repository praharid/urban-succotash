/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: wknd-trendsetters cleanup.
 * Removes non-authorable site chrome (navbar, footer, skip link, breadcrumbs).
 * All selectors verified against captured DOM in migration-work/cleaned.html.
 */
const H = { before: 'beforeTransform', after: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === H.before) {
    // Remove skip link that may interfere with parsing
    // Found in captured HTML: <a href="#main-content" class="skip-link">
    WebImporter.DOMUtils.remove(element, ['a.skip-link']);
  }
  if (hookName === H.after) {
    // Remove non-authorable site chrome
    // Found in captured HTML: <div class="navbar">
    // Found in captured HTML: <footer class="footer inverse-footer">
    // Found in captured HTML: <div class="breadcrumbs">
    WebImporter.DOMUtils.remove(element, ['.navbar', 'footer.footer', '.breadcrumbs']);
  }
}
