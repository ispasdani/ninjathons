function buildMenuHtml(items) {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const sections = {};
  for (const line of items) {
    const [section, name, cents, tags] = line.split("|");
    (sections[section] ??= []).push({ name, cents: Number(cents), tags: tags ? tags.split(",") : [] });
  }
  let html = "";
  for (const [section, list] of Object.entries(sections)) {
    html += '<section><h2>' + esc(section) + '</h2><ul>';
    for (const it of list) {
      html += '<li><span class="name">' + esc(it.name) + '</span>';
      for (const t of it.tags) html += '<span class="tag">' + esc(t) + '</span>';
      html += '<span class="price">' + (it.cents / 100).toFixed(2) + '</span></li>';
    }
    html += '</ul></section>';
  }
  return html;
}
