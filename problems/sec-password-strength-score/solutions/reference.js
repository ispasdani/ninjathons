function passwordScore(password) {
  const lower = /[a-z]/.test(password);
  const upper = /[A-Z]/.test(password);
  const digit = /\d/.test(password);
  const special = /[^A-Za-z0-9]/.test(password);
  const checks = [password.length >= 8, lower, upper, digit, special];
  return checks.filter(Boolean).length;
}
