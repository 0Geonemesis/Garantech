# 5.2. Manual de usuario de GitHub

Este manual explica cómo el equipo de GaranTech Perú S.A.C. utiliza GitHub para gestionar el proyecto: dónde está el código, cómo se planifican y registran las actividades, cómo se trabaja con ramas, cómo se revisan e integran los cambios y cómo se validan y publican automáticamente mediante GitHub Actions. Está dirigido a cualquier integrante que se incorpore al proyecto y necesite trabajar con el mismo procedimiento.

## 5.2.1. Carpeta que contiene la ruta de gestión de GitHub

La gestión de GitHub del proyecto se documenta en una carpeta del propio repositorio, para que cualquier integrante pueda consultarla desde el mismo lugar donde está el código. Esta carpeta reúne este manual y las evidencias de la ruta que sigue cada cambio (sección 5.2.2).

| **Elemento**              | **Ubicación**                                                         |
|---------------------------|-----------------------------------------------------------------------|
| Carpeta del manual        | docs/manual-github/ (en la rama main del repositorio)                 |
| Enlace a la carpeta       | https://github.com/0Geonemesis/Garantech/tree/main/docs/manual-github |
| Carpeta de automatización | .github/workflows/ (ci-frontend.yml y cd-frontend.yml)                |
| Carpetas de código        | frontend/ (interfaz Angular) y backend/ (motor de reglas)             |

Datos generales del repositorio y del equipo:

| **Elemento**                   | **Detalle**                                                                                                                            |
|--------------------------------|----------------------------------------------------------------------------------------------------------------------------------------|
| Repositorio                    | https://github.com/0Geonemesis/Garantech                                                                                               |
| Propietario de la cuenta       | 0Geonemesis                                                                                                                            |
| Rama principal                 | main (código vigente; dispara CI y CD)                                                                                                 |
| Rama de publicación            | gh-pages (generada automáticamente por el flujo CD; no se edita a mano)                                                                |
| Sitio publicado (GitHub Pages) | https://0geonemesis.github.io/Garantech/                                                                                               |
| Sitio en Render                | https://garantech-1.onrender.com/ (Web Service vinculado a la cuenta de GitHub)                                                        |
| Tablero del proyecto           | GitHub Projects: «Gestión de la Plataforma de Préstamos - GaranTech Perú S.A.C» (vistas Backlog, Priority board, Team items y Roadmap) |
| Tecnologías                    | Angular y Bootstrap (frontend), Node.js 20 (compilación), GitHub Actions, GitHub Pages, Docker/Nginx y Render                          |
| Planificación                  | 22 issues distribuidos en 4 sprints de 3 semanas (07/09/2026 al 29/11/2026)                                                            |

| **Integrante**                | **Código** | **Rol en el proyecto**                                     |
|-------------------------------|------------|------------------------------------------------------------|
| Sánchez Zulueta, Sebastián    | U23315564  | Líder de proyecto y control de versiones                   |
| Morales Bermudez Lopez, Frank | U20228884  | Desarrollo: tasación y reglas de riesgo                    |
| Guevara Rojas, Sebastián      | U23259359  | Desarrollo: originación, cobranza y ejecución de garantías |
| Bellido Dominguez, Giovanni   | U22204638  | Analista de QA, pruebas e integración continua             |
| Rojas Lévano, Jesús David     | U24265136  | Documentación y modelo de datos                            |

## 5.2.2. Ruta de gestión de GitHub

Todo cambio del proyecto sigue la misma ruta, desde que se registra como actividad hasta que llega al sitio publicado. La siguiente tabla indica en qué parte de GitHub (o del repositorio) ocurre cada etapa.

