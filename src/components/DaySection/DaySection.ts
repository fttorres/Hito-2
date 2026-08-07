import type { Artist } from '../../models';
import { FestivalDay } from '../../models';
import { createArtistCardElement } from '../ArtistCard';
import { renderIcon } from '../../utils/icon.utils';
import { Calendar } from 'lucide';

/**
 * Mapeo de enum FestivalDay a etiquetas legibles en español.
 */
function getDayLabel(day: FestivalDay): string {
  switch (day) {
    case FestivalDay.JUEVES:
      return 'Jueves';
    case FestivalDay.VIERNES:
      return 'Viernes';
    case FestivalDay.SABADO:
      return 'Sábado';
  }
}

/**
 * Crea un elemento de sección visual para un día del festival con todos sus artistas.
 */
export function createDaySectionElement(day: FestivalDay, artists: Artist[]): HTMLElement {
  const section = document.createElement('section');
  section.className = 'mb-8';

  const calendarIcon = renderIcon(Calendar, 'w-5 h-5 text-amber-500');
  const dayLabel = getDayLabel(day);
  const artistCount = artists.length;

  // Header del día
  section.innerHTML = `
    <div class="flex items-center gap-3 mb-4 pb-2 border-b border-zinc-800/60">
      ${calendarIcon}
      <h3 class="text-xl font-black uppercase tracking-wider text-white">${dayLabel}</h3>
      <span class="text-[11px] font-extrabold uppercase tracking-wider text-amber-400 bg-amber-950/80 px-2.5 py-0.5 rounded border border-amber-800">
        ${artistCount} ${artistCount === 1 ? 'artista' : 'artistas'}
      </span>
    </div>
  `;

  // Grid de artistas
  const grid = document.createElement('div');
  grid.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch';

  artists.forEach((artist) => {
    try {
      const cardElement = createArtistCardElement(artist);
      grid.appendChild(cardElement);
    } catch (cardError) {
      console.error(
        `[Festival] Falló el renderizado del artista ID ${artist?.id}:`,
        cardError,
      );
    }
  });

  section.appendChild(grid);
  return section;
}
