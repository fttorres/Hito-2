import './styles/global.css';
import { FestivalService } from './services/festival.service';
import { FestivalBoardView } from './views/festivalBoard.view';

/**
 * Inicializa y orquesta la aplicación Festival Desafío Latam 2026.
 * Implementa async/await con try/catch y manejo de estados visuales.
 */
async function bootstrap(): Promise<void> {
  const view = new FestivalBoardView();

  try {
    // 1. Mostrar estado de carga (skeleton loaders)
    view.showLoading();

    // 2. Obtener datos de forma asíncrona (simula llamada a API externa)
    const artists = await FestivalService.getAllArtists();

    // 3. Manejo de estado vacío
    if (artists.length === 0) {
      view.showEmpty();
      return;
    }

    // 4. Renderizado exitoso de la parrilla del festival
    view.renderFestival(artists);
  } catch (error) {
    console.error('[Festival] Error crítico durante la inicialización:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'Error al cargar los artistas del festival.';
    view.showError(errorMessage, () => bootstrap());
  }
}

// Inicializar la aplicación utilizando Top-Level Await
await bootstrap();
