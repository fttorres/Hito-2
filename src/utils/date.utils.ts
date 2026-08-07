/**
 * Formatea una fecha a cadena legible en español (ej. "14 de agosto de 2026").
 */
export function formatDate(date?: Date): string {
  if (!date || !(date instanceof Date) || isNaN(date.getTime())) {
    return 'Fecha por confirmar';
  }
  try {
    return date.toLocaleDateString('es-CL', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return 'Fecha por confirmar';
  }
}

/**
 * Formatea una hora de tipo string 'HH:mm' a formato legible.
 */
export function formatTime(time?: string): string {
  if (!time || typeof time !== 'string') {
    return 'Hora por confirmar';
  }
  return `${time} hrs`;
}
