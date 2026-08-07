/**
 * Configuración global de la aplicación Festival Desafío Latam 2026.
 */
export const APP_CONFIG = {
  /**
   * Ruta a la fuente de datos de artistas (JSON estático).
   */
  ARTISTS_DATA_URL: './data/artistas.json',

  /**
   * Simulación de latencia de red en milisegundos para entornos de desarrollo.
   */
  SIMULATED_NETWORK_DELAY_MS: 1500,

  /**
   * Fecha oficial de inicio del Festival Desafío Latam 2026.
   */
  FESTIVAL_START_DATE: '2026-08-13T19:00:00-04:00',
} as const;
