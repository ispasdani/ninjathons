function cartReducer(state, action) {
  switch (action.type) {
    case "add": {
      const existing = state.items.find((i) => i.id === action.id);
      const qty = Math.min(99, (existing?.qty ?? 0) + action.qty);
      if (existing) return { ...state, items: state.items.map((i) => (i.id === action.id ? { ...i, qty, price: action.price } : i)) };
      return { ...state, items: [...state.items, { id: action.id, price: action.price, qty }] };
    }
    case "setQty":
      if (action.qty <= 0) return { ...state, items: state.items.filter((i) => i.id !== action.id) };
      return { ...state, items: state.items.map((i) => (i.id === action.id ? { ...i, qty: Math.min(99, action.qty) } : i)) };
    case "remove":
      return { ...state, items: state.items.filter((i) => i.id !== action.id) };
    case "coupon":
      return { ...state, coupon: action.code };
    case "clear":
      return { items: [], coupon: null };
    default:
      return state;
  }
}
function runCart(actions) {
  let state = { items: [], coupon: null };
  const out = [];
  for (const a of actions) {
    state = cartReducer(state, JSON.parse(a));
    const count = state.items.reduce((s, i) => s + i.qty, 0);
    const subtotal = state.items.reduce((s, i) => s + i.qty * i.price, 0);
    const discount = state.coupon === "SAVE10" ? Math.floor(subtotal / 10) : state.coupon === "FIVEOFF" && subtotal >= 2000 ? 500 : 0;
    const shipping = subtotal - discount >= 5000 || count === 0 ? 0 : 499;
    out.push(count + " items, total " + (subtotal - discount + shipping));
  }
  return out;
}
