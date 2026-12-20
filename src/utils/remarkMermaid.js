/**
 * Turns ```mermaid fences into <pre class="mermaid"> blocks holding the raw
 * source. src/scripts/diagrams.ts draws them in the browser as they near the
 * viewport, so pages never ship Mermaid's runtime up front.
 */
const escapeHtml = value =>
  value.replace(
    /[&<>"']/g,
    c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]
  );

export function remarkMermaid() {
  return tree => {
    const walk = node => {
      if (!node.children) return;
      node.children = node.children.flatMap(child => {
        if (child.type === "code" && child.lang === "mermaid") {
          return [
            {
              type: "html",
              value: `<pre class="mermaid">${escapeHtml(child.value)}</pre>`,
            },
          ];
        }
        walk(child);
        return [child];
      });
    };
    walk(tree);
  };
}
