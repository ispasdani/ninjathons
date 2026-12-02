function setCookieFlags(name, value, secure, httpOnly) {
  let s = name + "=" + value;
  if (secure) s += "; Secure";
  if (httpOnly) s += "; HttpOnly";
  return s;
}
