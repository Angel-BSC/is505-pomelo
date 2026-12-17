// Regla del proyecto: porcentaje del presupuesto de horas usado por las sesiones.
// Se comparte entre la interfaz (dashboard.js) y las pruebas automáticas.
export function usedPercent(minutes, budgetHours) {
  if (!(budgetHours > 0)) return 0
  return Math.round(100 * minutes / (60 * budgetHours))
}
