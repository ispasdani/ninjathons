function ledResistor(vSupplyMilli, vLedMilli, iLedMilli) {
  if (iLedMilli <= 0 || vSupplyMilli <= vLedMilli) return 0;
  return Math.floor((vSupplyMilli - vLedMilli) / iLedMilli);
}

