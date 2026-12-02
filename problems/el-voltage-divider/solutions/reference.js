function voltageDivider(vinMilli, r1, r2) {
  return Math.floor((vinMilli * r2) / (r1 + r2));
}

