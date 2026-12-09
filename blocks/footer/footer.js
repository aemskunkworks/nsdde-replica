import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * footer — NSDDE site footer on the deep blueprint ground.
 *
 * Authored /footer document (default content, by section):
 *   1. address line, then the link line (links separated by " · ")
 *   2. the disclaimer line, drawn above a hairline rule
 */
export default async function decorate(block) {
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);
  if (!fragment) return;

  const container = document.createElement('div');
  container.className = 'footer-container';
  [...fragment.children].forEach((section, i) => {
    const band = document.createElement('div');
    band.className = i === 0 ? 'footer-main' : 'footer-note';
    const content = section.querySelector('.default-content-wrapper') || section;
    band.append(...content.childNodes);
    container.append(band);
  });
  block.replaceChildren(container);
}
