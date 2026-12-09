/**
 * cards — a grid of ruled cards (three across on desktop). Reconstructive: one row per card,
 * classified by content, never by position. Variant `tier` draws the crust-gold rule used by
 * the credential ladder. Schema: stardust/eds-schema/index.json (sections 1, 2, 4).
 *
 * Each row (one cell):
 *   [post-nominal paragraph BEFORE the title] · title · description paragraph ·
 *   [meta paragraphs after the description: format and hours, pricing]
 * The title is an h2–h6, or a first paragraph that holds only bold text or a bold link
 * (`<p><strong><a>Course</a></strong></p>`) — the runtime buttonizes that link; the title
 * keeps the link but drops the button look.
 *
 * Section head: paragraphs that sit before the section's heading in the default content
 * above the block are labels ("Clause 1 · Purpose"); they are moved into a `.eyebrow`
 * wrapper so the label style never lands on ordinary body paragraphs (EW8: moved, not rebuilt).
 */
function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

function isTitleParagraph(node) {
  if (!node || node.tagName !== 'P') return false;
  if (node.classList.contains('button-wrapper')) return true;
  const only = node.children.length === 1 ? node.children[0] : null;
  return Boolean(only && only.tagName === 'STRONG'
    && node.textContent.trim() === only.textContent.trim());
}

function markSectionLabels(block) {
  const wrapper = block.parentElement;
  const head = wrapper && wrapper.previousElementSibling;
  if (!head || !head.classList.contains('default-content-wrapper')) return;
  const nodes = [...head.children];
  const heading = nodes.find((n) => /^H[1-6]$/.test(n.tagName));
  if (!heading) return;
  nodes.slice(0, nodes.indexOf(heading))
    .filter((n) => n.tagName === 'P')
    .forEach((p) => {
      const label = document.createElement('div');
      label.className = 'eyebrow';
      p.before(label);
      label.append(p);
    });
}

export default function decorate(block) {
  markSectionLabels(block);
  const cards = [...block.children].map((row) => {
    const card = document.createElement('div');
    card.className = 'cards-card';
    const nodes = [...row.querySelectorAll(':scope > div > *')];
    let title = nodes.find((n) => /^H[1-6]$/.test(n.tagName));
    if (!title && isTitleParagraph(nodes[0])) [title] = nodes;
    let seenBody = false;
    nodes.forEach((node) => {
      if (node === title) {
        if (node.tagName === 'P') {
          node.classList.remove('button-wrapper');
          node.querySelectorAll('a.button').forEach((a) => a.classList.remove('button', 'primary', 'secondary', 'accent'));
        }
        card.append(wrapNode(node, 'cards-title'));
      } else if (title && nodes.indexOf(node) < nodes.indexOf(title)) {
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
