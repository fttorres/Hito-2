import { renderIcon } from '../../utils/icon.utils';
import { Timer, Flame } from 'lucide';

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/**
  * Calcula la diferencia de tiempo hacia la fecha de inicio del festival.
  */
export function calculateTimeRemaining(targetDateIso: string): CountdownTime {
  const targetTime = new Date(targetDateIso).getTime();
  const now = Date.now();
  const diff = Math.max(0, targetTime - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds };
}

/**
  * Genera el HTML declarativo de la cuenta regresiva.
  */
export function renderCountdownHtml(time: CountdownTime): string {
  const timerIcon = renderIcon(Timer, 'w-4 h-4 text-emerald-400 animate-pulse');
  const flameIcon = renderIcon(Flame, 'w-3.5 h-3.5 text-amber-500');

  const pad = (n: number) => String(n).padStart(2, '0');

  return `
    <div class="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900/90 border border-emerald-500/40 shadow-[0_0_15px_rgba(52,211,153,0.15)] text-xs font-black tracking-wider uppercase">
      <div class="flex items-center gap-1.5 text-emerald-400">
        ${timerIcon}
        <span class="text-white font-extrabold text-sm md:text-base">FALTAN ${time.days} DÍAS</span>
      </div>
      <span class="text-zinc-600 hidden sm:inline">|</span>
      <div class="flex items-center gap-1 text-zinc-300 font-mono text-xs">
        ${flameIcon}
        <span class="text-amber-400 font-bold">${pad(time.hours)}h</span>:
        <span class="text-amber-400 font-bold">${pad(time.minutes)}m</span>:
        <span class="text-emerald-400 font-bold">${pad(time.seconds)}s</span>
      </div>
    </div>
  `;
}

/**
  * Crea e instancia un elemento interactivo con temporizador dinámico en vivo.
  */
export function createCountdownElement(targetDateIso: string): HTMLElement {
  const container = document.createElement('div');
  container.className = 'w-fit';

  const update = () => {
    const time = calculateTimeRemaining(targetDateIso);
    container.innerHTML = renderCountdownHtml(time);
  };

  update();
  setInterval(update, 1000);

  return container;
}
