function renderInbox(stateJson) {
  const s = JSON.parse(stateJson);
  const out = [];
  out.push("Inbox" + (s.unread !== null ? " (" + s.unread + ")" : ""));
  if (s.loading) { out.push("Loading…"); return out; }
  if (s.error) { out.push("Error: " + s.error); out.push("[Retry]"); return out; }
  if (!s.messages.length) { out.push(s.filter ? "No messages match \"" + s.filter + "\"" : "Your inbox is empty"); return out; }
  for (const m of s.messages) out.push((m.read ? "  " : "• ") + m.from + ": " + m.subject + (m.starred ? " ★" : ""));
  if (s.hasMore) out.push("[Load more]");
  return out;
}
