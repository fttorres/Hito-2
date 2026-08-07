import type { Artist } from '../../models';
import { ShowStatus } from '../../models';
import { renderIcon } from '../../utils/icon.utils';
import { formatTime } from '../../utils/date.utils';
import {
  Music,
  Clock,
  Ticket,
  Radio,
  CheckCircle2,
  XCircle,
  AlertTriangle,
} from 'lucide';

const STATUS_CONFIG_MAP: Record<ShowStatus, {
  label: string;
  badgeClass: string;
  buttonText: string;
  buttonDisabled: boolean;
  buttonClass: string;
  icon: typeof Radio;
}> = {
  [ShowStatus.EN_VIVO]: {
    label: 'EN VIVO ⚡',
    badgeClass:
      'bg-amber-950/90 text-amber-400 border border-amber-700 font-black tracking-widest animate-pulse shadow',
    buttonText: 'Ver Transmisión',
    buttonDisabled: false,
    buttonClass:
      'bg-amber-600 hover:bg-amber-500 text-white font-black uppercase tracking-wider border border-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.3)] cursor-pointer',
    icon: Radio,
  },
  [ShowStatus.PROGRAMADO]: {
    label: 'Programado',
    badgeClass:
      'bg-zinc-900/90 text-zinc-200 border border-zinc-700 font-extrabold tracking-wider shadow',
    buttonText: 'Comprar Entradas',
    buttonDisabled: false,
    buttonClass:
      'bg-zinc-100 hover:bg-white text-zinc-950 font-black uppercase tracking-wider border border-zinc-200 shadow-[0_0_12px_rgba(255,255,255,0.12)] cursor-pointer',
    icon: Ticket,
  },
  [ShowStatus.FINALIZADO]: {
    label: 'Finalizado',
    badgeClass:
      'bg-zinc-900/90 text-zinc-400 border border-zinc-800 font-bold uppercase shadow',
    buttonText: 'Show Finalizado',
    buttonDisabled: true,
    buttonClass:
      'bg-zinc-900 text-zinc-600 font-bold uppercase tracking-wider border border-zinc-800 cursor-not-allowed',
    icon: CheckCircle2,
  },
  [ShowStatus.CANCELADO]: {
    label: 'Cancelado',
    badgeClass:
      'bg-zinc-900/90 text-red-500 border border-red-900/80 font-bold uppercase line-through shadow',
    buttonText: 'Show Cancelado',
    buttonDisabled: true,
    buttonClass:
      'bg-zinc-900 text-zinc-600 font-bold uppercase tracking-wider border border-zinc-800 cursor-not-allowed',
    icon: XCircle,
  },
};

const DEFAULT_STATUS_CONFIG = {
  label: 'Por confirmar',
  badgeClass:
    'bg-zinc-900/90 text-zinc-200 border border-zinc-700 font-extrabold tracking-wider shadow',
  buttonText: 'Ver Detalles',
  buttonDisabled: false,
  buttonClass:
    'bg-zinc-100 hover:bg-white text-zinc-950 font-black uppercase tracking-wider border border-zinc-200 shadow-[0_0_12px_rgba(255,255,255,0.12)] cursor-pointer',
  icon: Ticket,
};

function getStatusConfig(status?: ShowStatus) {
  if (status && STATUS_CONFIG_MAP[status]) {
    return STATUS_CONFIG_MAP[status];
  }
  return { ...DEFAULT_STATUS_CONFIG, label: status || DEFAULT_STATUS_CONFIG.label };
}

/**
 * Genera el HTML declarativo y seguro de la tarjeta del artista.
 */
