/*
 * Accordion Block — from the AEM Block Collection
 * (https://www.aem.live/developer/block-collection/accordion), adapted for Experience
 * Workspace editability: the authored label and body elements are MOVED (EW1).
 *
 * Rows: question cell | answer cell.
 */

export default function decorate(block) {
  [...block.children].forEach((row) => {
    const [label, body] = row.children;
    if (!label) return;
    const summary = document.createElement('summary');
    summary.className = 'accordion-item-label';
    summary.append(...label.childNodes);
    const details = document.createElement('details');
    details.className = 'accordion-item';
    details.append(summary);
    if (body) {
      body.className = 'accordion-item-body';
      details.append(body);
    }
    row.replaceWith(details);
  });
}
