import type { Artist, ReservationPayload } from '../../models';
import { FestivalService } from '../../services/festival.service';
import { renderIcon } from '../../utils/icon.utils';
import { Ticket, User, CheckCircle2, AlertCircle } from 'lucide';

const RUT_REGEX = /^\d{1,2}\.?\d{3}\.?\d{3}-[\dkK]$/;

/**
 * Genera el HTML declarativo del formulario de reserva de entradas.
 * @param artist Artista opcional preseleccionado para la reserva.
 */
export function renderReservationForm(artist?: Artist): string {
  const artistBadge = artist
    ? `
      <div class="mb-4 p-3 bg-zinc-900/90 border border-zinc-800 rounded-lg flex items-center justify-between gap-3">
        <div class="flex items-center gap-2 overflow-hidden">
          <span class="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-amber-950 text-amber-400 border border-amber-800 shrink-0">
            SELECCIONADO
          </span>
          <span class="text-xs font-bold text-white truncate">${artist.name}</span>
        </div>
      </div>
    `
    : '';

  const ticketIcon = renderIcon(Ticket, 'w-5 h-5 text-amber-500');
  const userIcon = renderIcon(User, 'w-3.5 h-3.5 text-zinc-400');

  return `
    <section class="w-full bg-zinc-950 border border-zinc-800/90 rounded-xl p-5 md:p-6 shadow-xl relative overflow-hidden">
      <div class="absolute top-0 right-0 w-32 h-32 bg-amber-600/5 rounded-full blur-2xl pointer-events-none"></div>

      <header class="mb-4">
        <div class="flex items-center gap-2 mb-1">
          ${ticketIcon}
          <h2 class="text-lg md:text-xl font-black uppercase tracking-tight text-white">
            Reserva de Entradas
          </h2>
        </div>
        <p class="text-xs text-zinc-400">
          Cantidad por persona: mínimo 1, máximo 9. Debe ingresar su RUT.
        </p>
      </header>

      ${artistBadge}

      <form id="form-reserva" class="space-y-4" novalidate>
        <div class="space-y-1.5">
          <label for="rut" class="block text-xs font-extrabold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
            ${userIcon}
            <span>RUT</span>
          </label>
          <input 
            type="text" 
            id="rut" 
            name="rut" 
            class="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all duration-150" 
            placeholder="12.345.678-9" 
            required
          />
        </div>

        <div class="space-y-1.5">
          <label for="cantidad" class="block text-xs font-extrabold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5">
            ${renderIcon(Ticket, 'w-3.5 h-3.5 text-zinc-400')}
            <span>Cantidad de entradas</span>
          </label>
          <input 
            type="number" 
            id="cantidad" 
            name="cantidad" 
            class="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 transition-all duration-150" 
            min="1" 
            max="9" 
            placeholder="1" 
            required
          />
        </div>

        <div id="bloque-error" class="hidden text-xs font-bold text-red-400 bg-red-950/70 border border-red-800/80 rounded-lg p-3 flex items-center gap-2"></div>

        <button 
          type="submit" 
          id="btn-reservar"
          class="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-black text-xs md:text-sm uppercase tracking-wider border border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.3)] transition-all duration-150 cursor-pointer"
        >
          ${renderIcon(Ticket, 'w-4 h-4')}
          <span>Reservar Entradas</span>
        </button>
      </form>
    </section>
  `;
}

/**
 * Muestra el estado de éxito tras completar la reserva.
 */
function renderSuccessState(
  sectionElement: HTMLElement,
  rut: string,
  cantidad: number,
  reservationId: string,
  artist?: Artist,
): void {
  const checkIcon = renderIcon(CheckCircle2, 'w-8 h-8 text-amber-500 mb-1');
  const artistName = artist ? artist.name : 'Festival Desafío Latam 2026';

  sectionElement.innerHTML = `
    <div class="text-center py-6 px-4 flex flex-col items-center gap-2">
      ${checkIcon}
      <h3 class="text-lg font-black text-white uppercase tracking-tight">
        ¡Reserva Confirmada!
      </h3>
      <p class="text-xs text-zinc-300 max-w-md">
        Se han reservado <strong class="text-white font-extrabold">${cantidad} entrada(s)</strong> para 
        <strong class="text-amber-500 font-bold">${artistName}</strong>.
      </p>
      <p class="text-[11px] text-zinc-400 mt-1">
        RUT: <span class="text-zinc-200 font-semibold">${rut}</span> · 
        Código: <span class="text-amber-400 font-semibold">${reservationId}</span>
      </p>
      <button 
        type="button" 
        id="btn-nueva-reserva" 
        class="mt-4 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs font-extrabold uppercase tracking-wider rounded-lg border border-zinc-700 transition-colors cursor-pointer"
      >
        Realizar Otra Reserva
      </button>
    </div>
  `;

  const btnNuevaReserva = sectionElement.querySelector('#btn-nueva-reserva');
  btnNuevaReserva?.addEventListener('click', () => {
    const freshElement = createReservationFormElement(artist);
    sectionElement.replaceWith(freshElement);
  });
}

