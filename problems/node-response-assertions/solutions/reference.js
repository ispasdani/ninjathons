function checkExpectations(responseJson, expectations) {
  const res = JSON.parse(responseJson);
  const headers = Object.fromEntries(Object.entries(res.headers).map(([k, v]) => [k.toLowerCase(), v]));
  const get = (obj, path) => path.split(".").reduce((o, k) => (o == null ? undefined : o[/^\d+$/.test(k) ? Number(k) : k]), obj);
  const show = (v) => (v === undefined ? "undefined" : JSON.stringify(v));
  return expectations.map((e) => {
    const [kind, a, ...rest] = e.split(" ");
    const b = rest.join(" ");
    if (kind === "status") return res.status === Number(a) ? "ok" : "expected status " + a + ", got " + res.status;
    if (kind === "header") {
      const v = headers[a.toLowerCase()];
      if (v === undefined) return "expected header " + a + ", but it is missing";
      if (b.startsWith("/") && b.endsWith("/")) return new RegExp(b.slice(1, -1)).test(v) ? "ok" : "expected header " + a + " to match " + b + ", got " + JSON.stringify(v);
      return v === b ? "ok" : "expected header " + a + " to be " + JSON.stringify(b) + ", got " + JSON.stringify(v);
    }
    if (kind === "body") {
      const actual = get(res.body, a);
      let expected;
      try { expected = JSON.parse(b); } catch { return "bad expectation"; }
      return JSON.stringify(actual) === JSON.stringify(expected) ? "ok" : "expected body." + a + " to equal " + b + ", got " + show(actual);
    }
    if (kind === "length") {
      const actual = get(res.body, a);
      return Array.isArray(actual) && actual.length === Number(b) ? "ok" : "expected body." + a + " to have length " + b + ", got " + (Array.isArray(actual) ? actual.length : "not an array");
    }
    return "bad expectation";
  });
}
