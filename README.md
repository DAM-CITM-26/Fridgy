# FRIDGY
Fridgy és una aplicació per gestionar els aliments que tens a la nevera. Descobreix què tens, consulta quan caduquen els productes i organitza millor el teu menjar per evitar llençar aliments innecessàriament.

## EQUIP
Íngrid Lara (@ingridgobierno)
Aura Espí (@auraespi)
Cristina Moles (@cristinamoless)

## COM ARRANCA
npm install
npm run dev

## ENLLAÇOS
- Trello: https://trello.com/invite/b/6abbfa5e2736ca63ff9b0745/ATTI72cc6259ad18581a232a567229b6398486092310/dam-projecte 
- Referencia: https://dam-citm-26.github.io/referencias/espies-de-veritat/#/ 


## CARPETES
src/components: components reutilitzables de l'aplicació.
src/pages: una pantalla per fitxer.
src/data: dades de prova.
src/utils: funcions auxiliars.
docs: model de dades i components de cada pantalla.

## Publicación e instalación — Sprint 3

Fridgy está publicada mediante GitHub Pages.

**URL pública:** https://dam-citm-26.github.io/Fridgy/ 

La aplicación utiliza React Router con `HashRouter`
para permitir la navegación en GitHub Pages.

Se ha configurado como PWA mediante `vite-plugin-pwa`,
con un manifest y un Service Worker generados
durante la compilación.

### Instalación

En Android, abrir la URL publicada en Chrome
y utilizar la opción de instalar la aplicación.

En iPhone, abrir la URL publicada en Safari,
utilizar el menú Compartir y seleccionar
Añadir a pantalla de inicio.

La aplicación permite conservar los productos
de la nevera y los artículos de compra mediante
`localStorage`.

Las consultas a TheMealDB necesitan conexión
a Internet. Si la API no está disponible,
se muestra el estado de error correspondiente.
