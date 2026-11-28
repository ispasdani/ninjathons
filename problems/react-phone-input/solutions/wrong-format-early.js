function phoneInput(keys) {
  let digits = "";
  const format = (d) => {
    if (d.length === 0) return "";
    if (d.length <= 3) return "(" + d;
    if (d.length <= 7) return "(" + d.slice(0, 3) + ") " + d.slice(3);
    return "(" + d.slice(0, 3) + ") " + d.slice(3, 6) + "-" + d.slice(6);
  };
  return keys.map((k) => {
    if (k === "Backspace") digits = digits.slice(0, -1);
    else if (k === "Clear") digits = "";
    else if (k.startsWith("Paste:")) digits = (digits + k.slice(6).replace(/\D/g, "")).slice(0, 10);
    else if (/^\d$/.test(k) && digits.length < 10) digits += k;
    return format(digits);
  });
}
