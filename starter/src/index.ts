import type{ SolicitudTraslado, Conductor } from './types';
import { calcularCotizacion, cambiarEstado } from './utils';

// 1. Crear un conductor
const conductorPro: Conductor = {
  id: "C-99",
  nombre: "Carlos Mudanzas",
  licencia: "Clase A",
  disponible: true
};

// 2. Crear una solicitud (Entidad Principal)
const miMudanza: SolicitudTraslado = {
  id: "MUD-2024",
  cliente: "Ana García",
  origen: "Sector Norte",
  destino: "Sector Sur",
  estado: 'pendiente',
  tipoVehiculo: 'mediano',
  tarifaBase: 2000,
  inventario: [
    { id: 1, nombre: "Refrigerador", pesoKg: 80, esFragil: false },
    { id: 2, nombre: "Espejo gigante", pesoKg: 10, esFragil: true }
  ],
  conductorAsignado: conductorPro
};

// 3. Probar funciones
console.log("--- Sistema de Gestión MudaTech ---");
const total = calcularCotizacion(miMudanza);
console.log(`Cliente: ${miMudanza.cliente}`);
console.log(`Total a pagar: $${total}`);

cambiarEstado(miMudanza, 'en-ruta');