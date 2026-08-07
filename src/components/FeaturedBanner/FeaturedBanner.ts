import type { Artist } from '../../models';
import { renderIcon } from '../../utils/icon.utils';
import { formatTime } from '../../utils/date.utils';
import { Music, Clock, Star } from 'lucide';

/**
 * Genera el HTML del banner del artista destacado del festival.
 */
export function generateFeaturedBannerHtml(artist: Artist): string {
  const starIcon = renderIcon(Star, 'w-4 h-4 text-amber-400');
  const musicIcon = renderIcon(Music, 'w-4 h-4 text-amber-400');
  const clockIcon = renderIcon(Clock, 'w-3.5 h-3.5 text-zinc-300');

  const bgStyle = artist.imageUrl 
    ? `background-image: url('${artist.imageUrl}'); background-size: cover; background-position: center 30%;`
    : '';

  const imageOverlay = artist.imageUrl
    ? `<div class="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-zinc-950/30"></div>`
    : `<div class="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent"></div>`;

  return `
    <div class="relative w-full h-48 md:h-72 mb-6 rounded-xl overflow-hidden bg-gradient-to-br from-amber-950/80 via-zinc-900 to-zinc-950 border border-amber-800/50 group" style="${bgStyle}">
      ${imageOverlay}
      <div class="absolute top-0 right-0 w-48 h-48 bg-amber-500/20 rounded-full blur-3xl"></div>
      
      <div class="relative h-full flex flex-col justify-end p-5 md:p-6 gap-1.5">
        <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-black uppercase tracking-widest bg-amber-950/90 text-amber-400 border border-amber-700 w-fit">
          ${starIcon}
          ARTISTA DESTACADO
        </span>
        <h2 class="text-2xl md:text-3xl font-black text-white uppercase tracking-tight leading-tight">
          ${artist.name}
        </h2>
        <div class="flex items-center gap-4 text-sm text-zinc-300">
          <span class="flex items-center gap-1.5">
            ${musicIcon}
            <span class="font-bold text-amber-400">${artist.day}</span>
          </span>
          <span class="flex items-center gap-1.5">
            ${clockIcon}
            ${formatTime(artist.time)}
          </span>
        </div>
      </div>
    </div>
  `;
}

/**
 * Crea e instancia un nodo HTMLElement seguro para el banner destacado.
 */
export function createFeaturedBannerElement(artist: Artist): HTMLElement {
  try {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = generateFeaturedBannerHtml(artist).trim();
    const element = tempDiv.firstElementChild as HTMLElement | null;

    if (!element) {
      throw new Error('No se pudo generar el banner destacado.');
    }

    return element;
  } catch (error) {
    console.error('[Festival] Error al crear banner destacado:', error);
    const fallback = document.createElement('div');
    fallback.className = 'w-full h-48 mb-6 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500 text-sm';
    fallback.textContent = 'No se pudo cargar el artista destacado.';
    return fallback;
  }
}
