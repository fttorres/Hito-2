/**
 * Genera el esqueleto de carga para el banner del artista destacado.
 */
export function createBannerSkeletonElement(): HTMLElement {
  const skeleton = document.createElement('div');
  skeleton.className =
    'w-full h-48 md:h-64 mb-6 rounded-xl bg-zinc-900 border border-zinc-800 animate-pulse flex flex-col justify-end p-6 gap-3';
  skeleton.innerHTML = `
    <div class="h-4 w-32 bg-zinc-800 rounded"></div>
    <div class="h-8 w-3/4 md:w-1/2 bg-zinc-800 rounded"></div>
    <div class="h-4 w-1/3 bg-zinc-800 rounded"></div>
  `;
  return skeleton;
}

/**
 * Genera esqueletos de carga para la parrilla del festival.
 */
export function createParrillaSkeleton(): HTMLElement {
  const container = document.createElement('div');
  container.className = 'space-y-8';

  for (let i = 0; i < 3; i++) {
    const daySection = document.createElement('div');
    daySection.className = 'animate-pulse';
    daySection.innerHTML = `
      <div class="h-6 w-24 bg-zinc-800 rounded mb-4"></div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div class="h-52 rounded-xl bg-zinc-900 border border-zinc-800 p-4 flex flex-col justify-between">
          <div class="space-y-2">
            <div class="h-5 w-3/4 bg-zinc-800 rounded"></div>
            <div class="h-4 w-1/2 bg-zinc-800 rounded"></div>
          </div>
          <div class="h-8 w-full bg-zinc-800 rounded mt-3"></div>
        </div>
        <div class="h-52 rounded-xl bg-zinc-900 border border-zinc-800 p-4 flex flex-col justify-between">
          <div class="space-y-2">
            <div class="h-5 w-3/4 bg-zinc-800 rounded"></div>
            <div class="h-4 w-1/2 bg-zinc-800 rounded"></div>
          </div>
          <div class="h-8 w-full bg-zinc-800 rounded mt-3"></div>
        </div>
        <div class="h-52 rounded-xl bg-zinc-900 border border-zinc-800 p-4 flex flex-col justify-between">
          <div class="space-y-2">
            <div class="h-5 w-3/4 bg-zinc-800 rounded"></div>
            <div class="h-4 w-1/2 bg-zinc-800 rounded"></div>
          </div>
          <div class="h-8 w-full bg-zinc-800 rounded mt-3"></div>
        </div>
      </div>
    `;
    container.appendChild(daySection);
  }

  return container;
}
