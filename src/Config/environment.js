const DEFAULT_API_URL = 'http://localhost:8081';

/**
 * Obtiene la URL base de la API desde la configuración del entorno.
 * Evita utilizar valores hardcodeados repartidos por la aplicación.
 * @returns {string}
 */
export function getApiUrl() {
  return import.meta.env.VITE_API_URL?.trim() || DEFAULT_API_URL;
}