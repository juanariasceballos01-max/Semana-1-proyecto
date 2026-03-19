/**
 * TIPOS LITERALES Y UNIONES
 * Qué: Define estados y categorías permitidas.
 * Para: Evitar valores inválidos en el flujo de la mudanza.
 * Impacto: El autocompletado de TS te avisará si escribes mal un estado.
 */
export type EstadoTraslado = 'pendiente' | 'en-ruta' | 'entregado' | 'cancelado';
export type CategoriaVehiculo = 'pequeño' | 'mediano' | 'grande';

/**
 * INTERFACES
 * Qué: Estructuras de objetos principales.
 * Para: Modelar el inventario, conductores y la solicitud.
 * Impacto: Garantiza que todos los objetos tengan las propiedades necesarias.
 */
export interface ObjetoInventario {
  id: number;
  nombre: string;
  pesoKg: number;
  esFragil: boolean;
}

export interface Conductor {
  id: string;
  nombre: string;
  licencia: string;
  disponible: boolean;
}

export interface SolicitudTraslado {
  id: string;
  cliente: string;
  origen: string;
  destino: string;
  inventario: ObjetoInventario[];
  conductorAsignado?: Conductor;
  estado: EstadoTraslado;
  tipoVehiculo: CategoriaVehiculo;
  tarifaBase: number;
}