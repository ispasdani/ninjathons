function validateSignup(username, email, password, confirm) {
  const errors = [];
  if (!username) errors.push("username: required");
  else if (username.length < 3 || username.length > 20) errors.push("username: 3 to 20 characters");
  else if (!/^[a-z0-9_]+$/.test(username)) errors.push("username: lowercase letters, digits and _ only");
  if (!email) errors.push("email: required");
  else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) errors.push("email: invalid");
  if (!password) errors.push("password: required");
  else {
    if (password.length < 8) errors.push("password: at least 8 characters");
    else if (!/[A-Z]/.test(password)) errors.push("password: needs an uppercase letter");
    if (!/[0-9]/.test(password)) errors.push("password: needs a digit");
    if (username && password.toLowerCase().includes(username.toLowerCase())) errors.push("password: must not contain the username");
  }
  if (confirm !== password) errors.push("confirm: does not match");
  return errors;
}
