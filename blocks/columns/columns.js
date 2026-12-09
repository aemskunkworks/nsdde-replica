/**
 * columns — two equal columns: a prose column (eyebrow, h2, body, optional CTA) and a
 * pull-quote column (quote text + citation) with the tomato left rule. Template-slotted:
 * authored nodes are MOVED into role wrappers. Schema: stardust/eds-schema/index.json
 * (sections 3, 5).
 *
 * One row, two cells:
 *   1. prose: eyebrow paragraph (before the heading) · h2 · body paragraph(s) ·
 *      CTA paragraph (<em><a> → secondary button)
 *   2. quote: the quotation paragraph(s), then the citation as the LAST paragraph
 */
function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  w.append(node);
  return w;
}

function decorateProse(cell) {
  const col = document.createElement('div');
  col.className = 'columns-prose';
  const nodes = [...cell.children];
  const heading = nodes.find((n) => /^H[1-6]$/.test(n.tagName));
  nodes.forEach((node) => {
    if (node === heading) col.append(wrapNode(node, 'columns-headline'));
    else if (node.querySelector('a.button, strong > a, em > a')) col.append(wrapNode(node, 'columns-actions'));
    else if (heading && nodes.indexOf(node) < nodes.indexOf(heading)) {
      col.append(wrapNode(node, 'eyebrow'));
    } else col.append(wrapNode(node, 'columns-body'));
  });
  return col;
}

function decorateQuote(cell) {
  const quote = document.createElement('blockquote');
  quote.className = 'columns-quote';
  const paras = [...cell.children];
  const cite = paras.length > 1 ? paras[paras.length - 1] : null;
  paras.forEach((p) => quote.append(wrapNode(p, p === cite ? 'columns-cite' : 'columns-quote-text')));
  return quote;
}

export default function decorate(block) {
  const cells = [...block.querySelectorAll(':scope > div > div')];
  const layout = document.createElement('div');
  layout.className = 'columns-layout';
  cells.forEach((cell) => {
    const isProse = cell.querySelector('h1, h2, h3, h4, h5, h6');
    layout.append(isProse ? decorateProse(cell) : decorateQuote(cell));
  });
  block.replaceChildren(layout);
}
