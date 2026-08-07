import { describe, it, expect } from 'vitest';
import { formatDate, formatTime } from '../utils/date.utils';

describe('date.utils', () => {
  describe('formatDate', () => {
    it('debe formatear una fecha válida a string en español (es-CL)', () => {
      const testDate = new Date(2026, 7, 14); // 14 de agosto de 2026
      const result = formatDate(testDate);
      expect(result).toContain('14');
      expect(result).toContain('agosto');
      expect(result).toContain('2026');
    });

    it('debe retornar "Fecha por confirmar" si la fecha es undefined o nula', () => {
      expect(formatDate(undefined)).toBe('Fecha por confirmar');
    });

    it('debe retornar "Fecha por confirmar" para un objeto Date inválido', () => {
      const invalidDate = new Date('fecha-invalida');
      expect(formatDate(invalidDate)).toBe('Fecha por confirmar');
    });
  });

  describe('formatTime', () => {
    it('debe formatear una cadena de hora válida añadiendo "hrs"', () => {
      expect(formatTime('20:30')).toBe('20:30 hrs');
      expect(formatTime('19:00')).toBe('19:00 hrs');
    });

    it('debe retornar "Hora por confirmar" para horas vacías o no válidas', () => {
      expect(formatTime(undefined)).toBe('Hora por confirmar');
      expect(formatTime('')).toBe('Hora por confirmar');
    });
  });
});
