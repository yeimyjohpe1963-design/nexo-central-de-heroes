# NEXO · Taller guiado

Base ejecutable del laboratorio Vite. La aplicación final Next.js, los servicios y la base de datos se construyen durante el taller; no están resueltos en esta descarga.

## Inicio

Usa Node 22.12 o superior. Abre esta carpeta en VS Code y ejecuta en su terminal:

```sh
npm install
npm run dev
```

Abre la URL que indica Vite. Debes ver 18 héroes o un error con reintento. Guarda package-lock.json y usa npm ci en las siguientes instalaciones.

## Cada paso

1. Completa el archivo en la guía.
2. Ejecuta sus pruebas cuando estén disponibles.
3. Crea o reemplaza el archivo en la ruta indicada, sin borrar tu trabajo previo.
4. Importa el módulo donde se indica y comprueba el cambio visible.
5. Ejecuta npm run typecheck y npm run build.

Las pruebas del navegador cubren casos de funciones, no sustituyen TypeScript, integración, seguridad ni revisión docente. Los pasos locales requieren pruebas en tu proyecto.

## Estructura final

```text
nexo-taller/
  labs/vite/          Laboratorio inicial, ya ejecutable
  packages/dominio/  Tipos y funciones compartidas
  apps/web/          Crear con Next.js en el paso 15
  labs/signals/      Crear en el paso 23
  wasm/              Crear en el paso 24
  tests/             Añadir durante el taller
  docs/              Evidencias y decisiones
```

No crees apps/web ni labs/signals con plantillas antes de ejecutar sus generadores. Después copia los archivos del paso. Los ZIP de avance incluyen un archivo actual y ejercicios aprobados; no sustituyen el repositorio local ni respaldan modificaciones hechas en VS Code.

## Recursos

Catálogo y arte original: https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1/catalogo
Uso educativo en el reto NEXO.
Guía: https://frontend-ucaldas-yanethm.fly.dev/modulo-6/reto-nexo#taller
