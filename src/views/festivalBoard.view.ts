import type { Artist } from '../models';
import { FestivalService } from '../services/festival.service';
import { createFeaturedBannerElement } from '../components/FeaturedBanner/FeaturedBanner';
import { createDaySectionElement } from '../components/DaySection/DaySection';
import { createBannerSkeletonElement, createParrillaSkeleton } from '../components/LoadingSkeleton/LoadingSkeleton';
import { createErrorStateElement, createEmptyStateElement } from '../components/StateViews/StateViews';
import { createReservationFormElement } from '../components/ReservationForm';
import { createCountdownElement } from '../components/CountdownTimer';

export class FestivalBoardView {
  private bannerContainer: HTMLElement | null;
  private parrillaContainer: HTMLElement | null;
  private contadorArtistasContainer: HTMLElement | null;
  private reservaContainer: HTMLElement | null;
  private cuentaRegresivaContainer: HTMLElement | null;
  private currentArtists: Artist[] = [];

  constructor() {
    this.bannerContainer = document.getElementById('contenedor-banner');
    this.parrillaContainer = document.getElementById('contenedor-parrilla');
    this.contadorArtistasContainer = document.getElementById('contador-artistas');
    this.reservaContainer = document.getElementById('contenedor-reserva');
    this.cuentaRegresivaContainer = document.getElementById('contenedor-cuenta-regresiva');

    this.initReservationListener();
  }

  /**
   * Renderiza la cuenta regresiva viva del festival consumiendo la información del servicio asíncrono.
   */
  async renderCountdown(): Promise<void> {
    if (!this.cuentaRegresivaContainer) return;
    try {
      const festivalInfo = await FestivalService.getFestivalInfo();
      const countdownElement = createCountdownElement(festivalInfo.startDate);
      this.cuentaRegresivaContainer.replaceChildren(countdownElement);
    } catch (error) {
      console.warn('[Festival] Error al cargar la cuenta regresiva:', error);
    }
  }

  /**
   * Configura la delegación de eventos una sola vez en el constructor para evitar fugas de memoria.
   */
  private initReservationListener(): void {
    if (!this.parrillaContainer) return;

    this.parrillaContainer.addEventListener('click', (event: Event) => {
      const target = event.target as HTMLElement;
      const button = target.closest('button');
      if (!button || button.disabled) return;

      const card = target.closest('[data-id]') as HTMLElement | null;
      const artistId = card?.getAttribute('data-id');

      if (artistId) {
        const selectedArtist = this.currentArtists.find((a) => a.id === artistId);
        if (selectedArtist) {
          this.renderReservationForm(selectedArtist);
          this.reservaContainer?.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }

  /**
   * Muestra esqueletos de carga visuales en los contenedores e ícono de spin en el contador.
   */
  showLoading(): void {
    if (this.contadorArtistasContainer) {
      this.contadorArtistasContainer.innerHTML = `
        <svg class="animate-spin h-3 w-3 text-amber-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span>Cargando artistas...</span>
      `;
    }

    if (this.bannerContainer) {
      this.bannerContainer.replaceChildren(createBannerSkeletonElement());
    }

    if (this.parrillaContainer) {
      this.parrillaContainer.replaceChildren(createParrillaSkeleton());
    }

    if (this.reservaContainer) {
      this.reservaContainer.replaceChildren();
    }
  }

  /**
   * Renderiza el formulario de reserva de entradas.
   */
  renderReservationForm(selectedArtist?: Artist): void {
    if (!this.reservaContainer) return;

    try {
      const formElement = createReservationFormElement(selectedArtist, (data) => {
        console.log('[Festival] Reserva realizada con éxito:', data);
      });
      this.reservaContainer.replaceChildren(formElement);
    } catch (formError) {
      console.error('[Festival] Error al renderizar formulario de reserva:', formError);
      this.reservaContainer.replaceChildren();
    }
  }

  /**
   * Renderiza el banner destacado, la parrilla día por día, y el formulario de reserva.
   */
  renderFestival(artists: Artist[]): void {
    if (!this.parrillaContainer) {
      console.error('[Festival] Error crítico: No se encontró "#contenedor-parrilla" en el DOM.');
      return;
    }

    this.currentArtists = artists;

    // Renderizar la cuenta regresiva en vivo del festival
    this.renderCountdown();

    // Actualizar el contador dinámico de artistas confirmados
    if (this.contadorArtistasContainer) {
      const count = artists.length;
      const label = count === 1 ? 'Artista Confirmado' : 'Artistas Confirmados';
      this.contadorArtistasContainer.innerHTML = `<span>${count} ${label}</span>`;
    }

    // 1. Renderizar Banner Destacado
    const featuredArtist = FestivalService.getFeaturedArtist(artists);
    if (this.bannerContainer && featuredArtist) {
      try {
        const bannerElement = createFeaturedBannerElement(featuredArtist);
        this.bannerContainer.replaceChildren(bannerElement);
      } catch (bannerError) {
        console.error('[Festival] Error al renderizar banner:', bannerError);
        this.bannerContainer.replaceChildren();
      }
    }

    // 2. Renderizar Parrilla Día por Día en 1 solo paso O(N)
    const fragment = document.createDocumentFragment();
    const groupedByDay = FestivalService.groupArtistsByDay(artists);

    groupedByDay.forEach((dayArtists, day) => {
      if (dayArtists.length > 0) {
        const daySectionElement = createDaySectionElement(day, dayArtists);
        fragment.appendChild(daySectionElement);
      }
    });

    this.parrillaContainer.replaceChildren(fragment);

    // 3. Renderizar Formulario de Reserva
    this.renderReservationForm();
  }

  /**
   * Muestra la vista de estado vacío cuando no hay artistas.
   */
  showEmpty(): void {
    if (this.contadorArtistasContainer) {
      this.contadorArtistasContainer.innerHTML = `<span>0 Artistas Confirmados</span>`;
    }
    if (this.bannerContainer) {
      this.bannerContainer.replaceChildren();
    }
    if (this.parrillaContainer) {
      this.parrillaContainer.replaceChildren(createEmptyStateElement());
    }
    if (this.reservaContainer) {
      this.reservaContainer.replaceChildren();
    }
  }

  /**
   * Muestra la vista de estado de error global.
   */
  showError(message: string, onRetry?: () => void): void {
    if (this.contadorArtistasContainer) {
      this.contadorArtistasContainer.innerHTML = `<span>0 Artistas Confirmados</span>`;
    }
    if (this.bannerContainer) {
      this.bannerContainer.replaceChildren();
    }
    if (this.parrillaContainer) {
      this.parrillaContainer.replaceChildren(createErrorStateElement(message, onRetry));
    }
    if (this.reservaContainer) {
      this.reservaContainer.replaceChildren();
    }
  }
}
