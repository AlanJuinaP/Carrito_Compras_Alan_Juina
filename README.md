
# Carrito de Compras - TDD con JavaScript

## Descripción

Este proyecto consiste en el desarrollo de un carrito de compras utilizando la metodología de Desarrollo Dirigido por Pruebas (TDD). Se utilizó JavaScript para implementar las funcionalidades y Vitest para ejecutar las pruebas automatizadas.

El objetivo es comprobar que el sistema permita administrar productos, calcular subtotales y totales, aplicar descuentos y validar los datos ingresados.

## Requisitos funcionales

- **RF-01:** Agregar productos con identificador, nombre, precio y cantidad positiva.
- **RF-02:** Calcular el subtotal y el total del carrito.
- **RF-03:** Aplicar descuentos entre 0 % y 100 %, evitando totales negativos.
- **RF-04:** Actualizar cantidades y eliminar productos.
- **RF-05:** Rechazar precios negativos, cantidades inválidas y descuentos fuera del rango permitido.

## Tecnologías utilizadas

- JavaScript
- Node.js
- Vitest
- Git y GitHub
- GitHub Actions

## Estructura del proyecto

```text
Carrito-Compras-TDD/
├── src/
│   └── carrito.js
├── tests/
│   ├── carrito.test.js
│   └── casos-de-prueba.md
├── .github/
│   └── workflows/
│       └── tests.yml
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Instalación

1. Clonar el repositorio:

```bash
git clone https://github.com/AlanJuinaP/Carrito_Compras_Alan_Juina.git
```

2. Ingresar a la carpeta:

```bash
cd Carrito_Compras_Alan_Juina
```

3. Instalar las dependencias:

```bash
npm install
```

## Ejecución de pruebas

Para ejecutar las pruebas automatizadas:

```bash
npm test
```

Para ejecutar las pruebas una sola vez:

```bash
npm test -- --run
```

## Cobertura de pruebas

Para generar el informe de cobertura:

```bash
npm run coverage
```

La cobertura permite revisar qué partes del código fueron ejecutadas durante las pruebas y detectar posibles áreas que necesitan mayor verificación.

## Integración continua

El proyecto utiliza GitHub Actions para ejecutar automáticamente las pruebas cuando se realiza un `push` o un `pull request` hacia la rama `main`.

El flujo realiza las siguientes actividades:

1. Obtiene el código del repositorio.
2. Configura Node.js.
3. Instala las dependencias.
4. Ejecuta las pruebas automatizadas.
5. Genera el informe de cobertura.

## Resultados

El proyecto cuenta con 23 pruebas automatizadas, las cuales fueron ejecutadas correctamente mediante Vitest y GitHub Actions.

## Repositorio

https://github.com/AlanJuinaP/Carrito_Compras_Alan_Juina
