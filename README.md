<div align="center">

# Juan Carlos Barrón López

**Desarrollo de software · Ingeniería de IA aplicada**

<picture>
  <source media="(prefers-color-scheme: dark) and (prefers-reduced-motion: reduce)" srcset="docs/assets/escritura-estatica-oscuro.png">
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/assets/escritura-estatica-claro.png">
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/especialidades-oscuro.gif">
  <img src="docs/assets/especialidades-claro.gif" width="560" height="48" alt="Desarrollo y mantengo aplicaciones web y APIs. Integro modelos de IA en aplicaciones. Cuido los permisos y pruebo los cambios.">
</picture>

[![Abrir portafolio](https://img.shields.io/badge/Portafolio-interactivo-59407E?style=flat-square)](https://juancarlosbarronlopez.github.io/JuanCarlosBarronLopez/) [![LinkedIn](https://img.shields.io/badge/LinkedIn-Juan%20Carlos%20Barr%C3%B3n-2268A4?style=flat-square)](https://www.linkedin.com/in/juancarlos-barron/)

<table>
<tr>
<td width="50%"><strong><a href="#repositorios">Proyectos</a></strong><br>Aplicaciones, casos técnicos y cuadernos</td>
<td width="50%"><strong><a href="#stack">Stack técnico</a></strong><br>Herramientas en código público y práctica adicional</td>
</tr>
<tr>
<td><strong><a href="#experiencia">Trayectoria</a></strong><br>OMNARA S.A.S., estadía y formación</td>
<td><strong><a href="#resultados">Entregas</a></strong><br>Código versionado, CI y demos</td>
</tr>
</table>

[Read in English](README.en.md)

</div>

---

## Sobre mí

Trabajo en **desarrollo de software e ingeniería de IA aplicada**. Construyo aplicaciones web y APIs, e integro modelos cuando ayudan a resolver una tarea concreta. Para llevar esa función a una aplicación, defino qué datos recibe el modelo, qué permisos necesita y cómo debe continuar el flujo si un servicio falla. Ahí confluyen mi trabajo de desarrollo y mis bases en arquitectura y seguridad.

Ese mismo criterio me sirve para mantener lo que ya funciona. Cuando algo falla, reproduzco el problema, sigo el recorrido de la petición y compruebo el cambio con una prueba o con pasos que otra persona pueda repetir. Me interesa participar en todo ese recorrido, desde entender el problema hasta dejar una aplicación que se pueda seguir mejorando.

## Repositorios

En estas aplicaciones puedes ver cómo recupero un flujo en tiempo real, cómo separo permisos en una consola de datos y cómo conecto varios proveedores de IA a una misma interfaz.

<table>
<tr>
<td width="50%" valign="top">
<a href="portfolio/evidencia.md#schooltrack"><img src="docs/assets/cards/schooltrack.webp" width="100%" alt="SchoolTrack muestra una ruta por calles, sus paradas y el tiempo estimado"></a>
<h3>SchoolTrack</h3>
<p><strong>OMNARA S.A.S.</strong> · Transporte escolar</p>
<p>Integré rutas por calles y seguimiento en vivo. Cada familia recibe la ubicación de su unidad y el mapa recupera por HTTP la última posición si se corta la conexión.</p>
<p><sub>JavaScript · Vue · Express · MongoDB · Socket.IO</sub></p>
<p><strong><a href="portfolio/evidencia.md#schooltrack">Leer el caso técnico</a></strong><br><sub><a href="https://github.com/JuanCarlosBarronLopez/SchoolTrack">Ver repositorio</a></sub></p>
</td>
<td width="50%" valign="top">
<a href="portfolio/evidencia.md#data-forge"><img src="docs/assets/cards/data-forge.webp" width="100%" alt="Consola SQL y catálogo de tablas de Data Forge"></a>
<h3>Data Forge</h3>
<p><strong>OMNARA S.A.S.</strong> · Administración de datos</p>
<p>Hice que la interfaz genere formularios a partir de cada tabla de MySQL. La consola de consultas tiene una conexión de lectura separada del flujo que edita registros.</p>
<p><sub>PHP · PDO · MySQL · PHPUnit · Docker Compose</sub></p>
<p><strong><a href="portfolio/evidencia.md#data-forge">Leer el caso técnico</a></strong><br><sub><a href="https://github.com/JuanCarlosBarronLopez/DataForge">Ver repositorio</a></sub></p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="portfolio/evidencia.md#chat-lab"><img src="docs/assets/cards/chat-lab.webp" width="100%" alt="Chat Lab muestra dos respuestas a la misma entrada"></a>
<h3>Chat Lab</h3>
<p><strong>Proyecto independiente</strong> · Integración de modelos</p>
<p>Diseñé una forma de cambiar de proveedor, buscar un modelo o añadirlo por ID. Los adaptadores permiten enviar el mismo mensaje a dos configuraciones y revisar ambas respuestas.</p>
<p><sub>TypeScript · Next.js · APIs de modelos · Ollama · Vitest</sub></p>
<p><strong><a href="portfolio/evidencia.md#chat-lab">Leer el caso técnico</a></strong><br><sub><a href="https://github.com/JuanCarlosBarronLopez/ChatBot">Ver repositorio</a></sub></p>
</td>
<td width="50%" valign="top">
<a href="https://tolari.dev/es/"><img src="docs/assets/cards/tolari.webp" width="100%" alt="Portada en español de Tolari con su buscador y herramientas por tarea"></a>
<h3>Tolari</h3>
<p><strong>OMNARA S.A.S.</strong> · Producto publicado</p>
<p>Diseñé y publiqué el catálogo bilingüe alrededor de tareas. Para enviar un único PDF, una persona puede convertir sus fotos, reunirlas y comprimir el resultado desde el navegador.</p>
<p><sub>JavaScript · Web APIs · Cloudflare Workers</sub></p>
<p><strong><a href="https://tolari.dev/es/">Probar Tolari</a></strong><br><sub><a href="portfolio/evidencia.md#tolari">Leer el caso técnico</a></sub></p>
</td>
</tr>
</table>

### Software y producto

En estas aplicaciones me ocupé de que la interfaz reflejara lo que efectivamente puede hacer el sistema. Eso va desde mostrar una ubicación solo a la cuenta autorizada hasta generar un formulario que respete el esquema de la base de datos.

| Si quieres revisar | Empieza por |
| :--- | :--- |
| Qué ocurre con la ubicación cuando se interrumpe la conexión | [SchoolTrack y su vía de recuperación](portfolio/evidencia.md#schooltrack) |
| Cómo pasé del esquema MySQL a una interfaz de edición | [Data Forge y sus formularios por tabla](portfolio/evidencia.md#data-forge) |
| Cómo organicé muchas herramientas alrededor de una tarea | [El catálogo bilingüe de Tolari](portfolio/evidencia.md#tolari) |

### IA aplicada

Trabajo con IA desde la integración y desde la experimentación. En **Chat Lab** me ocupé de conectar proveedores y comparar respuestas dentro de una aplicación. En los cuadernos fijé las condiciones de prueba para ver qué cambiaba al usar otros modelos, datos o reglas de aprendizaje.

- **[Integración de modelos en Chat Lab](portfolio/evidencia.md#chat-lab)**. Adaptadores, catálogos y ejecución local con Ollama.
- **[Clasificación de imágenes](portfolio/evidencia.md#reconocimiento-de-dígitos)**. Comparación de tres modelos y análisis de los errores.
- **[Aprendizaje por refuerzo](portfolio/evidencia.md#robot-de-almacén)**. Rutas en dos cuadrículas, comprobadas con búsqueda en anchura.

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

Cuando diseño una función, reviso qué datos necesita, quién debe poder acceder a ellos y cómo debe responder si algo se interrumpe. Estas son las decisiones que puedes seguir en el código y los casos.

| Competencia | Decisión que puedes revisar |
| :--- | :--- |
| Desarrollo y mantenimiento | [Cómo Data Forge genera formularios a partir de un esquema MySQL](portfolio/evidencia.md#data-forge) |
| Ingeniería de IA | [Cómo Chat Lab conecta proveedores remotos y modelos locales](portfolio/evidencia.md#chat-lab) |
| Arquitectura e integración | [Qué hace SchoolTrack cuando se corta el canal de tiempo real](portfolio/evidencia.md#schooltrack) |
| Seguridad | [Cómo SchoolTrack limita el seguimiento a la unidad asignada](#calidad-y-seguridad) |
| Datos, algoritmos y grafos | [Cómo comparo búsquedas y compruebo recorridos](#algoritmos-y-datos) |
| Calidad y entrega | [Cambios versionados, pruebas automatizadas y una aplicación publicada](#resultados) |

**[Abrir el mapa interactivo de competencias](https://juancarlosbarronlopez.github.io/JuanCarlosBarronLopez/#enfoque)**

## Calidad y seguridad

Para que una familia pueda seguir su transporte, SchoolTrack tiene que resolver dos problemas a la vez. La cuenta debe recibir la ubicación de su unidad y el mapa debe poder recuperar la última posición si se interrumpe la conexión. Restringí la suscripción y conecté la consulta por HTTP con el estado guardado. Las pruebas del servidor comprueban cada comportamiento por separado.

| Cambio | Comprobación |
| :--- | :--- |
| [Permisos y recuperación del seguimiento](https://github.com/JuanCarlosBarronLopez/SchoolTrack/commit/d08133ae6fe48ed1a090afc5b701963b382d2169) | [Pruebas del canal en vivo y de la consulta HTTP](https://github.com/JuanCarlosBarronLopez/SchoolTrack/blob/a24903455c37868b37a4284fd125e0e77bf621f9/backend/tests/websockets.test.js) |

## Stack

Organizo las herramientas según la parte del sistema que resuelven. Las de esta tabla tienen ejemplos en los repositorios públicos. Más abajo está la práctica adicional con lenguajes, grafos, automatización e infraestructura.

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

| Para consultar | Para buscar |
| :--- | :--- |
| [Stack con ejemplos y referencias](portfolio/STACK_PROFESIONAL_ES.md) | [Explorador por tecnología y evidencia](https://juancarlosbarronlopez.github.io/JuanCarlosBarronLopez/#explorador) |

## Experiencia

### OMNARA S.A.S. · Fundador y desarrollador

Fundé **OMNARA S.A.S.** para desarrollar productos web. En Tolari organicé el catálogo a partir de las tareas que una persona quiere completar, diseñé los recorridos y publiqué el sitio en español e inglés. Ese trabajo reunió diseño de producto, implementación web y despliegue en Cloudflare Workers.

[Ver mi aportación en Tolari](portfolio/evidencia.md#tolari)

### Estadía profesional · Cuatro meses en OMNARA

En la estadía desarrollé automatizaciones internas con Python y n8n. Uno de los flujos recibía una tarea y la derivaba a un modelo general o especializado. Definí las reglas de selección, conecté sus etapas y comprobé el funcionamiento del flujo.

### Desarrollo independiente

En mis proyectos independientes construyo integraciones de modelos y preparo experimentos de búsqueda y análisis de datos. Documento la entrada, la configuración y cómo repetir cada ejemplo para que sea posible revisar el resultado.

## Cómo trabajo

**Primero defino qué comportamiento quiero cambiar.** Uso Codex y OpenCode para localizar el código implicado, explorar alternativas y proponer casos de prueba. Cuando una propuesta toca permisos o datos, reviso también qué otras partes del sistema dependen de ese flujo.

Antes de integrarla, reviso el cambio en Git, repito el caso que motivó el trabajo y compruebo las rutas afectadas. En la documentación dejo el motivo del cambio y los pasos para reproducirlo.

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

Aquí puedes abrir un cambio concreto y comprobarlo en el código, en las pruebas o en el producto publicado.

| Entrega | Cambio o producto | Comprobación |
| :--- | :--- | :--- |
| SchoolTrack | [Cambio de seguimiento y acceso](https://github.com/JuanCarlosBarronLopez/SchoolTrack/commit/d08133ae6fe48ed1a090afc5b701963b382d2169) | [Ejecución de CI](https://github.com/JuanCarlosBarronLopez/SchoolTrack/actions/runs/48191439209) |
| Data Forge | [Consola SQL de lectura](https://github.com/JuanCarlosBarronLopez/DataForge/commit/0e7c2f0da9494a07e4444c013ef2368c8d96e081) | [Ejecución de CI](https://github.com/JuanCarlosBarronLopez/DataForge/actions/runs/48181405991) |
| Chat Lab | [Integración de proveedores](https://github.com/JuanCarlosBarronLopez/ChatBot/commit/1200da50aafcbbff12cf766211062d03cf0c5a7a) | [Suite de pruebas](https://github.com/JuanCarlosBarronLopez/ChatBot/tree/1200da50aafcbbff12cf766211062d03cf0c5a7a/tests) |
| Tolari | [Producto publicado](https://tolari.dev/es/) | [Alcance del catálogo y demostraciones](portfolio/evidencia.md#tolari) |

**[Ver gráficas y condiciones de los experimentos](https://juancarlosbarronlopez.github.io/JuanCarlosBarronLopez/#resultados-laboratorios)**

---

## Contacto

Me interesa contribuir a equipos que desarrollan aplicaciones, mantienen servicios o llevan la IA a sus productos.

**[Escríbeme en LinkedIn](https://www.linkedin.com/in/juancarlos-barron/)**
