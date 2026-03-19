# Dominio: Empresa de Mudanzas (MudaTech)

## Descripción
Este proyecto modela el proceso de logística de una empresa de traslados, desde la creación de la solicitud hasta la entrega final.

## Decisiones de Modelado
- **Type Unions**: Se usaron para `EstadoTraslado` y `CategoriaVehiculo` para restringir los valores a los procesos reales del negocio.
- **Interfaces**: Se separó `ObjetoInventario` de `SolicitudTraslado` para permitir que una mudanza contenga múltiples ítems.
- **Tipado Explícito**: Todas las funciones de cálculo tienen definidos sus parámetros y retornos para evitar errores de tipo `NaN` en las tarifas.