/**
 * Crea e instancia un elemento HTMLElement interactivo con validación de formulario.
 * Implementa: guardias de tipo para nodos, preventDefault, aserciones especializadas,
 * async/await con try/catch, y estados visuales de carga en el DOM.
 */
export function createReservationFormElement(
  artist?: Artist,
  onSubmitSuccess?: (data: ReservationPayload) => void,
): HTMLElement {
  const container = document.createElement('div');
  container.innerHTML = renderReservationForm(artist).trim();
  const sectionElement = container.firstElementChild as HTMLElement;

  // Captura segura de nodos DOM con guardias de tipo (querySelector con genéricos)
  const form = sectionElement.querySelector<HTMLFormElement>('#form-reserva');
  const rutInput = sectionElement.querySelector<HTMLInputElement>('#rut');
  const cantidadInput = sectionElement.querySelector<HTMLInputElement>('#cantidad');
  const errorBlock = sectionElement.querySelector<HTMLElement>('#bloque-error');
  const submitBtn = sectionElement.querySelector<HTMLButtonElement>('#btn-reservar');

  // Función interna para mostrar errores en el DOM
  const showError = (msg: string): void => {
    if (!errorBlock) return;
    const warningIcon = renderIcon(AlertCircle, 'w-4 h-4 shrink-0 text-red-400');
    errorBlock.innerHTML = `${warningIcon}<span>${msg}</span>`;
    errorBlock.classList.remove('hidden');
  };

  // Guardia de tipo: validar que todos los nodos fueron capturados correctamente
  if (form && rutInput && cantidadInput && errorBlock && submitBtn) {
    form.addEventListener('submit', async (event: SubmitEvent) => {
      // Neutralizar comportamiento por defecto del formulario mediante preventDefault
      event.preventDefault();
      errorBlock.classList.add('hidden');
      errorBlock.innerHTML = '';

      // Extracción limpia de datos con aserciones tipadas
      const rut = rutInput.value.trim();
      const cantidadVal = cantidadInput.value.trim();
      const cantidad = parseInt(cantidadVal, 10);

      // Validación de RUT
      if (!rut) {
        showError('El RUT es obligatorio.');
        rutInput.focus();
        return;
      }

      // Regex para validar formato de RUT chileno (con o sin puntos)
      if (!RUT_REGEX.test(rut)) {
        showError('Ingrese un RUT válido (ej: 12.345.678-9).');
        rutInput.focus();
        return;
      }

      // Validación de cantidad
      if (!cantidadVal || isNaN(cantidad)) {
        showError('Ingrese la cantidad de entradas.');
        cantidadInput.focus();
        return;
      }

      if (cantidad < 1 || cantidad > 9) {
        showError('La cantidad debe ser entre 1 y 9 entradas.');
        cantidadInput.focus();
        return;
      }

      // Construir payload tipado estricto (ReservationPayload)
      const payload: ReservationPayload = {
        rut,
        cantidad,
        artistId: artist?.id,
      };

      // Simulación asíncrona con bloques de control y estados de carga visual
      const originalBtnHtml = submitBtn.innerHTML;
      try {
        // Estado LOADING: inyectar spinner visual en el botón del DOM
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <svg class="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span>Procesando reserva...</span>
        `;
        submitBtn.classList.add('opacity-70', 'cursor-wait');

        // Llamada asíncrona simulada al servicio con async/await
        const response = await FestivalService.submitReservation(payload);

        // Estado SUCCESS: renderizar confirmación visual
        if (response.success) {
          renderSuccessState(sectionElement, rut, cantidad, response.reservationId, artist);
          if (onSubmitSuccess) {
            onSubmitSuccess(payload);
          }
        }
      } catch (error) {
        // Estado ERROR: mostrar error visual en el DOM con try/catch
        const errorMessage = error instanceof Error
          ? error.message
          : 'Error inesperado al procesar la reserva.';
        showError(errorMessage);

        // Restaurar botón a su estado original
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
        submitBtn.classList.remove('opacity-70', 'cursor-wait');
      }
    });
  }

  return sectionElement;
}
