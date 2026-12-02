function adcToMilliVolts(code, bits, vrefMilli) {
  return Math.floor((code * vrefMilli) / ((1 << bits) - 1));
}

