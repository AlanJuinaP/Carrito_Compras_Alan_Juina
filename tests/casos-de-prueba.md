
# Matriz de casos de prueba – Carrito de Compras

## Requisito RF-01: Agregar productos

| ID | Tipo | Descripción | Resultado esperado |
|---|---|---|---|
| CP-01 | Normal | Agregar un producto con ID, nombre, precio y cantidad válidos. | El producto se agrega correctamente. |
| CP-02 | Normal | Agregar dos productos diferentes. | Ambos productos quedan registrados. |
| CP-03 | Borde | Agregar un producto con cantidad igual a 1. | El producto se agrega correctamente. |
| CP-04 | Inválido | Agregar un producto sin nombre. | Se muestra un error indicando que el nombre es obligatorio. |
| CP-22 | Inválido | Agregar un producto sin identificador. | Se muestra un error indicando que el identificador es obligatorio. |

## Requisito RF-02: Calcular subtotal y total

| ID | Tipo | Descripción | Resultado esperado |
|---|---|---|---|
| CP-05 | Normal | Calcular el subtotal de un producto. | Se obtiene el precio multiplicado por la cantidad. |
| CP-06 | Normal | Calcular el total de varios productos. | Se obtiene la suma de los subtotales. |
| CP-07 | Borde | Calcular el subtotal de un producto con precio cero. | El subtotal es cero. |
| CP-08 | Borde | Calcular el total de un carrito vacío. | El total es cero. |

## Requisito RF-03: Aplicar descuentos

| ID | Tipo | Descripción | Resultado esperado |
|---|---|---|---|
| CP-09 | Normal | Aplicar un descuento del 10 %. | El total se reduce correctamente. |
| CP-10 | Borde | Aplicar un descuento del 0 %. | El total permanece igual. |
| CP-11 | Borde | Aplicar un descuento del 100 %. | El total queda en cero. |
| CP-12 | Inválido | Aplicar un descuento superior al 100 %. | Se muestra un error de validación. |
| CP-13 | Inválido | Aplicar un descuento negativo. | Se muestra un error de validación. |

## Requisito RF-04: Actualizar cantidades y eliminar productos

| ID | Tipo | Descripción | Resultado esperado |
|---|---|---|---|
| CP-14 | Normal | Actualizar la cantidad de un producto existente. | La nueva cantidad queda registrada. |
| CP-15 | Normal | Eliminar un producto existente. | El producto desaparece del carrito. |
| CP-16 | Borde | Intentar eliminar un producto que no existe. | Se informa que el producto no existe. |
| CP-17 | Borde | Intentar actualizar un producto que no existe. | Se informa que el producto no existe. |
| CP-23 | Inválido | Actualizar un producto con una cantidad no positiva. | Se muestra un error de validación. |

## Requisito RF-05: Validar datos incorrectos

| ID | Tipo | Descripción | Resultado esperado |
|---|---|---|---|
| CP-18 | Inválido | Agregar un producto con precio negativo. | Se muestra un error de validación. |
| CP-19 | Inválido | Agregar un producto con cantidad cero. | Se muestra un error de validación. |
| CP-20 | Inválido | Agregar un producto con cantidad negativa. | Se muestra un error de validación. |
| CP-21 | Inválido | Agregar un producto con precio no numérico. | Se muestra un error de validación. |

---

## Observaciones

Los 23 casos de prueba contemplan escenarios normales, de borde e inválidos para verificar el comportamiento del carrito de compras.

Las pruebas permiten comprobar tanto las funcionalidades principales como las validaciones de datos incorrectos. Los casos se implementaron utilizando Vitest y se desarrollaron mediante el enfoque de Desarrollo Dirigido por Pruebas (TDD), aplicando los ciclos RED, GREEN y REFACTOR.
