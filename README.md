<div align="center">

# Juan Carlos Barrón López

**Desarrollador de software · Integración de IA**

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

Soy desarrollador de software especializado en integrar inteligencia artificial. Construyo aplicaciones web, APIs y automatizaciones, desde las primeras decisiones de diseño hasta el despliegue. Cuando mejoro una aplicación que ya está en uso, parto del problema que hay que resolver y reviso qué funciones dependen de la parte que voy a cambiar.

Al incorporar un modelo, diseño la integración para que encaje con la arquitectura de la aplicación y respete sus reglas de acceso a los datos. Documento cómo se conecta y cómo comprobar su comportamiento. Si más adelante cambia el proveedor o se amplía la función, quien mantenga el código puede ver dónde intervenir y qué volver a probar.

## Repositorios

En las tarjetas puedes abrir el código de las aplicaciones, leer qué decidí en cada caso o probar Tolari en el navegador.

<table>
<tr>
<td width="50%" valign="top">
<a href="portfolio/evidencia.md#schooltrack"><img src="docs/assets/cards/schooltrack.webp" width="100%" alt="SchoolTrack muestra una ruta por calles, sus paradas y el tiempo estimado"></a>
<h3>SchoolTrack</h3>
<p><strong>OMNARA S.A.S.</strong> · Transporte escolar</p>
<p>SchoolTrack permite planear rutas escolares por calles y consultar la ubicación de la unidad asignada. Integré el cálculo de recorridos y el seguimiento en vivo, con una consulta que recupera la última posición si se corta la conexión.</p>
<p><sub>JavaScript · Vue · Express · MongoDB · Socket.IO</sub></p>
<p><strong><a href="portfolio/evidencia.md#schooltrack">Leer el caso técnico</a></strong><br><sub><a href="https://github.com/JuanCarlosBarronLopez/SchoolTrack">Ver repositorio</a></sub></p>
</td>
<td width="50%" valign="top">
<a href="portfolio/evidencia.md#data-forge"><img src="docs/assets/cards/data-forge.webp" width="100%" alt="Consola SQL y catálogo de tablas de Data Forge"></a>
<h3>Data Forge</h3>
<p><strong>OMNARA S.A.S.</strong> · Administración de datos</p>
<p>Data Forge permite administrar tablas MySQL con estructuras distintas desde una misma interfaz. Diseñé formularios que se generan a partir de cada esquema y separé las consultas de solo lectura del flujo de edición.</p>
<p><sub>PHP · PDO · MySQL · PHPUnit · Docker Compose</sub></p>
<p><strong><a href="portfolio/evidencia.md#data-forge">Leer el caso técnico</a></strong><br><sub><a href="https://github.com/JuanCarlosBarronLopez/DataForge">Ver repositorio</a></sub></p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="portfolio/evidencia.md#chat-lab"><img src="docs/assets/cards/chat-lab.webp" width="100%" alt="Chat Lab muestra dos respuestas a la misma entrada"></a>
<h3>Chat Lab</h3>
<p><strong>Proyecto independiente</strong> · Integración de modelos</p>
<p>Chat Lab permite comparar cómo responden dos configuraciones al mismo mensaje. Implementé los adaptadores para consultar catálogos y cambiar de proveedor desde la misma interfaz, con soporte para modelos locales mediante Ollama.</p>
<p><sub>TypeScript · Next.js · APIs de modelos · Ollama · Vitest</sub></p>
<p><strong><a href="portfolio/evidencia.md#chat-lab">Leer el caso técnico</a></strong><br><sub><a href="https://github.com/JuanCarlosBarronLopez/ChatBot">Ver repositorio</a></sub></p>
</td>
<td width="50%" valign="top">
<a href="https://tolari.dev/es/"><img src="docs/assets/cards/tolari.webp" width="100%" alt="Portada en español de Tolari con su buscador y herramientas por tarea"></a>
<h3>Tolari</h3>
<p><strong>OMNARA S.A.S.</strong> · Producto publicado</p>
<p>Para enviar varias fotos en un solo PDF, Tolari guía la conversión, la unión y la compresión en el navegador. Diseñé el catálogo alrededor de tareas como esta y publiqué el sitio en español e inglés.</p>
<p><sub>JavaScript · Web APIs · Cloudflare Workers</sub></p>
<p><strong><a href="https://tolari.dev/es/">Probar Tolari</a></strong><br><sub><a href="portfolio/evidencia.md#tolari">Leer el caso técnico</a></sub></p>
</td>
</tr>
</table>

