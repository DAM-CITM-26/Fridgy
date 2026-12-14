# Componentes de Fridgy

Este documento recoge la estructura de componentes, pantallas, hooks y funciones utilizados en Fridgy hasta el Sprint 2.

## 1. Componentes

| Componente | Archivo | Función |
|---|---|---|
| Layout | `src/components/Layout.jsx` | Estructura común de la aplicación con cabecera, contenido y navegación inferior. |
| MenuInferior | `src/components/MenuInferior.jsx` | Permite navegar entre Mi nevera y Recetas mediante React Router. |
| Vacio | `src/components/Vacio.jsx` | Muestra un mensaje cuando no hay productos. |
| FilaProducto | `src/components/FilaProducto.jsx` | Representa un producto de la nevera con su información, caducidad y botón para eliminarlo. |
| ListaProductos | `src/components/ListaProductos.jsx` | Muestra los productos de la nevera y comunica las acciones de eliminación mediante callbacks. |
| FormularioProducto | `src/components/FormularioProducto.jsx` | Formulario controlado para añadir productos. |
| EtiquetaCaducidad | `src/components/EtiquetaCaducidad.jsx` | Muestra el estado de caducidad de un producto. |
| BuscadorRecetas | `src/components/BuscadorRecetas.jsx` | Permite introducir el ingrediente que se quiere buscar. |
| TarjetaReceta | `src/components/TarjetaReceta.jsx` | Muestra el nombre, la imagen y el enlace al detalle de una receta. |
| ListaRecetas | `src/components/ListaRecetas.jsx` | Recorre los resultados de búsqueda y muestra las tarjetas de recetas. |
| FormularioCompra | `src/components/FormularioCompra.jsx` | Formulario controlado para añadir artículos a la lista de compra. |
| FilaCompra | `src/components/FilaCompra.jsx` | Muestra un artículo y permite marcarlo como comprado o eliminarlo. |
| AvisoCaducidad | `src/components/AvisoCaducidad.jsx` | Muestra los productos caducados y próximos a caducar. |

## 2. Pantallas

| Pantalla | Archivo | Función |
|---|---|---|
| Inicio | `src/pages/Inicio.jsx` | Muestra los productos de la nevera y el formulario para añadirlos. |
| Recetas | `src/pages/Recetas.jsx` | Integra el buscador y muestra los resultados y estados de la API. |
| DetalleReceta | `src/pages/DetalleReceta.jsx` | Muestra la información completa de una receta y compara sus ingredientes con la nevera. |
| NoEncontrado | `src/pages/NoEncontrado.jsx` | Muestra un mensaje cuando el usuario accede a una ruta inexistente. |
| Compra | `src/pages/Compra.jsx` | Muestra la lista de compra y permite gestionar sus artículos. |

## 3. Custom hooks

| Hook | Archivo | Función |
|---|---|---|
| useNevera | `src/hooks/useNevera.js` | Gestiona los productos de la nevera, permite añadirlos y eliminarlos y conserva los cambios en localStorage. |
| useRecetas | `src/hooks/useRecetas.js` | Gestiona la búsqueda de recetas, la carga, los errores y los reintentos. |
| useReceta | `src/hooks/useReceta.js` | Consulta una receta por su identificador y gestiona sus estados. |
| useCompra | `src/hooks/useCompra.js` | Gestiona los artículos de compra y su persistencia en localStorage. |

## 4. Datos y lógica

| Archivo | Función |
|---|---|
| `src/data/datos.json` | Contiene los productos de ejemplo de la nevera. |
| `src/data/api.js` | Centraliza las consultas a TheMealDB. |
| `src/utils/logica.js` | Contiene las funciones puras para gestionar productos, calcular su caducidad y clasificar los avisos. |
| `src/utils/recetas.js` | Contiene las funciones para adaptar los datos de TheMealDB y comparar ingredientes. |
| `src/utils/compra.js` | Contiene las funciones puras para añadir, marcar y eliminar artículos de compra. |

## 5. Comunicación entre componentes

`App.jsx` utiliza `useNevera` para gestionar los productos y proporciona los datos a las pantallas mediante props.

`Inicio.jsx` recibe los productos y la función para añadir nuevos alimentos. El formulario comunica los nuevos productos mediante un callback.

`Recetas.jsx` utiliza `useRecetas` para gestionar las búsquedas y proporciona los resultados a los componentes visuales.

`DetalleReceta.jsx` utiliza `useParams` para recuperar el identificador de la URL y `useReceta` para consultar la información correspondiente.

La navegación se organiza mediante React Router y `Layout.jsx`, que utiliza `Outlet` para mostrar la pantalla activa.

Las consultas a la API se mantienen en `src/data/api.js` y los cálculos se realizan mediante funciones puras en `src/utils/`.

La eliminación de alimentos se realiza mediante un callback
que pasa de `Inicio.jsx` a `ListaProductos.jsx` y
`FilaProducto.jsx`.

Cuando el usuario pulsa el botón de eliminar,
se comunica el identificador del producto al hook
`useNevera.js`.

El hook actualiza el estado utilizando la función pura
`eliminarProducto()` de `src/utils/logica.js`.

Los cambios se conservan mediante `localStorage`.

El componente `AvisoCaducidad.jsx` recibe los productos
de la nevera y la fecha actual mediante props.

Utiliza la función pura `clasificarAvisosCaducidad()`
para identificar los alimentos caducados y los que
caducan en los próximos tres días.

Los avisos se actualizan cuando cambia la lista de
productos, sin necesidad de crear un estado adicional.

## 6. Estado compartido y persistencia — Sprint 3

La aplicación utiliza React Context para compartir
el estado de los productos entre las pantallas.

`NeveraContext.js` crea el contexto y
`NeveraProvider.jsx` proporciona los datos a la aplicación.

El hook `useNevera.js` gestiona los productos y utiliza
`localStorage` para conservarlos después de cerrar
y volver a abrir Fridgy.

Las pantallas `Inicio.jsx` y `DetalleReceta.jsx`
acceden al estado compartido mediante `useContext`.

Las consultas a TheMealDB continúan centralizadas
en `src/data/api.js`.
