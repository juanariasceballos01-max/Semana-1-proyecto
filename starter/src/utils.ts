import { SolicitudTraslado, EstadoTraslado } from './types.js';

/**
 * Qué: Calcula el precio final sumando extras.
 * Para: Determinar el cobro según fragilidad y tamaño de vehículo.
 * Impacto: Asegura un retorno tipo 'number' preciso para facturación.
 */
export function calcularCotizacion(solicitud: SolicitudTraslado): number {
  let extraFragilidad = solicitud.inventario.filter(obj => obj.esFragil).length * 25;
  let multiplicadorVehiculo = solicitud.tipoVehiculo === 'grande' ? 1.5 : 1;
  
  return (solicitud.tarifaBase + extraFragilidad) * multiplicadorVehiculo;
}

/**
 * Qué: Actualiza el estado de la mudanza.
 * Para: Controlar el ciclo de vida del servicio.
 * Impacto: Lanza un log informativo del cambio.
 */
export function cambiarEstado(solicitud: SolicitudTraslado, nuevoEstado: EstadoTraslado): void {
  solicitud.estado = nuevoEstado;
  console.log(`[LOG]: Mudanza ${solicitud.id} cambió a -> ${nuevoEstado.toUpperCase()}`);
}