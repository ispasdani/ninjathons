function jwtClaimsValid(exp, nbf, now) {
  if (now >= exp) return false;
  if (nbf !== 0 && now < nbf) return false;
  return true;
}
