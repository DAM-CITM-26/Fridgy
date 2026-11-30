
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
