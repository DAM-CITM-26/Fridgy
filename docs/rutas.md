
# Rutas de Fridgy — Sprint 2

La aplicación utiliza React Router con `HashRouter`
para permitir la navegación entre pantallas sin
recargar la página.

Se utiliza `HashRouter` para evitar errores al acceder
directamente a las rutas de la aplicación publicada
en GitHub Pages.

Las rutas internas se mantienen, pero las direcciones
publicadas incorporan el símbolo `#`.

## Árbol de rutas

Layout (cabecera y menú inferior)
├── /             → Inicio (Mi nevera)
├── /recetas      → Recetas
├── /receta/:id   → DetalleReceta
├── /compra       → Compra
└── *             → NoEncontrado

## Funcionamiento

- Layout contiene la cabecera y el menú inferior.
- Outlet muestra la pantalla correspondiente.
- NavLink permite navegar entre las secciones.
- La pestaña activa se identifica visualmente.
- useParams recupera ID de una receta.
- Las rutas inexistentes muestran NoEncontrado.

## Estado compartido

La aplicación utiliza React Context para compartir los datos entre las distintas pantallas.

NeveraProvider.jsx utiliza los hooks useNevera y useCompra para gestionar los productos de la nevera y los artículos de la lista de compra.

Las pantallas acceden a los datos compartidos mediante useContext, sin necesidad de recibirlos directamente desde App.jsx.

Los datos se almacenan en localStorage para conservarlos después de recargar o cerrar la aplicación.

La nevera y la lista de compra se almacenan de forma independiente.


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


## Publicación — Sprint 3

Fridgy se publica mediante GitHub Pages.

La aplicación utiliza la ruta base `/Fridgy/` y
`HashRouter` para gestionar la navegación.

Las pantallas publicadas tienen el siguiente formato:

| Pantalla | Ruta publicada |
|---|---|
| Mi nevera | `/Fridgy/#/` |
| Recetas | `/Fridgy/#/recetas` |
| Detalle de receta | `/Fridgy/#/receta/:id` |
| Compra | `/Fridgy/#/compra` |

La configuración de publicación se encuentra en
`vite.config.js` y `.github/workflows/deploy.yml`.
