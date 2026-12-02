function rcTauMicro(rOhms, cNano) {
  return Math.floor((rOhms * cNano) / 1000);
}