### Software y producto

Una interfaz puede ayudar a entender qué se puede hacer con el sistema. En SchoolTrack, el mapa muestra la unidad asociada a la cuenta. En Data Forge, el formulario refleja la estructura de cada tabla. En Tolari, la navegación guía al usuario hacia el siguiente paso de una tarea.

| Si quieres revisar | Empieza por |
| :--- | :--- |
| Qué ocurre con la ubicación cuando se interrumpe la conexión | [SchoolTrack y su vía de recuperación](portfolio/evidencia.md#schooltrack) |
| Cómo pasé del esquema MySQL a una interfaz de edición | [Data Forge y sus formularios por tabla](portfolio/evidencia.md#data-forge) |
| Cómo organicé muchas herramientas alrededor de una tarea | [El catálogo bilingüe de Tolari](portfolio/evidencia.md#tolari) |

### IA aplicada

En **Chat Lab** trabajé en cómo incorporar modelos a una aplicación y comparar sus respuestas con el mismo mensaje. En los cuadernos, la pregunta es otra. Preparo un experimento para ver cómo cambian las predicciones cuando ajusto los datos o las reglas de aprendizaje.

- **[Integración de modelos en Chat Lab](portfolio/evidencia.md#chat-lab)**. Adaptadores, catálogos y ejecución local con Ollama.
- **[Clasificación de imágenes](portfolio/evidencia.md#reconocimiento-de-dígitos)**. Comparación de tres modelos y análisis de los errores.
- **[Aprendizaje por refuerzo](portfolio/evidencia.md#robot-de-almacén)**. Rutas en dos cuadrículas, comprobadas con búsqueda en anchura.

### Algoritmos y datos

<details>
<summary><strong>Simulador, cuadernos y resultados reproducibles</strong></summary>

<table>
<tr>
<td width="50%" valign="top"><a href="portfolio/evidencia.md#hill-climbing"><img src="docs/assets/cards/hill-climbing.webp" width="100%" alt="Laberinto y decisiones de búsqueda en el simulador Hill Climbing"></a><h4>Hill Climbing</h4><p>¿Qué ocurre cuando elegir el mejor paso disponible te deja atrapado? En el mapa B, la búsqueda por mayor mejora llegó a la meta desde 24 de 50 celdas. Con una penalización por revisitar celdas, llegó desde las 50.</p><a href="portfolio/evidencia.md#hill-climbing">Ver experimento</a></td>
<td width="50%" valign="top"><a href="portfolio/evidencia.md#reconocimiento-de-dígitos"><img src="docs/assets/cards/digitos.webp" width="100%" alt="Comparación de errores de KNN, SVM y MLP"></a><h4>Reconocimiento de dígitos</h4><p>Comparé tres modelos para entender cómo cambian los errores al ampliar los datos de entrenamiento. SVM con los datos originales y MLP con datos aumentados acertaron 357 de 360 casos en el conjunto de prueba.</p><a href="portfolio/evidencia.md#reconocimiento-de-dígitos">Ver cuaderno y resultados</a></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="portfolio/evidencia.md#robot-de-almacén"><img src="docs/assets/cards/robot.webp" width="100%" alt="Dos rutas de 8 y 14 movimientos en cuadrículas de almacén"></a><h4>Robot de almacén</h4><p>Entrené un agente con Q-learning para llevar un paquete a su destino. Después usé búsqueda en anchura para comprobar que las rutas de 8 y 14 movimientos eran las más cortas en sus respectivos mapas.</p><a href="portfolio/evidencia.md#robot-de-almacén">Ver cuaderno y recorridos</a></td>
<td width="50%" valign="top"><a href="portfolio/evidencia.md#segmentación-de-clientes"><img src="docs/assets/cards/segmentacion.webp" width="100%" alt="Dispersión de ingresos y gasto con los centroides de cinco grupos"></a><h4>Segmentación de clientes</h4><p>Probé distintas formas de agrupar a 200 clientes por sus ingresos y su gasto. La configuración de cinco grupos obtuvo la mejor silueta media, una medida de la similitud dentro de cada grupo y de su separación respecto a los demás.</p><a href="portfolio/evidencia.md#segmentación-de-clientes">Ver cuaderno y análisis</a></td>
</tr>
</table>

</details>

## Enfoque técnico

El diseño empieza por lo que la aplicación necesita resolver. A partir de ahí elijo qué responsabilidades conviene separar y cuánta complejidad se justifica. En cada caso puedes ver cómo llevé una de esas decisiones al código.

| Competencia | Decisión que puedes revisar |
| :--- | :--- |
| Desarrollo y mantenimiento | [Cómo añadí una consulta de respaldo para el seguimiento de SchoolTrack](https://github.com/JuanCarlosBarronLopez/SchoolTrack/commit/d08133ae6fe48ed1a090afc5b701963b382d2169) |
| Integración de IA en aplicaciones | [Cómo Chat Lab conecta distintos proveedores y modelos locales con adaptadores](portfolio/evidencia.md#chat-lab) |
| Arquitectura e integración | [Cómo separé la edición de registros y la consola de consultas en Data Forge](portfolio/evidencia.md#data-forge) |
| Seguridad | [Cómo SchoolTrack limita el seguimiento a la unidad asignada](#calidad-y-seguridad) |
| Datos, algoritmos y grafos | [Cómo comparo el recorrido de distintos algoritmos sobre el mismo mapa](portfolio/evidencia.md#hill-climbing) |
| Calidad y entrega | [Pruebas de aplicación y análisis estático en Data Forge](https://github.com/JuanCarlosBarronLopez/DataForge/actions/runs/48181405991) |

**[Abrir el mapa interactivo de competencias](https://juancarlosbarronlopez.github.io/JuanCarlosBarronLopez/#enfoque)**

## Calidad y seguridad

En SchoolTrack, cada familia debe recibir únicamente la ubicación de la unidad que tiene asignada. Limité la suscripción en vivo y añadí una consulta por HTTP para que el mapa pueda recuperar la última posición guardada si se pierde la conexión. Las pruebas del servidor verifican por separado quién puede suscribirse y si la posición guardada se puede consultar.

| Cambio | Comprobación |
| :--- | :--- |
| [Permisos y recuperación del seguimiento](https://github.com/JuanCarlosBarronLopez/SchoolTrack/commit/d08133ae6fe48ed1a090afc5b701963b382d2169) | [Pruebas del canal en vivo y de la consulta HTTP](https://github.com/JuanCarlosBarronLopez/SchoolTrack/blob/a24903455c37868b37a4284fd125e0e77bf621f9/backend/tests/websockets.test.js) |

## Stack

La tabla reúne las tecnologías que puedes encontrar en el código público. Por ejemplo, uso JavaScript y TypeScript en aplicaciones web, PHP en Data Forge y Python para recorrer grafos y repetir experimentos. Debajo está mi práctica con otros lenguajes, automatización, grafos e infraestructura.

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
| Pruebas y entrega | Git y Docker Compose. Los repositorios incluyen pruebas con Jest, Supertest, Vitest, Testing Library y PHPUnit, análisis con PHPStan y ejecuciones en GitHub Actions. Tolari está publicado en Cloudflare Workers. |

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

Fundé OMNARA S.A.S. para desarrollar productos web. En Tolari organicé el catálogo por lo que la gente necesita hacer. Diseñé recorridos que conectan varias herramientas en una misma tarea y publiqué el sitio en español e inglés.

[Ver mi aportación en Tolari](portfolio/evidencia.md#tolari)

### Estadía universitaria · Cuatro meses en OMNARA

Durante mi estadía universitaria de cuatro meses en OMNARA desarrollé automatizaciones internas con Python y n8n. Para ajustar la capacidad del modelo a cada tarea, diseñé un prototipo que elegía entre un modelo general de menor costo y uno especializado. Implementé las reglas de selección y comprobé cómo se ejecutaban las distintas etapas.

### Desarrollo independiente

En mis proyectos independientes integro modelos en aplicaciones y preparo experimentos para comparar algoritmos. En los cuadernos documento los datos, los parámetros y los pasos de ejecución para que otra persona pueda repetir las pruebas.

## Cómo trabajo

Para una función nueva, empiezo por definir qué debe poder hacer quien la usa. Si estoy corrigiendo un fallo, primero lo reproduzco y sigo la petición hasta encontrar el origen. Cuando entro a un repositorio existente, reviso sus convenciones y sus pruebas antes de cambiar el código.

Uso Codex y OpenCode para explorar alternativas o preparar pruebas. Antes de incorporar una propuesta, reviso el cambio en Git y compruebo los flujos que puede afectar. Dejo por escrito qué cambió y cómo puede verificarlo otra persona.

## Certificaciones y formación

Estudio **Ingeniería en Tecnologías de la Información e Innovación Digital** en la Universidad Tecnológica de San Juan del Río, en el área de Desarrollo de Software Multiplataforma. [Oferta educativa de la UTSJR](https://www.utsjr.edu.mx/ofertaEducativa.php)

**Idiomas** · Español nativo e inglés intermedio (B1, autoevaluado).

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

Si quieres comprobar una entrega, puedes abrir el cambio y consultar las pruebas de esa versión. Tolari también se puede probar directamente en el navegador.

| Entrega | Cambio o producto | Comprobación |
| :--- | :--- | :--- |
| SchoolTrack | [Permisos y recuperación del seguimiento](https://github.com/JuanCarlosBarronLopez/SchoolTrack/commit/d08133ae6fe48ed1a090afc5b701963b382d2169) | [Ejecución de CI](https://github.com/JuanCarlosBarronLopez/SchoolTrack/actions/runs/48191439209) |
| Data Forge | [Conexión de solo lectura para la consola SQL](https://github.com/JuanCarlosBarronLopez/DataForge/commit/0e7c2f0da9494a07e4444c013ef2368c8d96e081) | [Ejecución de CI](https://github.com/JuanCarlosBarronLopez/DataForge/actions/runs/48181405991) |
| Chat Lab | [Adaptadores para catálogos y generación](https://github.com/JuanCarlosBarronLopez/ChatBot/commit/1200da50aafcbbff12cf766211062d03cf0c5a7a) | [Suite de pruebas](https://github.com/JuanCarlosBarronLopez/ChatBot/tree/1200da50aafcbbff12cf766211062d03cf0c5a7a/tests) |
| Tolari | [Producto publicado](https://tolari.dev/es/) | [Alcance del catálogo y demostraciones](portfolio/evidencia.md#tolari) |

**[Ver gráficas y condiciones de los experimentos](https://juancarlosbarronlopez.github.io/JuanCarlosBarronLopez/#resultados-laboratorios)**

---

## Contacto

Me interesa sumarme a un equipo que construya aplicaciones, mantenga servicios en uso o esté incorporando IA a sus productos.

**[Escríbeme en LinkedIn](https://www.linkedin.com/in/juancarlos-barron/)**