| **N.º** | **Etapa**                       | **Dónde se realiza**                                        | **Resultado**                                     |
|---------|---------------------------------|-------------------------------------------------------------|---------------------------------------------------|
| 1       | Registrar la actividad          | Pestaña Issues y GitHub Projects (tablero Kanban)           | Issue con responsable, etiquetas, sprint y fecha  |
| 2       | Crear una rama de trabajo       | Repositorio local (Git) o menú de ramas en GitHub           | Rama feature/… o hotfix/… aislada de main         |
| 3       | Desarrollar y confirmar cambios | Carpetas frontend/ y backend/ del repositorio local         | Commits atómicos que citan el número de issue     |
| 4       | Publicar la rama                | git push hacia origin                                       | Rama visible en GitHub                            |
| 5       | Solicitar integración           | Pestaña Pull requests                                       | Pull request hacia main                           |
| 6       | Validación automática (CI)      | Carpeta .github/workflows/ci-frontend.yml · pestaña Actions | Compilación de Angular en verde o en rojo         |
| 7       | Revisión del equipo             | Pull request (Files changed, comentarios, Approve)          | Aprobación de al menos otro integrante            |
| 8       | Fusión a main                   | Botón Merge pull request                                    | Cambio integrado en la rama principal             |
| 9       | Despliegue automático (CD)      | Carpeta .github/workflows/cd-frontend.yml · pestaña Actions | Sitio actualizado en GitHub Pages (rama gh-pages) |
| 10      | Cerrar el issue                 | Issues / Projects                                           | Tarjeta movida a Done y trazabilidad completa     |

En el repositorio, la carpeta que contiene la automatización de esta ruta es .github/workflows/. Allí residen los dos scripts que ejecutan las etapas 6 y 9.

## 5.2.3. Estructura del repositorio

El repositorio separa la interfaz web (frontend) del motor de reglas de negocio (backend) y mantiene aparte los flujos de automatización.

![Figura 1. Estructura del repositorio Garantech (vista en Visual Studio Code).](images/fe45cb3cc20c8d4a8f5e2a8fb7a4bf71bf2f09fa.png)

*Figura 1. Estructura del repositorio Garantech (vista en Visual Studio Code).*

| **Carpeta o archivo**                              | **Contenido y uso**                                                                                                                                                          |
|----------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| .github/workflows/                                 | Flujos de GitHub Actions: ci-frontend.yml (integración continua) y cd-frontend.yml (despliegue continuo).                                                                    |
| frontend/                                          | Aplicación Angular del back-office: src/app (componentes, rutas, servicio garantech.service.ts), src/index.html, styles.css, angular.json, package.json y package-lock.json. |
| backend/                                           | Motor de tasación y reglas de riesgo (package.json).                                                                                                                         |
| frontend/Dockerfile y frontend/nginx.conf.template | Archivos para construir la imagen Docker del frontend y servirla con Nginx; se usan en el despliegue con Docker y Render (sección 5.2.11).                                   |
| README.md                                          | Descripción general del proyecto y su objetivo.                                                                                                                              |
| frontend/.gitignore                                | Excluye node_modules, dist y otros archivos generados para que no se suban al repositorio.                                                                                   |

## 5.2.4. Preparación del entorno

### Requisitos

- Cuenta de GitHub y acceso al repositorio (el propietario envía la invitación como colaborador desde Settings → Collaborators; se acepta desde el correo o desde github.com/notifications).

- Git instalado (git --version) y un editor de código, por ejemplo Visual Studio Code.

- Node.js 20 o superior y npm, para compilar el frontend localmente.

### Configuración inicial (una sola vez)

> git config --global user.name "Nombre Apellido"
>
> git config --global user.email "correo@ejemplo.com"

### Obtener una copia local del repositorio

> git clone https://github.com/0Geonemesis/Garantech.git
>
> cd Garantech
>
> cd frontend
>
> npm install
>
> npm start \# abre la aplicación en http://localhost:4200

## 5.2.5. Gestión de actividades: issues y tablero

Cada actividad del proyecto se registra como issue y se organiza en GitHub Projects. El tablero Kanban tiene cinco columnas que reflejan el ciclo de vida de una tarea:

| **Columna** | **Significado**                                       |
|-------------|-------------------------------------------------------|
| Backlog     | La actividad aún no ha comenzado.                     |
| Ready       | Lista para ser tomada por un responsable.             |
| In progress | Se está trabajando en ella (existe una rama abierta). |
| In review   | Tiene un pull request pendiente de revisión.          |
| Done        | Completada e integrada.                               |

