function kategoriTensi(sistolik, diastolik) {
  const sys = Number(sistolik);
  const dia = Number(diastolik);
  if (sys >= 180 || dia >= 120) return 'Krisis Hipertensi';
  if (sys >= 160 || dia >= 100) return 'Hipertensi Tk. 2';
  if (sys >= 140 || dia >= 90)  return 'Hipertensi Tk. 1';
  if (sys >= 120 || dia >= 80)  return 'Pra-hipertensi';
  return 'Normal';
}

function perluAlert(sistolik, diastolik) {
  const sys = Number(sistolik);
  const dia = Number(diastolik);
  return sys >= 180 || dia >= 120;
}

function tingkatAlert(sistolik, diastolik) {
  const sys = Number(sistolik);
  const dia = Number(diastolik);
  if (sys >= 180 || dia >= 120) return 'krisis_hipertensi';
  if (sys >= 140 || dia >= 90) return 'waspada';
  return null; // Normal / Pra-hipertensi: tidak membuat record Alert
}

export { kategoriTensi, perluAlert, tingkatAlert };