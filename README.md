<div align="center">

# Juan Carlos Barrón López

**Desarrollo de software · Ingeniería de IA aplicada**

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/assets/escritura-estatica.png">
  <img src="docs/assets/especialidades.gif" width="560" height="48" alt="Desarrollo y mantengo aplicaciones web y APIs. Integro modelos de IA en aplicaciones. Cuido los permisos y pruebo los cambios.">
</picture>

[![Abrir portafolio](https://img.shields.io/badge/Portafolio-interactivo-59407E?style=flat-square)](https://juancarlosbarronlopez.github.io/JuanCarlosBarronLopez/) [![LinkedIn](https://img.shields.io/badge/LinkedIn-Juan%20Carlos%20Barr%C3%B3n-2268A4?style=flat-square)](https://www.linkedin.com/in/juancarlos-barron/)

[Proyectos](#repositorios) · [Competencias](#enfoque-técnico) · [Stack](#stack) · [Trayectoria](#experiencia) · [Credenciales](#certificaciones-y-formación) · [Entregas](#resultados) · [English](README.en.md)

</div>

---

## Sobre mí

Soy desarrollador de software. Me gusta entender cómo está hecha una aplicación antes de cambiarla. Si algo falla, empiezo por reproducirlo y sigo el recorrido de los datos para encontrar el origen del problema.

También trabajo en integraciones de IA. Me interesa tanto conectar un modelo como decidir cómo debería responder la aplicación si ese proveedor deja de estar disponible. Quiero seguir creciendo en ingeniería de IA aplicada con bases en arquitectura de software y seguridad.

## Repositorios

**[Software y producto](#software-y-producto) · [IA aplicada](#ia-aplicada) · [Algoritmos y datos](#algoritmos-y-datos) · [Calidad y seguridad](#calidad-y-seguridad)**

<table>
<tr>
<td width="50%" valign="top">
<a href="portfolio/evidencia.md#schooltrack"><img src="docs/assets/cards/schooltrack.webp" width="100%" alt="SchoolTrack muestra una ruta por calles, sus paradas y el tiempo estimado"></a>
<h3>SchoolTrack</h3>
<p><strong>OMNARA S.A.S.</strong> · Transporte escolar</p>
<p>Integré rutas sobre calles y seguimiento en vivo. Cada familia puede ver su unidad y el mapa recupera la última posición si se corta la conexión.</p>
<p><sub>JavaScript · Vue · Express · MongoDB · Socket.IO</sub></p>
<p><a href="portfolio/evidencia.md#schooltrack">Caso técnico</a> · <a href="https://github.com/JuanCarlosBarronLopez/SchoolTrack">Repositorio</a></p>
</td>
<td width="50%" valign="top">
<a href="portfolio/evidencia.md#data-forge"><img src="docs/assets/cards/data-forge.webp" width="100%" alt="Consola SQL y catálogo de tablas de Data Forge"></a>
<h3>Data Forge</h3>
<p><strong>OMNARA S.A.S.</strong> · Administración de datos</p>
<p>Diseñé formularios que se adaptan al esquema de MySQL y separé la consola de consultas de las operaciones que modifican datos.</p>
<p><sub>PHP · PDO · MySQL · PHPUnit · Docker Compose</sub></p>
<p><a href="portfolio/evidencia.md#data-forge">Caso técnico</a> · <a href="https://github.com/JuanCarlosBarronLopez/DataForge">Repositorio</a></p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="portfolio/evidencia.md#chat-lab"><img src="docs/assets/cards/chat-lab.webp" width="100%" alt="Chat Lab muestra dos respuestas a la misma entrada"></a>
<h3>Chat Lab</h3>
<p><strong>Proyecto independiente</strong> · Integración de modelos</p>
<p>Implementé adaptadores para consultar catálogos de distintos proveedores y comparar dos configuraciones de IA con el mismo mensaje.</p>
<p><sub>TypeScript · Next.js · APIs de modelos · Ollama · Vitest</sub></p>
<p><a href="portfolio/evidencia.md#chat-lab">Caso técnico</a> · <a href="https://github.com/JuanCarlosBarronLopez/ChatBot">Repositorio</a></p>
</td>
<td width="50%" valign="top">
<a href="https://tolari.dev/es/"><img src="docs/assets/cards/tolari.webp" width="100%" alt="Portada en español de Tolari con su buscador y herramientas por tarea"></a>
<h3>Tolari</h3>
<p><strong>OMNARA S.A.S.</strong> · Producto publicado</p>
<p>Diseñé y publiqué un catálogo bilingüe que guía tareas como convertir fotos en páginas, combinarlas y comprimir el PDF resultante.</p>
<p><sub>JavaScript · Web APIs · Cloudflare Workers</sub></p>
<p><a href="https://tolari.dev/es/">Probar Tolari</a> · <a href="portfolio/evidencia.md#tolari">Caso técnico</a></p>
</td>
</tr>
</table>

### Software y producto

[Planificación de rutas y recuperación del seguimiento](portfolio/evidencia.md#schooltrack) · [Formularios generados desde un esquema MySQL](portfolio/evidencia.md#data-forge) · [Diseño y publicación de un catálogo bilingüe](portfolio/evidencia.md#tolari)

### IA aplicada

[Adaptadores de proveedor y comparación de configuraciones](portfolio/evidencia.md#chat-lab) · [Clasificación de imágenes y análisis de errores](portfolio/evidencia.md#reconocimiento-de-dígitos) · [Aprendizaje por refuerzo en cuadrículas](portfolio/evidencia.md#robot-de-almacén)

### Algoritmos y datos

<details>
<summary><strong>Simulador, cuadernos y resultados reproducibles</strong></summary>

<table>
<tr>
<td width="50%" valign="top"><a href="portfolio/evidencia.md#hill-climbing"><img src="docs/assets/cards/hill-climbing.webp" width="100%" alt="Laberinto y decisiones de búsqueda en el simulador Hill Climbing"></a><h4>Hill Climbing</h4><p>Simulador en Python para observar dónde se atasca una búsqueda local. En el mapa B, la mayor mejora llega a la meta desde 24 de 50 celdas iniciales y la penalización por revisitas desde 50 de 50.</p><a href="portfolio/evidencia.md#hill-climbing">Ver experimento</a></td>
<td width="50%" valign="top"><a href="portfolio/evidencia.md#reconocimiento-de-dígitos"><img src="docs/assets/cards/digitos.webp" width="100%" alt="Comparación de errores de KNN, SVM y MLP"></a><h4>Reconocimiento de dígitos</h4><p>Comparé KNN, SVM y MLP. SVM con los datos originales y MLP con datos aumentados acertaron 357 de 360 casos en el conjunto de prueba del cuaderno.</p><a href="portfolio/evidencia.md#reconocimiento-de-dígitos">Ver cuaderno y resultados</a></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="portfolio/evidencia.md#robot-de-almacén"><img src="docs/assets/cards/robot.webp" width="100%" alt="Dos rutas de 8 y 14 movimientos en cuadrículas de almacén"></a><h4>Robot de almacén</h4><p>Entrené una política con Q-learning y comprobé con búsqueda en anchura que las rutas de 8 y 14 movimientos eran mínimas en los dos mapas.</p><a href="portfolio/evidencia.md#robot-de-almacén">Ver cuaderno y recorridos</a></td>
<td width="50%" valign="top"><a href="portfolio/evidencia.md#segmentación-de-clientes"><img src="docs/assets/cards/segmentacion.webp" width="100%" alt="Dispersión de ingresos y gasto con los centroides de cinco grupos"></a><h4>Segmentación de clientes</h4><p>Comparé agrupaciones de ingresos y gasto. Cinco grupos obtuvieron la mejor silueta media entre las configuraciones probadas en la muestra de 200 clientes.</p><a href="portfolio/evidencia.md#segmentación-de-clientes">Ver cuaderno y análisis</a></td>
</tr>
</table>

</details>

## Enfoque técnico

| Competencia | Qué puedes revisar |
| :--- | :--- |
| Desarrollo y mantenimiento | [Cómo Data Forge genera formularios a partir de un esquema MySQL](portfolio/evidencia.md#data-forge) |
| Ingeniería de IA | [Cómo Chat Lab conecta proveedores remotos y modelos locales](portfolio/evidencia.md#chat-lab) |
| Arquitectura e integración | [Qué hace SchoolTrack cuando se corta el canal de tiempo real](portfolio/evidencia.md#schooltrack) |
| Seguridad | [Cómo SchoolTrack limita el seguimiento a la unidad asignada](#calidad-y-seguridad) |
| Datos, algoritmos y grafos | [Cómo comparo búsquedas y compruebo recorridos](#algoritmos-y-datos) |
| Calidad y entrega | [Cambios versionados, pruebas automatizadas y una aplicación publicada](#resultados) |

[Explorar el mapa interactivo de competencias](https://juancarlosbarronlopez.github.io/JuanCarlosBarronLopez/#enfoque)

## Calidad y seguridad

En SchoolTrack, cada familia debía recibir únicamente la ubicación de la unidad asignada. Restringí esa suscripción y añadí una vía para recuperar la última posición guardada cuando se corta la conexión en vivo. Las pruebas del servidor comprueban por separado los permisos del canal y la consulta de la posición por HTTP.

[Leer las pruebas del servidor](https://github.com/JuanCarlosBarronLopez/SchoolTrack/blob/a24903455c37868b37a4284fd125e0e77bf621f9/backend/tests/websockets.test.js) · [Ver el cambio completo](https://github.com/JuanCarlosBarronLopez/SchoolTrack/commit/d08133ae6fe48ed1a090afc5b701963b382d2169)

## Stack

<div align="center">
<img src="https://skillicons.dev/icons?i=js,ts,python,php,vue,react,nextjs,express&amp;theme=dark" width="376" height="44" alt="JavaScript, TypeScript, Python, PHP, Vue, React, Next.js y Express">
<img src="https://skillicons.dev/icons?i=mysql,mongodb,docker,git,githubactions,vitest&amp;theme=dark" width="282" height="44" alt="MySQL, MongoDB, Docker, Git, GitHub Actions y Vitest">
</div>

| Área | Tecnologías que puedes ver en código público |
| :--- | :--- |
| Aplicaciones web y APIs | JavaScript, TypeScript, PHP, React, Next.js, Vue, Node.js, Express y PDO |
| Datos y tiempo real | MySQL, MongoDB, Redis opcional, Socket.IO, SSE, Leaflet, OSRM y GeoJSON |
| Integración de modelos | APIs de OpenAI, Gemini, Anthropic y OpenRouter, con integración local mediante Ollama |
| Algoritmos y análisis | Python, NumPy, pandas, scikit-learn, Matplotlib y Colab. Búsqueda local, A*, búsqueda en anchura, clasificación, agrupamiento y aprendizaje por refuerzo |
| Pruebas, documentación y entrega | Git, Docker Compose, GitHub Actions, Jest, Supertest, Vitest, Testing Library, PHPUnit, PHPStan y Cloudflare Workers |

<details>
<summary><strong>Práctica adicional, proyectos internos y formación</strong></summary>

- **Lenguajes y prototipos.** C# y C++ en práctica de programación. Familiaridad con Dart. FastAPI y Django en prototipos internos.
- **Datos y grafos.** Modelado de relaciones y consultas con Neo4j y Cypher. Visualización con Cytoscape.js y práctica con PostgreSQL, SQLAlchemy, Alembic, SQLite y Power BI.
- **Automatización y herramientas.** Python y n8n para flujos internos. Agentes, MCP, Postman y Playwright. Linux, DNS y TLS para preparar y revisar servicios.
- **Infraestructura y métodos.** Práctica con Cloudflare Pages y R2, AWS, Oracle Cloud, Azure y Google Cloud. Fundamentos de Kubernetes, Supabase y Firebase. Formación en Scrum y experiencia organizando entregas con Kanban.

</details>

[Ver el stack completo y sus referencias](portfolio/STACK_PROFESIONAL_ES.md) · [Buscar por tecnología](https://juancarlosbarronlopez.github.io/JuanCarlosBarronLopez/#explorador)

## Experiencia

### OMNARA S.A.S. · Fundador y desarrollador

Fundé OMNARA S.A.S., donde desarrollo productos web. En Tolari diseñé el catálogo y los recorridos por tarea, y me encargué de publicar la versión bilingüe. [Ver mi aportación en Tolari](portfolio/evidencia.md#tolari)

### Estadía profesional · Cuatro meses en OMNARA

Desarrollé automatizaciones internas con Python y n8n. En uno de los flujos definí las reglas para enviar cada tarea a un modelo general o a uno especializado, y comprobé el funcionamiento de sus etapas.

### Desarrollo independiente

En mis proyectos independientes trabajo con integración de modelos, búsqueda y análisis de datos. Documento cómo ejecutar los ejemplos y qué condiciones afectan los resultados. [Ver los casos técnicos](portfolio/evidencia.md)

## Cómo trabajo

Uso Codex y OpenCode para localizar el código que interviene en un problema y explorar casos de prueba. Antes de integrar una propuesta, reviso los cambios en Git y vuelvo a ejecutar el caso que quería corregir. Dejo los pasos de reproducción y las decisiones necesarias para que otra persona pueda revisar el cambio.

## Certificaciones y formación

**Ingeniería en Tecnologías de la Información e Innovación Digital**, en curso en la Universidad Tecnológica de San Juan del Río. Área de Desarrollo de Software Multiplataforma. [Oferta educativa de la UTSJR](https://www.utsjr.edu.mx/ofertaEducativa.php)

**Idiomas** · Español nativo e inglés intermedio (B1 declarado).

<details open>
<summary><strong>Credenciales y cursos principales</strong></summary>

<!-- BEGIN CREDENCIALES -->
| Credencial | Entidad | Tipo y fecha |
| :--- | :--- | :--- |
| [Scrum Fundamentals Certified (SFC)](docs/certificados/scrum.pdf) | SCRUMstudy | Certificación · 3 nov 2026 |
| [Enterprise Design Thinking Practitioner](docs/certificados/ibm.pdf) | IBM SkillsBuild | Insignia · 16 feb 2026 |
| [Fundamentos de Python 1](docs/certificados/python1.pdf) | Cisco Networking Academy | Curso · 26 may 2025 |
| [Python Essentials 2](docs/certificados/python2.pdf) | Cisco Networking Academy | Curso · 3 jul 2025 |
| [Fundamentos de Linux](docs/certificados/linux.pdf) | Cisco Networking Academy | Curso · 14 abr 2025 |
| [API Beginner Learning Path](https://verify.skilljar.com/c/mz4d55vp7iap) | Postman Academy | Curso · 16 feb 2026 |
| [AWS Cloud Practitioner Essentials (Español LATAM)](docs/certificados/aws.pdf) | AWS Training and Certification | Curso · 30 nov 2026 |
| [Innovation Through Design: Think, Make, Break, Repeat](https://coursera.org/verify/OXGZVHDUO1OF) | The University of Sydney / Coursera | Curso · 2 jun 2025 |
<!-- END CREDENCIALES -->

</details>

<details>
<summary><strong>Formación complementaria en IA y productividad</strong></summary>

<!-- BEGIN FORMACIÓN COMPLEMENTARIA -->
- [Python](docs/certificados/python-short.pdf) · Santander Open Academy · 22 jun 2025.
- [Fundamentos de ChatGPT](docs/certificados/chatgpt.pdf) · Santander Open Academy · 22 jun 2025.
- [Prompting responsable: maximiza la IA en tu negocio](docs/certificados/prompt.pdf) · Santander Open Academy · 22 jun 2025.
- [Copilot: domina la IA en Microsoft 365](docs/certificados/copilot.pdf) · Santander Open Academy · 22 jun 2025.
- [Google: Inteligencia Artificial y productividad](docs/certificados/productivity.pdf) · Santander Open Academy · 22 jun 2025.
<!-- END FORMACIÓN COMPLEMENTARIA -->

</details>

## Resultados

### Entregas implementadas

| Entrega | Evidencia directa |
| :--- | :--- |
| SchoolTrack | [Cambio de seguimiento y acceso](https://github.com/JuanCarlosBarronLopez/SchoolTrack/commit/d08133ae6fe48ed1a090afc5b701963b382d2169) · [Ejecución de CI](https://github.com/JuanCarlosBarronLopez/SchoolTrack/actions/runs/48191439209) |
| Data Forge | [Consola SQL de lectura](https://github.com/JuanCarlosBarronLopez/DataForge/commit/0e7c2f0da9494a07e4444c013ef2368c8d96e081) · [Ejecución de CI](https://github.com/JuanCarlosBarronLopez/DataForge/actions/runs/48181405991) |
| Chat Lab | [Integración de proveedores](https://github.com/JuanCarlosBarronLopez/ChatBot/commit/1200da50aafcbbff12cf766211062d03cf0c5a7a) · [Suite de pruebas](https://github.com/JuanCarlosBarronLopez/ChatBot/tree/1200da50aafcbbff12cf766211062d03cf0c5a7a/tests) |
| Tolari | [Producto publicado](https://tolari.dev/es/) · [Alcance del catálogo y demostraciones](portfolio/evidencia.md#tolari) |

[Ver las gráficas y las condiciones de los experimentos](https://juancarlosbarronlopez.github.io/JuanCarlosBarronLopez/#resultados-laboratorios)

---

## Contacto

Me interesa conversar con equipos que desarrollan aplicaciones web, mantienen servicios o integran IA en sus productos.

[Escríbeme en LinkedIn](https://www.linkedin.com/in/juancarlos-barron/) · [Portafolio web](https://juancarlosbarronlopez.github.io/JuanCarlosBarronLopez/) · [Ver mis casos técnicos](portfolio/evidencia.md)