![Figura 2. Tablero Kanban de GitHub Projects con los issues del proyecto.](images/cb10d2ee847b76c203098469ce297caf674a951c.png)

*Figura 2. Tablero Kanban de GitHub Projects con los issues del proyecto.*

### Cómo crear un issue

1.  Entrar al repositorio y abrir la pestaña Issues; pulsar New issue.

2.  Escribir un título claro (por ejemplo: «Corregir el cálculo de mora con una rama hotfix») y describir el objetivo con una lista de tareas (- \[ \] tarea).

3.  En el panel derecho asignar Assignees (responsable), Labels (documentación, bug, feature, seguridad, pruebas, ci-cd, etc.), Projects (el tablero de GaranTech) y Milestone (Sprint 1 a 4).

4.  Pulsar Submit new issue. El issue aparece en la columna Backlog del tablero.

5.  Al empezar a trabajar, mover la tarjeta a In progress; al abrir el pull request, a In review; al fusionarlo, a Done.

### Vistas del tablero

- **Roadmap:** línea de tiempo por responsable, con fechas de inicio y fin de cada issue.

- **Team items:** tabla agrupada por estado con prioridad, responsable y etiquetas.

- **Backlog y Priority board:** lista de pendientes y tablero ordenado por prioridad.

![Figura 3. Vista Roadmap del proyecto en GitHub Projects.](images/7be60eb85ff036a1c80d5c6251e0f40f2db26e54.jpg)

*Figura 3. Vista Roadmap del proyecto en GitHub Projects.*

![Figura 4. Vista Team items agrupada por estado, responsable y etiquetas.](images/11c3a58851a2ef1e15c793d2f312e4c62d207505.jpg)

*Figura 4. Vista Team items agrupada por estado, responsable y etiquetas.*

## 5.2.6. Flujo de trabajo con ramas

La rama main siempre representa el código validado. Ninguna tarea se desarrolla directamente sobre ella: cada issue se trabaja en una rama independiente y de corta duración.

| **Tipo de rama** | **Nombre sugerido**       | **Cuándo usarla**                                    |
|------------------|---------------------------|------------------------------------------------------|
| feature/         | feature/12-login-clientes | Nueva funcionalidad o mejora planificada.            |
| hotfix/          | hotfix/6-calculo-mora     | Corrección urgente de un error en el código vigente. |
| docs/            | docs/3-gitflow            | Cambios solo de documentación.                       |

El número del issue se incluye en el nombre de la rama y en cada mensaje de commit para mantener la trazabilidad.

### Procedimiento paso a paso

1.  Actualizar main: git checkout main y git pull origin main.

2.  Crear la rama: git checkout -b feature/12-login-clientes

3.  Programar y revisar los cambios con git status y git diff.

4.  Preparar y confirmar: git add . y git commit -m "feat: agrega inicio de sesión (#12)"

5.  Publicar la rama: git push -u origin feature/12-login-clientes

### Convención de mensajes de commit

