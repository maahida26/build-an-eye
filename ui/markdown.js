// Only the markup generated here becomes HTML. Pasted HTML stays literal.
export function escape(text) {
  return String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

export function inline(text) {
  return escape(text)
    .replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
}

export function plain(text) {
  return text.replace(/(\*{1,3})([^*]+)\1/g, '$2');
}

export function blocks(text) {
  const parts = [];
  let paragraph = [], bullets = [];
  function flush() {
    if (paragraph.length) parts.push('<p>' + inline(paragraph.join(' ')) + '</p>');
    if (bullets.length) parts.push('<ul>' + bullets.map(x => '<li>' + inline(x) + '</li>').join('') + '</ul>');
    paragraph = [];
    bullets = [];
  }
  for (const line of text.split('\n').map(s => s.trim())) {
    const item = line.match(/^[-*]\s+(.+)/);
    if (!line) flush();
    else if (item) {
      if (paragraph.length) flush();
      bullets.push(item[1]);
    } else {
      if (bullets.length) flush();
      paragraph.push(line);
    }
  }
  flush();
  return parts.join('');
}
