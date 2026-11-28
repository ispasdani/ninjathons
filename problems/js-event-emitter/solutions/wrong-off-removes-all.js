const Emitter = (() => {
  function create() {
    const handlers = {};
    return {
      on(evt, id) {
        (handlers[evt] ??= []).push(id);
      },
      off(evt, id) {
        const list = handlers[evt];
        if (!list) return;
        const i = list.indexOf(id);
        if (i !== -1) handlers[evt] = list.filter((h) => h !== id);
      },
      once(evt, id) {
        (handlers[evt] ??= []).push("once:" + id);
      },
      emit(evt) {
        const list = handlers[evt] ?? [];
        const called = list.map((h) => (h.startsWith("once:") ? h.slice(5) : h));
        handlers[evt] = list.filter((h) => !h.startsWith("once:"));
        return called.length ? called.join(",") : "-";
      },
    };
  }
  return { create };
})();
function runEmitter(ops) {
  const e = Emitter.create();
  const out = [];
  for (const op of ops) {
    const [cmd, evt, id] = op.split(" ");
    if (cmd === "emit") out.push(e.emit(evt));
    else e[cmd](evt, id);
  }
  return out;
}
