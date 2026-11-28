function blogApi(users, requests) {
  const roles = new Map(users.map((u) => { const [t, name, role] = u.split(":"); return [t, { name, role }]; }));
  const posts = [];
  const comments = [];
  const out = [];
  for (const req of requests) {
    const parts = req.split(" ");
    const token = parts[0] === "-" ? null : parts[0];
    const method = parts[1], path = parts[2], text = parts.slice(3).join(" ");
    const user = token ? roles.get(token) : null;
    if (token && !user) { out.push("401 invalid token"); continue; }
    const seg = path.split("/").filter(Boolean);
    const post = seg[1] !== undefined ? posts[Number(seg[1]) - 1] : undefined;
    const visible = (p) => p && !p.deleted && (p.published || (user && (user.role === "admin" || user.name === p.author)));
    const canEdit = (p) => user && (user.role === "admin" || user.name === p.author);
    if (method === "GET" && seg.length === 1) {
      out.push("200 " + (posts.filter(visible).map((p) => p.id + (p.published ? "" : "*")).join(",") || "-"));
    } else if (method === "POST" && seg.length === 1) {
      if (!user) out.push("401 log in first");
      else if (user.role === "reader") out.push("403 authors only");
      else if (!text) out.push("422 text is required");
      else { posts.push({ id: posts.length + 1, author: user.name, text, published: false, deleted: false }); out.push("201 /posts/" + posts.length); }
    } else if (seg.length >= 2 && (!post || post.deleted)) {
      out.push("404 no such post");
    } else if (seg.length >= 2 && !visible(post)) {
      out.push("403 not your post");
    } else if (method === "GET" && seg.length === 2) {
      out.push("200 " + post.author + ": " + post.text + " (" + comments.filter((c) => c.post === post.id).length + " comments)");
    } else if (method === "POST" && seg[2] === "publish") {
      if (!user) out.push("401 log in first");
      else if (!canEdit(post)) out.push("403 not your post");
      else { post.published = true; out.push("200 published"); }
    } else if (method === "DELETE" && seg.length === 2) {
      if (!user) out.push("401 log in first");
      else if (!canEdit(post)) out.push("403 not your post");
      else { post.deleted = true; out.push("204"); }
    } else if (method === "POST" && seg[2] === "comments") {
      if (!post.published) out.push("409 post is not published");
      else if (!text) out.push("422 text is required");
      else { comments.push({ post: post.id, author: user ? user.name : "guest", text }); out.push("201 comment added"); }
    } else if (method === "GET" && seg[2] === "comments") {
      out.push("200 " + (comments.filter((c) => c.post === post.id).map((c) => c.author + ": " + c.text).join(" | ") || "-"));
    } else out.push("405 method not allowed");
  }
  return out;
}
