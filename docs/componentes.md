# Componentes de Fridgy

Este documento recoge la estructura de componentes, pantallas, hooks y funciones utilizados en Fridgy durante los Sprints 1, 2 y 3.

## 1. Componentes

| Componente | Archivo | Función |
|---|---|---|
| Layout | `src/components/Layout.jsx` | Estructura común de la aplicación con cabecera, contenido y navegación inferior. |
| MenuInferior | `src/components/MenuInferior.jsx` | Permite navegar entre Mi nevera, Recetas y Compra mediante React Router. |
| Vacio | `src/components/Vacio.jsx` | Muestra un mensaje cuando no hay productos en la nevera. |
| FilaProducto | `src/components/FilaProducto.jsx` | Representa un producto de la nevera con su información, caducidad y botón para eliminarlo. |
| ListaProductos | `src/components/ListaProductos.jsx` | Muestra los productos de la nevera y comunica las acciones de eliminación mediante callbacks. |
| FormularioProducto | `src/components/FormularioProducto.jsx` | Formulario controlado para añadir productos a la nevera. |
| EtiquetaCaducidad | `src/components/EtiquetaCaducidad.jsx` | Muestra el estado de caducidad de un producto. |
| AvisoCaducidad | `src/components/AvisoCaducidad.jsx` | Muestra los productos caducados y próximos a caducar. |
| BuscadorRecetas | `src/components/BuscadorRecetas.jsx` | Permite introducir el ingrediente que se quiere buscar. |
| TarjetaReceta | `src/components/TarjetaReceta.jsx` | Muestra el nombre, la imagen y el enlace al detalle de una receta. |
| ListaRecetas | `src/components/ListaRecetas.jsx` | Recorre los resultados de búsqueda y muestra las tarjetas de recetas. |
| FormularioCompra | `src/components/FormularioCompra.jsx` | Formulario controlado para añadir artículos a la lista de compra. |
| FilaCompra | `src/components/FilaCompra.jsx` | Muestra un artículo de compra y permite marcarlo como comprado o eliminarlo. |

## 2. Pantallas

| Pantalla | Archivo | Función |
|---|---|---|
| Inicio | `src/pages/Inicio.jsx` | Muestra los productos de la nevera, los avisos de caducidad y el formulario para añadir alimentos. |
| Recetas | `src/pages/Recetas.jsx` | Integra el buscador y muestra los resultados y estados de la API. |
| DetalleReceta | `src/pages/DetalleReceta.jsx` | Muestra la información completa de una receta y compara sus ingredientes con la nevera. |
| NoEncontrado | `src/pages/NoEncontrado.jsx` | Muestra un mensaje cuando el usuario accede a una ruta inexistente. |
| Compra | `src/pages/Compra.jsx` | Muestra la lista de compra y permite añadir, marcar y eliminar artículos. |

## 3. Custom hooks

| Hook | Archivo | Función |
|---|---|---|
| useNevera | `src/hooks/useNevera.js` | Gestiona los productos de la nevera, permite añadirlos y eliminarlos y conserva los cambios en `localStorage`. |
| useRecetas | `src/hooks/useRecetas.js` | Gestiona la búsqueda de recetas, la carga, los errores y los reintentos. |
| useReceta | `src/hooks/useReceta.js` | Consulta una receta por su identificador y gestiona sus estados. |
| useCompra | `src/hooks/useCompra.js` | Gestiona los artículos de compra, permite añadirlos, marcarlos y eliminarlos y conserva los cambios en `localStorage`. |

## 4. Datos y lógica

| Archivo | Función |
|---|---|
| `src/data/datos.json` | Contiene los productos de ejemplo de la nevera. |
| `src/data/api.js` | Centraliza las consultas a TheMealDB. |
| `src/utils/logica.js` | Contiene las funciones puras para gestionar productos, calcular su caducidad, ordenarlos, añadirlos, eliminarlos y clasificar los avisos de caducidad. |
| `src/utils/recetas.js` | Contiene las funciones para adaptar los datos de TheMealDB y comparar ingredientes. |
| `src/utils/compra.js` | Contiene las funciones puras para añadir, marcar, eliminar y clasificar artículos de compra. |

## 5. Comunicación entre componentes

`NeveraProvider.jsx` utiliza los hooks `useNevera` y `useCompra` para gestionar el estado compartido de los productos de la nevera y los artículos de compra.

`Inicio.jsx` obtiene los productos y las funciones para añadir y eliminar alimentos mediante `useContext`.

Los componentes `ListaProductos.jsx` y `FilaProducto.jsx` reciben los datos y las funciones de eliminación mediante props y callbacks.

`FormularioProducto.jsx` utiliza un formulario controlado y comunica los nuevos productos mediante un callback.

La eliminación de alimentos se realiza mediante un callback que pasa de `Inicio.jsx` a `ListaProductos.jsx` y `FilaProducto.jsx`.

Cuando el usuario pulsa el botón de eliminar, se comunica el identificador del producto al hook `useNevera.js`. El hook actualiza el estado utilizando la función pura `eliminarProducto()` de `src/utils/logica.js`.

Los cambios se conservan mediante `localStorage`.

El componente `AvisoCaducidad.jsx` recibe los productos de la nevera y la fecha actual mediante props.

Utiliza la función pura `clasificarAvisosCaducidad()` para identificar los alimentos caducados y los que caducan en los próximos tres días.

Los avisos se actualizan cuando cambia la lista de productos, sin necesidad de crear un estado adicional.

`Recetas.jsx` utiliza `useRecetas` para gestionar las búsquedas y proporciona los resultados a los componentes visuales.