export function generateArtistCardHtml(artist: Artist): string {
  if (!artist) {
    return `
      <article class="h-full bg-zinc-950 border border-amber-600/40 rounded-xl p-5 text-center text-amber-400 flex flex-col justify-center">
        <p class="font-bold uppercase text-sm">Información del artista no disponible</p>
      </article>
    `;
  }

  const config = getStatusConfig(artist.status);
  const timeDisplay = formatTime(artist.time);
  const name = artist.name || 'Artista por confirmar';
  const id = artist.id || 'desconocido';

  const bgStyle = artist.imageUrl 
    ? `background-image: url('${artist.imageUrl}'); background-size: cover; background-position: center;`
    : '';

  const imageOverlay = artist.imageUrl
    ? `<div class="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-zinc-950/10 group-hover:bg-zinc-950/40 transition-colors duration-300"></div>`
    : `<div class="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent"></div>`;

  return `
    <article 
      class="group bg-zinc-950 border border-zinc-800/90 rounded-xl overflow-hidden shadow-lg hover:border-zinc-500 transition-all duration-200 flex flex-col justify-between h-full relative" 
      data-id="${id}"
    >
      <!-- Cabecera con gradiente decorativo e imagen -->
      <div class="relative w-full h-36 overflow-hidden bg-gradient-to-br from-amber-950/60 via-zinc-900 to-zinc-950 shrink-0" style="${bgStyle}">
        ${imageOverlay}
        <div class="absolute top-0 right-0 w-24 h-24 bg-amber-500/20 rounded-full blur-2xl"></div>
        <span class="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-bold uppercase ${config.badgeClass}">
          ${renderIcon(config.icon, 'w-3 h-3')}
          ${config.label}
        </span>
      </div>

      <!-- Cuerpo de la Tarjeta -->
      <div class="p-4 flex flex-col justify-between flex-grow gap-3">
        <header class="flex flex-col gap-1">
          <h3 class="text-base md:text-lg font-black text-white uppercase tracking-tight leading-snug group-hover:text-amber-500 transition-colors duration-150 line-clamp-2">
            ${name}
          </h3>
          <div class="flex items-center gap-1.5 text-amber-500 font-extrabold text-xs tracking-wider">
            ${renderIcon(Music, 'w-3.5 h-3.5 shrink-0 text-amber-500')}
            <span>${artist.day}</span>
          </div>
        </header>

        <div class="flex flex-col gap-1.5 pt-2.5 border-t border-zinc-800/80 text-xs text-zinc-300">
          <div class="flex items-center gap-2">
            ${renderIcon(Clock, 'w-3.5 h-3.5 text-zinc-400 shrink-0')}
            <span><strong class="text-zinc-400 font-semibold">Hora:</strong> ${timeDisplay}</span>
          </div>
        </div>

        <footer class="mt-auto pt-1">
          <button 
            class="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg font-black text-xs uppercase tracking-wider transition-all duration-150 ${config.buttonClass}" 
            ${config.buttonDisabled ? 'disabled' : ''}
            aria-label="${config.buttonText} para ${name}"
          >
            ${renderIcon(Ticket, 'w-3.5 h-3.5')}
            <span>${config.buttonText}</span>
          </button>
        </footer>
      </div>
    </article>
  `;
}

/**
 * Crea e instancia un nodo HTMLElement seguro para la tarjeta del artista.
 */
export function createArtistCardElement(artist: Artist): HTMLElement {
  try {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = generateArtistCardHtml(artist).trim();
    const element = tempDiv.firstElementChild as HTMLElement | null;

    if (!element) {
      throw new Error('No se pudo generar el elemento del DOM.');
    }

    return element;
  } catch (error) {
    let artistId = 'desconocido';
    try {
      artistId = String(artist?.id ?? 'desconocido');
    } catch {
      /* id getter también lanzó */
    }
    console.error(
      `[Festival] Error al crear la tarjeta del artista (${artistId}):`,
      error,
    );

    const fallbackArticle = document.createElement('article');
    fallbackArticle.className =
      'h-full bg-zinc-950 border border-amber-600/40 rounded-xl p-4 text-center text-amber-400 flex flex-col justify-center items-center gap-2';

    const icon = renderIcon(AlertTriangle, 'w-5 h-5 text-amber-400');
    fallbackArticle.innerHTML = `
      ${icon}
      <p class="text-xs font-black uppercase">No se pudo cargar este artista.</p>
    `;
    return fallbackArticle;
  }
}
