function runCvForm(events) {
  const sections = { general: { name: "", email: "" }, education: { school: "", year: "" }, work: { company: "", role: "" } };
  const drafts = {};
  const out = [];
  const show = (s) => s + ": " + Object.entries(sections[s]).map(([k, v]) => k + "=" + (v || "-")).join(", ");
  for (const ev of events) {
    const [cmd, section, field, ...rest] = ev.split(" ");
    if (cmd === "edit") { if (!drafts[section]) drafts[section] = { ...sections[section] }; }
    else if (cmd === "change") { if (drafts[section]) drafts[section][field] = rest.join(" "); else out.push("error: " + section + " is not being edited"); }
    else if (cmd === "submit") { if (drafts[section]) { sections[section] = drafts[section]; delete drafts[section]; } }
    else if (cmd === "cancel") delete drafts[section];
    else if (cmd === "show") out.push(show(section) + (drafts[section] ? " (editing)" : ""));
  }
  return out;
}
