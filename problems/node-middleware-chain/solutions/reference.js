function runMiddleware(stack, requests) {
  const mws = stack.map((line) => {
    const [type, name, mount] = line.split(" ");
    return { type, name, mount: mount ?? "/" };
  });
  const applies = (mount, path) => mount === "/" || path === mount || path.startsWith(mount + "/");
  return requests.map((path) => {
    const log = [];
    let err = false;
    for (const mw of mws) {
      if (!applies(mw.mount, path)) continue;
      if (err) {
        if (mw.type === "catch") { log.push(mw.name); return log.join(" > ") + " | sent by " + mw.name; }
        continue;
      }
      if (mw.type === "catch") continue;
      log.push(mw.name);
      if (mw.type === "send") return log.join(" > ") + " | sent by " + mw.name;
      if (mw.type === "fail") err = true;
      if (mw.type === "throw") err = true;
      if (mw.type === "hang") return log.join(" > ") + " | hangs";
    }
    return (log.length ? log.join(" > ") + " | " : "") + (err ? "500 default error handler" : "404 default handler");
  });
}
