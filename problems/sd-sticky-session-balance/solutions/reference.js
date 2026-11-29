function stickyBalance(nServers, sessionIds) {
  return sessionIds.map((sid) => {
    let h = 0;
    for (let i = 0; i < sid.length; i++) h += sid.charCodeAt(i);
    return h % nServers;
  });
}