| **Prefijo** | **Uso**                          | **Ejemplo (del historial del repositorio)**                           |
|-------------|----------------------------------|-----------------------------------------------------------------------|
| feat:       | Nueva funcionalidad              | feat: integración de Bootstrap y diseño del Dashboard Administrativo  |
| fix:        | Corrección de errores            | fix: corrige el cálculo de mora (#6)                                  |
| CI:         | Cambios en flujos de integración | CI: agrega script de integracion continua para el frontend de Angular |
| docs:       | Documentación                    | docs: actualiza el README                                             |

Cada commit debe agrupar un cambio coherente y tener un mensaje que explique qué se hizo. Así, comandos como git log y git blame permiten saber quién cambió una regla de tasación o de riesgo y por qué.

## 5.2.7. Pull requests y revisión de código

1.  Tras publicar la rama, abrir la pestaña Pull requests y pulsar New pull request (o el botón «Compare & pull request» que GitHub muestra tras el push).

2.  Elegir base: main y compare: la rama de trabajo.

3.  Escribir un título descriptivo y una descripción que incluya «Closes \#N» para vincular y cerrar el issue al fusionar.

4.  Solicitar revisión a otro integrante (Reviewers) y asignar al responsable (Assignees).

5.  Esperar a que el flujo de integración continua termine. Si aparece una cruz roja, corregir en la misma rama y volver a hacer push; el pull request se actualiza solo.

6.  El revisor abre Files changed, comenta líneas si hace falta y pulsa Review changes → Approve (o Request changes).

7.  Con CI en verde y la aprobación recibida, pulsar Merge pull request y Confirm merge. Luego eliminar la rama con Delete branch.

> **Importante:** los cambios que afectan montos aprobados, reglas de tasación o ejecución de garantías deben ser revisados por al menos una persona distinta de quien los escribió.

## 5.2.8. Resolución de conflictos

Un conflicto ocurre cuando dos ramas modifican la misma zona de un archivo (conflicto de contenido) o cuando una rama modifica un archivo que otra eliminó (modify/delete). GitHub lo indica en el pull request con el aviso «This branch has conflicts that must be resolved». Procedimiento aplicado en los laboratorios del curso:

1.  En la rama con conflicto, traer los cambios de main: git fetch origin y git merge origin/main.

2.  Abrir el archivo marcado. Git delimita ambas versiones con \<\<\<\<\<\<\< HEAD, ======= y \>\>\>\>\>\>\>. En Visual Studio Code se puede elegir Accept Current, Accept Incoming o Accept Both.

3.  Conservar la regla acordada por el equipo y borrar los marcadores. En un conflicto modify/delete, decidir si el archivo se conserva (git add archivo) o se elimina (git rm archivo).

4.  Confirmar la resolución: git add ., git commit -m "Resuelve conflicto entre ramas" y git push.

5.  Comprobar que el pull request quedó sin conflictos y que CI está en verde; luego fusionar.

## 5.2.9. Integración continua (CI) con GitHub Actions

**Archivo:** .github/workflows/ci-frontend.yml · **Nombre del flujo:** CI GaranTech - Build Angular

Se ejecuta automáticamente en cada push y en cada pull request dirigido a main. Clona el repositorio, configura Node.js 20, instala las dependencias de frontend/ con npm install y compila con npm run build. Si hay errores de sintaxis o dependencias rotas, el flujo falla y se muestra en rojo.

![Figura 5. Contenido de ci-frontend.yml.](images/580feb0dd5fb512dfcbd9fd600d21fd9fec18234.png)

*Figura 5. Contenido de ci-frontend.yml.*

### Cómo revisar una ejecución

1.  Abrir la pestaña Actions del repositorio.

2.  En el panel izquierdo elegir el flujo (CI GaranTech - Build Angular) o revisar All workflows.

3.  Abrir la ejecución deseada para ver cada paso y su registro (log).

4.  Interpretar el estado: círculo verde = exitoso; cruz roja = falló; círculo amarillo = en curso.

5.  Si falló, leer el paso marcado en rojo, corregir en la rama y volver a hacer push. También se puede usar Re-run all jobs.

![Figura 6. Pestaña Actions con las ejecuciones de los flujos CI y CD.](images/18be23e374d18d8325c1fa0175d21ad0cc7d0933.png)

*Figura 6. Pestaña Actions con las ejecuciones de los flujos CI y CD.*

## 5.2.10. Despliegue continuo (CD) y GitHub Pages

**Archivo:** .github/workflows/cd-frontend.yml · **Nombre del flujo:** CD GaranTech - Deploy GitHub Pages

Se ejecuta en cada push a main. Compila Angular para producción con la ruta base /Garantech/ (npm run build -- --base-href=/Garantech/) y publica el contenido de frontend/dist/frontend/browser en la rama gh-pages mediante la acción peaceiris/actions-gh-pages. Usa el token que GitHub entrega al flujo (secrets.GITHUB_TOKEN), por lo que no se guardan credenciales en el repositorio.

![Figura 7. Contenido de cd-frontend.yml.](images/95777d8b48eda8188fc667ae440be2567fae8e18.png)

*Figura 7. Contenido de cd-frontend.yml.*

### Verificar la publicación

1.  En Actions, comprobar que cd-frontend y la ejecución «pages build and deployment» terminaron en verde.

2.  Abrir https://0geonemesis.github.io/Garantech/ y recargar con Ctrl + F5.

3.  Si la página no carga estilos o archivos, revisar que la ruta base del build sea /Garantech/.

Configuración de Pages (solo el propietario): Settings → Pages → Source: Deploy from a branch → Branch: gh-pages / (root).

![Figura 8. Ejecución «pages build and deployment» exitosa.](images/137bf41344c8f0e6917c8527696ebf2c68be5e67.png)

*Figura 8. Ejecución «pages build and deployment» exitosa.*

![Figura 9. Dashboard de GaranTech publicado en GitHub Pages.](images/554f53a246b166c4eef173df9e610b977d1e2440.png)

*Figura 9. Dashboard de GaranTech publicado en GitHub Pages.*

## 5.2.11. Despliegue adicional con Docker y Render

Además de GitHub Pages, el frontend se empaqueta con Docker y se publica en Render. Render se conecta a la cuenta de GitHub del equipo y construye el servicio a partir del repositorio, tomando la rama main.

### Archivos de configuración (carpeta frontend/)

- **Dockerfile:** construye el frontend en dos etapas. Primero usa Node.js para instalar dependencias y generar el build de Angular; luego usa Nginx para servir la aplicación en el navegador.

- **nginx.conf.template:** plantilla para servir una SPA en un puerto dinámico (\${PORT}), redirigir todas las rutas a index.html, aplicar caché de un año a los archivos estáticos y habilitar compresión Gzip.

![Figura 10. Dockerfile del frontend.](images/cb8e5874e127fc10b2feea1b4b71006c815c0262.jpg)

*Figura 10. Dockerfile del frontend.*

![Figura 11. Plantilla nginx.conf.template.](images/4fa59312c8ed765a009d6442910ea3ef1ff930e9.jpg)

*Figura 11. Plantilla nginx.conf.template.*

### Probar con Docker en el equipo local

> cd frontend
>
> docker build -t garantech .
>
> docker run -p 8080:8080 garantech
>
> \# abrir http://localhost:8080/

![Figura 12. Construcción de la imagen con docker build.](images/fc1acb93d4732a5ac9b7ffb1e7709c6e94f18fe9.png)

*Figura 12. Construcción de la imagen con docker build.*

![Figura 13. Contenedor en ejecución con docker run.](images/a2c106047f88542c645d5a4402313cfed80880ae.png)

*Figura 13. Contenedor en ejecución con docker run.*

### Publicar en Render

1.  Iniciar sesión en Render con la cuenta vinculada a GitHub.

2.  Crear un New Web Service y elegir el repositorio Garantech.

3.  Configurar el nombre (Garantech), el lenguaje Docker y la rama main; indicar Root Directory frontend si el Dockerfile está en esa carpeta.

4.  Pulsar Deploy web service y esperar el mensaje «Deploy succeeded» y «Your service is live».

5.  Abrir https://garantech-1.onrender.com/ para comprobar la aplicación.

![Figura 14. Configuración del Web Service en Render.](images/ed1ed99ecdeac7a2a2a82501a54189c2079b0321.png)

*Figura 14. Configuración del Web Service en Render.*

![Figura 15. Despliegue exitoso en Render.](images/129612a844bbaeee4e45c104376b56f3265f243c.png)

*Figura 15. Despliegue exitoso en Render.*

![Figura 16. Aplicación funcionando en Render.](images/d7d39b722f8229722127ee704b04246a2c6cd174.png)

*Figura 16. Aplicación funcionando en Render.*

> **Nota:** en el plan gratuito de Render el servicio se suspende por inactividad, y la primera solicitud posterior puede tardar unos 50 segundos o más.

## 5.2.12. Versiones y etiquetas (tags)

Cada entrega estable se marca con una etiqueta para saber exactamente qué código estaba vigente. Se recomienda versionado semántico MAYOR.MENOR.PARCHE: MAYOR para cambios incompatibles, MENOR para funcionalidad nueva compatible y PARCHE para correcciones.

> git checkout main
>
> git pull origin main
>
> git tag -a v1.0.0 -m "Primera entrega estable de GaranTech"
>
> git push origin v1.0.0
>
> git tag \# lista las etiquetas
>
> git diff v1.0.0 v1.1.0 \# compara dos versiones

En GitHub, las etiquetas se ven en Code → Tags, y se puede crear una publicación con notas desde Releases → Draft a new release. Para volver a una versión anterior sin perder historial se recomienda git revert antes que git reset --hard.

## 5.2.13. Buenas prácticas y reglas de protección

- Proteger main: Settings → Branches → Add branch ruleset, activando «Require a pull request before merging» (con al menos 1 aprobación) y «Require status checks to pass» (seleccionando build-frontend). Así el bloqueo ante fallos no depende de la disciplina del equipo.

- No subir contraseñas, claves ni tokens. Usar Settings → Secrets and variables → Actions para valores sensibles y mantener los archivos locales en .gitignore.

- Hacer pull de main antes de crear cada rama y hacer commits pequeños y frecuentes.

- Vincular siempre commits y pull requests al número de issue.

- Eliminar las ramas ya fusionadas para mantener el repositorio ordenado.

- Como mejora futura, agregar pruebas automáticas sobre tasación y mora al flujo de CI y un flujo equivalente para el backend.

## 5.2.14. Comandos de referencia

| **Comando**                                | **Para qué sirve**                           |
|--------------------------------------------|----------------------------------------------|
| git clone \<url\>                          | Descargar el repositorio por primera vez     |
| git status                                 | Ver archivos modificados y la rama actual    |
| git branch                                 | Listar ramas locales                         |
| git checkout -b \<rama\>                   | Crear y cambiar a una rama nueva             |
| git checkout \<rama\>                      | Cambiar de rama                              |
| git add .                                  | Preparar todos los cambios para el commit    |
| git commit -m "mensaje"                    | Registrar los cambios preparados             |
| git push -u origin \<rama\>                | Publicar una rama nueva en GitHub            |
| git pull origin main                       | Traer y combinar los últimos cambios de main |
| git fetch origin                           | Descargar cambios sin combinarlos            |
| git merge origin/main                      | Combinar main en la rama actual              |
| git diff \<a\> \<b\>                       | Comparar dos ramas, commits o versiones      |
| git log --oneline --graph --decorate --all | Ver el historial en forma de árbol           |
| git tag -a \<v\> -m "mensaje"              | Crear una etiqueta de versión                |
| git revert \<commit\>                      | Deshacer un commit creando uno nuevo         |

## 5.2.15. Problemas frecuentes

| **Problema**                                  | **Causa probable**                                  | **Solución**                                                                            |
|-----------------------------------------------|-----------------------------------------------------|-----------------------------------------------------------------------------------------|
| El flujo CI aparece en rojo                   | Error de sintaxis o dependencia rota en frontend/   | Revisar el log en Actions, reproducir con npm run build en local, corregir y hacer push |
| «Updates were rejected» al hacer push         | La rama remota tiene commits que no tienes          | git pull origin \<rama\> y volver a hacer push                                          |
| Aviso de conflictos en el pull request        | Otra rama cambió las mismas líneas                  | Seguir la sección 5.2.8                                                                 |
| El sitio publicado se ve sin estilos          | Ruta base incorrecta en el build                    | Verificar --base-href=/Garantech/ en cd-frontend.yml                                    |
| «Permission denied» o error 403 al hacer push | Falta de permisos o credenciales incorrectas        | Confirmar que se aceptó la invitación como colaborador y reautenticarse                 |
| Render tarda en responder                     | Servicio suspendido por inactividad (plan gratuito) | Esperar la primera carga y recargar la página                                           |
| docker run no abre la página                  | Puerto no publicado o en uso                        | Usar -p 8080:8080 y abrir http://localhost:8080/; cerrar el proceso que use el puerto   |
| Se subió node_modules por error               | .gitignore no aplicado                              | git rm -r --cached frontend/node_modules y confirmar                                    |
