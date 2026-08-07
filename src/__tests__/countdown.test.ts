import { describe, it, expect } from 'vitest';
import { calculateTimeRemaining, renderCountdownHtml } from '../components/CountdownTimer';

describe('CountdownTimer Component', () => {
  it('debe calcular correctamente los días, horas, minutos y segundos faltantes', () => {
    // 7 días a partir de ahora
    const futureDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
    const time = calculateTimeRemaining(futureDate);

    expect(time.days).toBeGreaterThanOrEqual(6);
    expect(time.days).toBeLessThanOrEqual(7);
  });

  it('debe generar el HTML con la etiqueta "FALTAN X DÍAS"', () => {
    const time = { days: 7, hours: 12, minutes: 30, seconds: 45 };
    const html = renderCountdownHtml(time);

    expect(html).toContain('FALTAN 7 DÍAS');
    expect(html).toContain('12h');
    expect(html).toContain('30m');
    expect(html).toContain('45s');
  });
});