`DetalleReceta.jsx` utiliza `useParams` para recuperar el identificador de la URL y `useReceta` para consultar la información correspondiente. También accede a los productos de la nevera mediante `useContext` para comparar los ingredientes.

La pantalla `Compra.jsx` obtiene los artículos y las funciones de actualización mediante React Context.

El hook `useCompra.js` gestiona el estado y la persistencia de los artículos, mientras que los componentes visuales reciben los datos y callbacks necesarios.

La navegación se organiza mediante React Router y `Layout.jsx`, que utiliza `Outlet` para mostrar la pantalla activa.

Las consultas a la API se mantienen en `src/data/api.js` y los cálculos se realizan mediante funciones puras en `src/utils/`.

## 6. Estado compartido y persistencia — Sprint 3

La aplicación utiliza React Context para compartir el estado entre las distintas pantallas.

`NeveraContext.js` crea el contexto y `NeveraProvider.jsx` proporciona los datos a la aplicación.

El Provider utiliza los hooks `useNevera.js` y `useCompra.js` para gestionar los productos de la nevera y los artículos de la lista de compra.

Las pantallas `Inicio.jsx`, `DetalleReceta.jsx` y `Compra.jsx` acceden al estado compartido mediante `useContext`.

Los datos se conservan mediante `localStorage`, utilizando dos claves independientes:

| Clave | Información almacenada |
|---|---|
| `fridgy-productos` | Productos de la nevera. |
| `fridgy-compra` | Artículos de la lista de compra. |

El hook `useNevera.js` recupera los productos almacenados y guarda los cambios cuando se añade o elimina un alimento.

Si todavía no existen productos guardados, se utilizan los datos de ejemplo de `src/data/datos.json`.

El hook `useCompra.js` recupera los artículos almacenados y guarda los cambios cuando se añade, marca o elimina un artículo.

La separación entre ambos estados permite gestionar la nevera y la lista de compra de forma independiente.

Las consultas a TheMealDB continúan centralizadas en `src/data/api.js`.

## 7. Estilos de Mi nevera — Sprint 3

Los componentes de la pantalla Mi nevera utilizan CSS Modules para mantener sus estilos separados de los demás componentes de Fridgy.

Se han creado los siguientes archivos:

| Componente | CSS Module |
|---|---|
| FormularioProducto | `src/components/FormularioProducto.module.css` |
| FilaProducto | `src/components/FilaProducto.module.css` |
| ListaProductos | `src/components/ListaProductos.module.css` |
| EtiquetaCaducidad | `src/components/EtiquetaCaducidad.module.css` |
| Vacio | `src/components/Vacio.module.css` |
| Inicio | `src/pages/Inicio.module.css` |
| AvisoCaducidad | `src/components/AvisoCaducidad.module.css` |

Los componentes importan sus estilos mediante CSS Modules, evitando que las clases de un componente afecten a otros.

También se han sustituido los estilos en línea de `FormularioProducto.jsx` y `FilaProducto.jsx` por clases CSS, siguiendo las observaciones del profesor en la revisión del Sprint 2.

Las variables de diseño y los estilos globales compartidos se mantienen en `src/index.css`.

Esta migración afecta únicamente a la presentación visual y no modifica las funcionalidades de la nevera.

## 8. Estilos de Recetas — Sprint 3

Los componentes de las pantallas Recetas y DetalleReceta utilizan CSS Modules para mantener sus estilos separados de los demás componentes de Fridgy.

Se han creado los siguientes archivos:

| Componente | CSS Module |
|---|---|
| BuscadorRecetas | `src/components/BuscadorRecetas.module.css` |
| TarjetaReceta | `src/components/TarjetaReceta.module.css` |
| ListaRecetas | `src/components/ListaRecetas.module.css` |
| Recetas | `src/pages/Recetas.module.css` |
| DetalleReceta | `src/pages/DetalleReceta.module.css` |

Los componentes importan sus estilos mediante CSS Modules, evitando que las clases de una pantalla afecten a otras.

La migración mantiene los estados de carga, error, ausencia de resultados y visualización de recetas.

También se conservan las etiquetas que identifican los ingredientes de una receta en la nevera.

Las variables de diseño y los estilos globales compartidos continúan en `src/index.css`.

Esta migración afecta únicamente a la presentación visual y no modifica las consultas a TheMealDB ni la lógica de los hooks.

## 9. Estilos comunes — Sprint 3

Los componentes comunes de Fridgy utilizan CSS Modules
para mantener sus estilos separados de los demás
componentes de la aplicación.

Se han creado los siguientes archivos:

| Componente | CSS Module |
|---|---|
| Layout | `src/components/Layout.module.css` |
| MenuInferior | `src/components/MenuInferior.module.css` |
| NoEncontrado | `src/pages/NoEncontrado.module.css` |

`Layout.jsx` utiliza su CSS Module para definir
los estilos de la cabecera y del contenido principal.

`MenuInferior.jsx` utiliza su CSS Module para gestionar
la barra de navegación, las imágenes y la pestaña activa.

Se han eliminado los estilos en línea de las imágenes
del menú inferior, siguiendo las observaciones del
profesor en el Sprint 2.

`NoEncontrado.jsx` utiliza su CSS Module para mostrar
el mensaje de ruta inexistente y el enlace para volver
a Mi nevera.

Las variables de diseño, la tipografía y los estilos
globales compartidos se mantienen en `src/index.css`.

También se han revisado las reglas globales para
eliminar únicamente aquellas que han dejado de
utilizarse después de la migración.
