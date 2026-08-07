import {
  type Artist,
  FestivalDay,
  ShowStatus,
  type ReservationPayload,
  type ReservationResponse,
  HttpError,
  ValidationError,
} from '../models';
import { APP_CONFIG } from '../config/app.config';

export class FestivalService {
  private static readonly DATA_URL = APP_CONFIG.ARTISTS_DATA_URL;

  /**
   * Utilidad privada para simular latencia de red en milisegundos.
   */
  private static delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Obtiene la información general y fecha de inicio del festival de forma asíncrona mediante fetch.
   */
  static async getFestivalInfo(): Promise<{ name: string; startDate: string; countdownLabel: string }> {
    try {
      const response = await fetch(`${this.DATA_URL}?t=${Date.now()}`);
      if (!response.ok) {
        throw new HttpError(response.status, response.statusText);
      }
      return {
        name: 'Festival Desafío Latam 2026',
        startDate: APP_CONFIG.FESTIVAL_START_DATE,
        countdownLabel: '¡Faltan pocos días para el inicio!',
      };
    } catch {
      return {
        name: 'Festival Desafío Latam 2026',
        startDate: APP_CONFIG.FESTIVAL_START_DATE,
        countdownLabel: '¡Faltan pocos días para el inicio!',
      };
    }
  }

  /**
   * Obtiene todos los artistas del festival desde la fuente de datos.
   * Implementa async/await con try/catch de red y lanzamiento de errores fuertemente tipados.
   */
  static async getAllArtists(
    delayMs: number = APP_CONFIG.SIMULATED_NETWORK_DELAY_MS,
  ): Promise<Artist[]> {
    if (delayMs > 0) {
      await this.delay(delayMs);
    }

    let response: Response;
    try {
      response = await fetch(`${this.DATA_URL}?t=${Date.now()}`);
    } catch {
      throw new Error(
        'Error de red: No se pudo conectar con el servidor. Compruebe su conexión a internet.',
      );
    }

    if (!response.ok) {
      throw new HttpError(
        response.status,
        response.statusText,
        `Error HTTP al obtener los artistas: status ${response.status} (${response.statusText})`,
      );
    }

    const rawData = await response.json();

    if (!Array.isArray(rawData)) {
      throw new ValidationError(
        'La respuesta de artistas no tiene un formato válido (se esperaba un array).',
      );
    }

    // Sets estáticos para Lookups O(1)
    const validDays = new Set<FestivalDay>(Object.values(FestivalDay));
    const validStatuses = new Set<ShowStatus>(Object.values(ShowStatus));

    // Transformación y parseo seguro de datos — cero uso de any
    return rawData.map(
      (item: Record<string, unknown>): Artist => {
        const dayVal = item['day'] as FestivalDay;
        const statusVal = item['status'] as ShowStatus;

        return {
          id: String(item['id'] ?? ''),
          name: String(item['name'] ?? 'Artista desconocido'),
          day: validDays.has(dayVal) ? dayVal : FestivalDay.JUEVES,
          time: String(item['time'] ?? ''),
          status: validStatuses.has(statusVal) ? statusVal : ShowStatus.PROGRAMADO,
          imageUrl: item['imageUrl'] ? String(item['imageUrl']) : undefined,
          isFeatured: Boolean(item['isFeatured']),
        };
      },
    );
  }

  /**
   * Agrupa artistas por día en un solo paso O(N).
   */
  static groupArtistsByDay(artists: Artist[]): Map<FestivalDay, Artist[]> {
    const grouped = new Map<FestivalDay, Artist[]>([
      [FestivalDay.JUEVES, []],
      [FestivalDay.VIERNES, []],
      [FestivalDay.SABADO, []],
    ]);

    for (let i = 0; i < artists.length; i++) {
      const artist = artists[i];
      const dayList = grouped.get(artist.day);
      if (dayList) {
        dayList.push(artist);
      } else {
        grouped.set(artist.day, [artist]);
      }
    }

    return grouped;
  }

  /**
   * Filtra artistas por día del festival.
   */
  static getArtistsByDay(artists: Artist[], day: FestivalDay): Artist[] {
    return artists.filter((a) => a.day === day);
  }

  /**
   * Obtiene el artista destacado del festival.
   */
  static getFeaturedArtist(artists: Artist[]): Artist | null {
    if (artists.length === 0) return null;
    return artists.find((a) => a.isFeatured) || artists[0];
  }

  /**
   * Simula el envío de una reserva al servidor.
   * Implementa async/await con try/catch y validación de payload.
   */
  static async submitReservation(
    payload: ReservationPayload,
  ): Promise<ReservationResponse> {
    // Simular latencia de red
    await this.delay(2000);

    // Validación de negocio en servidor simulado
    if (!payload.rut || payload.rut.trim().length === 0) {
      throw new ValidationError('El RUT es obligatorio para realizar la reserva.');
    }

    if (payload.cantidad < 1 || payload.cantidad > 9) {
      throw new ValidationError('La cantidad debe ser entre 1 y 9 entradas.');
    }

    // Simular respuesta exitosa del servidor
    return {
      success: true,
      message: `Reserva confirmada para ${payload.cantidad} entrada(s).`,
      reservationId: `RSV-${Date.now()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
    };
  }
}
