function historyReducer(state, action) {
  const { past, present, future } = state;
  switch (action.type) {
    case "set":
      if (action.value === present) return state;
      return { past: [...past, present].slice(-action.limit), present: action.value, future: [] };
    case "undo":
      if (!past.length) return state;
      return { past: past.slice(0, -1), present: past[past.length - 1], future: [present, ...future] };
    case "redo":
      if (!future.length) return state;
      return { past: [...past, present], present: future[0], future: future.slice(1) };
    case "reset":
      return { past: [], present: action.value, future: [] };
    default:
      return state;
  }
}
function runHistory(initial, limit, actions) {
  let state = { past: [], present: initial, future: [] };
  return actions.map((a) => {
    const [type, value] = a.split(" ");
    state = historyReducer(state, { type, value, limit });
    return state.present + " (" + state.past.length + " back, " + state.future.length + " forward)";
  });
}
