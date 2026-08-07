// Enum estricto para los días del festival
export enum FestivalDay {
  JUEVES = 'JUEVES',
  VIERNES = 'VIERNES',
  SABADO = 'SABADO',
}

// Enum estricto para el estado del show
export enum ShowStatus {
  PROGRAMADO = 'PROGRAMADO',
  EN_VIVO = 'EN_VIVO',
  FINALIZADO = 'FINALIZADO',
  CANCELADO = 'CANCELADO',
}

// Enum estricto para el estado de la reserva
export enum ReservationStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

// Interfaz del artista
export interface Artist {
  id: string;
  name: string;
  day: FestivalDay;
  time: string;
  status: ShowStatus;
  imageUrl?: string;
  isFeatured?: boolean;
}

// Interfaz del payload de reserva (tipado estricto, sin any)
export interface ReservationPayload {
  rut: string;
  cantidad: number;
  artistId?: string;
}

// Interfaz de la respuesta de reserva
export interface ReservationResponse {
  success: boolean;
  message: string;
  reservationId: string;
}

// Clases de error personalizadas para el consumo asíncrono de APIs
export class HttpError extends Error {
  constructor(
    public status: number,
    public statusText: string,
    message?: string,
  ) {
    super(message || `Error HTTP status ${status}: ${statusText}`);
    this.name = 'HttpError';
  }
}

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

