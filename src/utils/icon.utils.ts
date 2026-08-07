import { createElement } from 'lucide';

const iconCache = new Map<string, string>();

/**
 * Convierte una definición de icono Lucide a una cadena SVG limpia de forma segura con caching.
 */
export function renderIcon(
  iconDef: Parameters<typeof createElement>[0],
  extraClass: string = '',
): string {
  if (!iconDef) return '';

  const cacheKey = `${(iconDef as { name?: string }).name || ''}_${extraClass}`;
  const cached = iconCache.get(cacheKey);
  if (cached) return cached;

  try {
    const iconEl = createElement(iconDef);
    if (extraClass) {
      iconEl.classList.add(...extraClass.split(' '));
    }
    const svgString = iconEl.outerHTML;
    iconCache.set(cacheKey, svgString);
    return svgString;
  } catch (error) {
    console.warn('[Festival] Error al renderizar icono:', error);
    return '';
  }
}

