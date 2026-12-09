/**
 * hero — NSDDE blueprint hero: eyebrow, the page's single <h1>, lede and primary CTA
 * on the left; the section drawing on the right. Template-slotted (node-slotting):
 * authored nodes are MOVED into the prototype's slots by role, never rebuilt.
 * Schema: stardust/eds-schema/index.json (section 0).
 *
 * Authoring (one row; the copy and the drawing may share a cell or sit in two cells):
 *   - eyebrow paragraph (short line BEFORE the heading)
 *   - h1 headline
 *   - lede paragraph (AFTER the heading)
 *   - CTA paragraph: <strong><a> → primary button
 *   - image: the section drawing (editorial, with alt text)
 */
function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

export default function decorate(block) {
  const heading = block.querySelector('h1, h2');
  const media = block.querySelector('picture, img');
  const paras = [...block.querySelectorAll('p')].filter((p) => !p.querySelector('picture, img'));
  const ctas = paras.filter((p) => p.querySelector('a'));
  const prose = paras.filter((p) => !p.querySelector('a'));
  const order = [...block.querySelectorAll('*')];
  const before = (p) => heading && order.indexOf(p) < order.indexOf(heading);
  const eyebrow = prose.find((p) => before(p));
  const ledes = prose.filter((p) => p !== eyebrow);

  const copy = document.createElement('div');
  copy.className = 'hero-copy';
  if (eyebrow) copy.append(wrapNode(eyebrow, 'eyebrow'));
  if (heading) copy.append(wrapNode(heading, 'hero-headline'));
  ledes.forEach((p) => copy.append(wrapNode(p, 'hero-lede')));
  if (ctas.length) {
    const actions = document.createElement('div');
    actions.className = 'hero-actions';
    actions.append(...ctas);
    copy.append(actions);
  }

  const layout = document.createElement('div');
  layout.className = 'hero-layout';
  layout.append(copy);
  if (media) {
    const img = media.querySelector('img') || media;
    img.loading = 'eager';
    img.fetchPriority = 'high';
    layout.append(wrapNode(media.closest('p') || media, 'hero-figure'));
  }
  block.replaceChildren(layout);
}
