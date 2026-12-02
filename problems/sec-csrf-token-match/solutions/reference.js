function csrfMatch(sessionToken, formToken) {
  return sessionToken === formToken;
}
