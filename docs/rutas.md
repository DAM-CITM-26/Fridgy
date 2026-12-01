
# Rutas de Fridgy — Sprint 2

La aplicación utiliza React Router para permitir la
navegación entre pantallas sin recargar la página.

## Árbol de rutas

Layout (cabecera y menú inferior)
├── /             → Inicio (Mi nevera)
├── /recetas      → Recetas
├── /receta/:id   → DetalleReceta
└── *             → NoEncontrado

## Funcionamiento

- Layout contiene la cabecera y el menú inferior.
- Outlet muestra la pantalla correspondiente.
- NavLink permite navegar entre las secciones.
- useParams recupera el ID de una receta.
- Las rutas inexistentes muestran NoEncontrado.
- Compra permanece desactivada hasta el Sprint 3.

## Estado compartido

App.jsx utiliza useNevera y proporciona los productos
a Inicio mediante props.

El estado permanece disponible durante la navegación,
pero no se conserva después de recargar la página.


## Gestión de rutas y recetas inexistentes

La aplicación contempla dos situaciones:

### Ruta inexistente

Cuando el usuario accede a una dirección que no coincide
con ninguna ruta, React Router utiliza `path="*"` para
mostrar la página `NoEncontrado.jsx`.

Esta pantalla incluye un enlace para volver a Mi nevera.

### Receta inexistente

Cuando el usuario accede a `/receta/:id`, se utiliza
`useReceta` para consultar la receta correspondiente.

Si la API no devuelve ninguna receta, el hook indica
que no se ha encontrado y `DetalleReceta.jsx` muestra
un mensaje con un enlace para volver a Recetas.

### Diferencia con un error de conexión

Si la petición a la API falla, se muestra un mensaje
de error y la opción de reintentar la consulta.

De esta forma, se evita mostrar una pantalla vacía
cuando una ruta o una receta no existe.
