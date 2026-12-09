/**
 * cards — a grid of ruled cards (three across on desktop). Reconstructive: one row per card,
 * classified by content, never by position. Variant `tier` draws the crust-gold rule used by
 * the credential ladder. The section head (eyebrow + h2) is default content above the block,
 * styled in place through .cards-container (no reabsorption needed).
 * Schema: stardust/eds-schema/index.json (sections 1, 2, 4).
 *
 * Each row (one cell): [post-nominal paragraph BEFORE the heading] · h3 title ·
 *   description paragraph · [meta paragraphs after the description]
 */
function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

export default function decorate(block) {
  const cards = [...block.children].map((row) => {
    const card = document.createElement('div');
    card.className = 'cards-card';
    const nodes = [...row.querySelectorAll(':scope > div > *')];
    const heading = nodes.find((n) => /^H[1-6]$/.test(n.tagName));
    let seenBody = false;
    nodes.forEach((node) => {
      if (node === heading) {
        card.append(wrapNode(node, 'cards-title'));
      } else if (heading && nodes.indexOf(node) < nodes.indexOf(heading)) {
        card.append(wrapNode(node, 'cards-post'));
      } else if (!seenBody) {
        seenBody = true;
        card.append(wrapNode(node, 'cards-body'));
      } else {
        card.append(wrapNode(node, 'cards-meta'));
      }
    });
    return card;
  });
  block.replaceChildren(...cards);
}
