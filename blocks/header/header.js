import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * header — NSDDE site header: roundel logo + serif wordmark, three primary links.
 * The source header has no interactive controls (stardust/chrome/header-contract.json:
 * 0 controls at 390 and 1440), so there is no menu toggle; links wrap at narrow widths.
 *
 * Authored /nav document (default content, by section):
 *   1. brand: a paragraph with the logo image, then a paragraph with the home link (wordmark)
 *   2. primary links: one list
 */
function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

export default async function decorate(block) {
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);
  if (!fragment) return;

  const sections = [...fragment.children];
  const brandSection = sections[0];
  const linksSection = sections.find((s) => s.querySelector('ul')) || sections[1];

  const container = document.createElement('div');
  container.className = 'header-container';

  if (brandSection) {
    const logo = brandSection.querySelector('picture, img');
    const link = brandSection.querySelector('a[href]');
    const brand = document.createElement('a');
    brand.className = 'header-brand';
    brand.href = link ? link.href : '/';
    if (logo) brand.append(wrapNode(logo.closest('p') || logo, 'header-logo'));
    if (link) {
      const par = link.closest('p');
      brand.append(wrapNode(par || link, 'header-wordmark'));
      link.classList.remove('button');
      link.replaceWith(...link.childNodes); // EW6: no nested anchors inside the brand link
    }
    container.append(brand);
  }

  if (linksSection) {
    const list = linksSection.querySelector('ul');
    if (list) {
      const nav = document.createElement('nav');
      nav.className = 'header-nav';
      nav.setAttribute('aria-label', 'Primary');
      // #98: the pipeline may wrap each item's link in a <p>; unwrap it
      list.querySelectorAll(':scope > li > p').forEach((p) => p.replaceWith(...p.childNodes));
      nav.append(list);
      container.append(nav);
    }
  }

  block.replaceChildren(container);
}
