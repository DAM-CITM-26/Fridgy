
# 1. Productos

La entidad PRODUCTOS representa los alimentos almacenados en la nevera del usuario.

Cada producto contiene un identificador, un nombre, una cantidad, una unidad de medida y una fecha de caducidad.

| Campo | Tipo | Ejemplo |
|----------|---|---|
| id       | Number | 1 |
| nombre   | String | "Leche de avena" |
| cantidad | Number | 1 |
| unidad   | String | "l" |
| caduca   | String (AAAA-MM-DD) | "2026-11-18" |

## Ejemplo JSON

```json
{
  "id": 1,
  "nombre": "Leche de avena",
  "cantidad": 1,
  "unidad": "l",
  "caduca": "2026-11-18"
}
```



# 2. Recetas

La entidad RECETAS representa las recetas disponibles en la aplicación.

Durante el Sprint 1 se utilizaron recetas de ejemplo almacenadas en datos.json. En el Sprint 2 se incorpora TheMealDB como fuente externa de recetas.

Para adaptar los datos de la API al formato de Fridgy, se definen dos modelos: RecetaResumen y RecetaDetalle.

La API utiliza nombres de campos diferentes a los de Fridgy. Para unificar su estructura, se crean dos funciones en src/utils/recetas.js:
- adaptarRecetaResumen(): transforma los datos básicos de una receta.
- adaptarRecetaDetalle(): transforma los datos completos y agrupa los ingredientes con sus cantidades.

## 2.1. Recetas de ejemplo — Sprint 1

| Campo | Tipo | Ejemplo |
|---|---|---|
| id | Number | 1 |
| nombre | String | "Tortilla de espinacas" |
| ingredientes | Array de String | ["Huevos", "Espinacas", "Cebolla"] |
| minutos | Number | 15 |

### Ejemplo JSON

```json
{
  "id": 1,
  "nombre": "Tortilla de espinacas",
  "ingredientes": [
    "Huevos",
    "Espinacas",
    "Cebolla"
  ],
  "minutos": 15
}
```

## 2.2. RecetaResumen — Sprint 2

Este modelo se utilizará para mostrar los resultados de búsqueda obtenidos mediante TheMealDB.

Cada receta contiene un identificador, un nombre y una imagen.

| Campo | Tipo | Ejemplo |
|---|---|---|
| id | String | "52772" |
| nombre | String | "Teriyaki Chicken Casserole" |
| imagen | String o null |"https://www.themealdb.com/images/media/meals/..." |

### Ejemplo JSON

```json
{
  "id": "52772",
  "nombre": "Teriyaki Chicken Casserole",
  "imagen": null
}
```

## 2.3. RecetaDetalle — Sprint 2

Este modelo se utilizará para mostrar la ficha completa de una receta.

Además del identificador, nombre e imagen, incluye los ingredientes con sus cantidades y las instrucciones de preparación.

| Campo | Tipo | Ejemplo |
|---|---|---|
| id | String | "123" |
| nombre | String | "Pasta con tomate" |
| imagen | String o null | null |
| ingredientes | Array de objetos | Ver ejemplo |
| instrucciones | Strng | "Hervir la pasta..." |

Cada elemento del array ingredientes contiene:

| Campo | Tipo | Ejemplo |
|---|---|---|
| nombre | String | "Pasta" |
| cantidad | String | "200 g" |

### Ejemplo JSON

```json
{
  "id": "123",
  "nombre": "Pasta con tomate",
  "imagen": null,
  "ingredientes": [
    {
      "nombre": "Pasta",
      "cantidad": "200 g"
    },
    {
      "nombre": "Tomato",
      "cantidad": "2"
    }
  ],
  "instrucciones": "Boil the pasta..."
}
```

## 2.5. Comparación de ingredientes con la nevera

Para identificar los ingredientes disponibles, se ha creado
la función `compararIngredientes` en `src/utils/recetas.js`.

La función compara los nombres de los ingredientes de
TheMealDB con los productos almacenados en la nevera.

### Equivalencias utilizadas

| Nombre en TheMealDB | Nombre en Fridgy |
|---|---|
| Egg, Eggs | Huevo, Huevos |
| Tomato, Tomatoes | Tomate, Tomates |
| Onion, Onions | Cebolla, Cebollas |
| Milk | Leche |
| Rice | Arroz |
| Chicken | Pollo |
| Potato, Potatoes | Patata, Patatas |

### Criterios de comparación

- Se ignoran las diferencias entre mayúsculas y minúsculas.
- Se eliminan espacios adicionales y tildes.
- Solo se utilizan equivalencias conocidas y coincidencias exactas.
- No se realizan comparaciones aproximadas.
- Si no se puede identificar una equivalencia fiable, el
  ingrediente se muestra como "No identificado".
- No se comprueba si la cantidad disponible es suficiente
  para preparar la receta.

Esta comparación evita indicar como disponible un
ingrediente que no se puede identificar con seguridad.

# 3. Lista de la compra — Sprint 3

La entidad `ArticuloCompra` representa los productos que el usuario necesita comprar.

Cada artículo contiene un identificador, un nombre, una cantidad, una unidad de medida y un estado que indica si el producto ya se ha comprado.

| Campo | Tipo | Ejemplo |
|---|---|---|
| id | Number | 1 |
| nombre | String | "Huevos" |
| cantidad | Number | 6 |
| unidad | String | "ud" |
| comprado | Boolean | false |

## Ejemplo JSON

```json
{
  "id": 1,
  "nombre": "Huevos",
  "cantidad": 6,
  "unidad": "ud",
  "comprado": false
}
```

## Gestión de los datos

Los artículos de la lista de compra se gestionan mediante el hook `useCompra.js`, que permite añadir productos, modificar su estado de compra y eliminarlos.

La lógica se encuentra en las funciones puras de `src/utils/compra.js`.

Los datos se comparten mediante React Context y se almacenan en `localStorage` con la clave `fridgy-compra`, para conservarlos después de cerrar y volver a abrir la aplicación.

La lista de compra se almacena de forma independiente de los productos de «Mi nevera».
