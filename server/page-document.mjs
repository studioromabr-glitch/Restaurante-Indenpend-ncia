const escapeHtml = (value) =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ],
  );
export function pageDocument(template, metadata, canonical = "") {
  let html = template.replace(
    /<title>[\s\S]*?<\/title>/i,
    () => `<title>${escapeHtml(metadata.title)}</title>`,
  );
  for (const [attribute, key, content] of [
    ["name", "description", metadata.description],
    ["property", "og:title", metadata.title],
    ["property", "og:description", metadata.description],
  ]) {
    const pattern = new RegExp(
      `<meta\\s+[^>]*${attribute}="${key}"[^>]*>`,
      "i",
    );
    html = html.replace(
      pattern,
      () => `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`,
    );
  }
  if (canonical)
    html = html.replace(
      "</head>",
      `<link rel="canonical" href="${escapeHtml(canonical)}" /></head>`,
    );
  return html;
}
