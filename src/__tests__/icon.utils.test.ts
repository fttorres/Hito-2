import { describe, it, expect } from 'vitest';
import { renderIcon } from '../utils/icon.utils';
import { Ticket } from 'lucide';

describe('icon.utils', () => {
  it('debe renderizar un icono Lucide a formato SVG', () => {
    const svg = renderIcon(Ticket, 'w-5 h-5 text-amber-500');
    expect(svg).toContain('<svg');
    expect(svg).toContain('class="');
    expect(svg).toContain('w-5');
    expect(svg).toContain('h-5');
  });

  it('debe utilizar la caché en llamadas repetidas con los mismos parámetros', () => {
    const svg1 = renderIcon(Ticket, 'w-4 h-4');
    const svg2 = renderIcon(Ticket, 'w-4 h-4');
    expect(svg1).toBe(svg2);
  });

  it('debe retornar cadena vacía si no se pasa definición de icono', () => {
    // @ts-expect-error probando valor nulo
    const result = renderIcon(null);
    expect(result).toBe('');
  });
});
