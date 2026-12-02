function passwordPolicy(password, minLen) {
  const lower = /[a-z]/.test(password);
  const upper = /[A-Z]/.test(password);
  const digit = /\d/.test(password);
  const special = /[^A-Za-z0-9]/.test(password);
  return [password.length >= minLen, lower, upper, digit, special];
}
