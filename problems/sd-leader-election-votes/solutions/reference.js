function leaderVotes(votes) {
  let bestId = votes[0][0], bestCnt = votes[0][1];
  for (let i = 1; i < votes.length; i++) {
    const [cid, cnt] = votes[i];
    if (cnt > bestCnt || (cnt === bestCnt && cid < bestId)) { bestId = cid; bestCnt = cnt; }
  }
  return bestId;
}
