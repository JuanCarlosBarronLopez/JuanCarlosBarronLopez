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

**[Ver mi CV en la web →](https://juancarlosbarronlopez.github.io/JuanCarlosBarronLopez/cv/)**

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
<p><a href="portfolio/evidencia.md#schooltrack"><img src="docs/assets/actions/caso.webp" height="32" alt="Leer el caso técnico"></a> <a href="https://github.com/JuanCarlosBarronLopez/SchoolTrack"><img src="docs/assets/actions/repositorio.webp" height="32" alt="Ver repositorio"></a></p>
</td>
<td width="50%" valign="top">
<a href="portfolio/evidencia.md#data-forge"><img src="docs/assets/cards/data-forge.webp" width="100%" alt="Consola SQL y catálogo de tablas de Data Forge"></a>
<h3>Data Forge</h3>
<p><strong>OMNARA S.A.S.</strong> · Administración de datos</p>
<p>Data Forge permite administrar tablas MySQL con estructuras distintas desde una misma interfaz. Diseñé formularios que se generan a partir de cada esquema y separé las consultas de solo lectura del flujo de edición.</p>
<p><sub>PHP · PDO · MySQL · PHPUnit · Docker Compose</sub></p>
<p><a href="portfolio/evidencia.md#data-forge"><img src="docs/assets/actions/caso.webp" height="32" alt="Leer el caso técnico"></a> <a href="https://github.com/JuanCarlosBarronLopez/DataForge"><img src="docs/assets/actions/repositorio.webp" height="32" alt="Ver repositorio"></a></p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="portfolio/evidencia.md#chat-lab"><img src="docs/assets/cards/chat-lab.webp" width="100%" alt="Chat Lab muestra dos respuestas a la misma entrada"></a>
<h3>Chat Lab</h3>
<p><strong>Proyecto independiente</strong> · Integración de modelos</p>
<p>Chat Lab permite comparar cómo responden dos configuraciones al mismo mensaje. Implementé los adaptadores para consultar catálogos y cambiar de proveedor desde la misma interfaz, con soporte para modelos locales mediante Ollama.</p>
<p><sub>TypeScript · Next.js · APIs de modelos · Ollama · Vitest</sub></p>
<p><a href="portfolio/evidencia.md#chat-lab"><img src="docs/assets/actions/caso.webp" height="32" alt="Leer el caso técnico"></a> <a href="https://github.com/JuanCarlosBarronLopez/ChatBot"><img src="docs/assets/actions/repositorio.webp" height="32" alt="Ver repositorio"></a></p>
</td>
<td width="50%" valign="top">
<a href="https://tolari.dev/es/"><img src="docs/assets/cards/tolari.webp" width="100%" alt="Portada en español de Tolari con su buscador y herramientas por tarea"></a>
<h3>Tolari</h3>
<p><strong>OMNARA S.A.S.</strong> · Producto publicado</p>
<p>Para enviar varias fotos en un solo PDF, Tolari guía la conversión, la unión y la compresión en el navegador. Diseñé el catálogo alrededor de tareas como esta y publiqué el sitio en español e inglés.</p>
<p><sub>JavaScript · Web APIs · Cloudflare Workers</sub></p>
<p><a href="https://tolari.dev/es/"><img src="docs/assets/actions/tolari.webp" height="32" alt="Probar Tolari"></a> <a href="portfolio/evidencia.md#tolari"><img src="docs/assets/actions/caso.webp" height="32" alt="Leer el caso técnico"></a></p>
</td>
</tr>
</table>

### Software y producto

Cuando diseño una aplicación, empiezo por entender qué necesita hacer quien la va a usar. A partir de ahí decido qué información debe mostrar la interfaz y qué reglas tiene que aplicar el servidor. Con esa base puedo construir una aplicación desde cero o mejorar una función dentro de un sistema que ya está en uso.

| Si quieres revisar | Empieza por |
| :--- | :--- |
| Qué ocurre con la ubicación cuando se interrumpe la conexión | [SchoolTrack y su vía de recuperación](portfolio/evidencia.md#schooltrack) |
| Cómo pasé del esquema MySQL a una interfaz de edición | [Data Forge y sus formularios por tabla](portfolio/evidencia.md#data-forge) |
| Cómo organicé muchas herramientas alrededor de una tarea | [El catálogo bilingüe de Tolari](portfolio/evidencia.md#tolari) |

### IA aplicada

Antes de integrar un modelo, defino qué tarea va a resolver y cómo sabré si su respuesta sirve. Con eso puedo valorar opciones locales o remotas según la capacidad que necesita la tarea, el costo y la forma de conectarlas con la aplicación. Cuando preparo un experimento, fijo las condiciones de comparación para entender de dónde vienen las diferencias que observo.

- **[Integración de modelos en Chat Lab](portfolio/evidencia.md#chat-lab)**. Adaptadores, catálogos y ejecución local con Ollama.
- **[Clasificación de imágenes](portfolio/evidencia.md#reconocimiento-de-dígitos)**. Comparación de tres modelos y análisis de los errores.
- **[Aprendizaje por refuerzo](portfolio/evidencia.md#robot-de-almacén)**. Rutas en dos cuadrículas, comprobadas con búsqueda en anchura.

### Algoritmos y datos

Cuando comparo algoritmos, mantengo las mismas condiciones de partida y reviso en qué casos cambia el resultado. En problemas de rutas, compruebo los recorridos con una búsqueda independiente. En clasificación y agrupamiento, documento cómo preparé los datos y por qué elegí la medida que uso para comparar.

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

<!-- BEGIN ENFOQUE TECNICO -->
| Competencia | Cómo lo abordo | Evidencia |
| :--- | :--- | :--- |
| Desarrollo y mantenimiento | Cuando modifico una aplicación en uso, localizo dónde ocurre el problema y reviso qué otras funciones dependen de esa parte del código. | [Recuperación del seguimiento en SchoolTrack](https://github.com/JuanCarlosBarronLopez/SchoolTrack/commit/d08133ae6fe48ed1a090afc5b701963b382d2169) |
| Integración de IA | Defino qué necesita pedir la aplicación y dejo en cada adaptador las diferencias entre proveedores. Así puedo incorporar un modelo sin cambiar toda la interfaz. | [Adaptadores de Chat Lab](portfolio/evidencia.md#chat-lab) |
| Arquitectura | Separo responsabilidades cuando eso facilita mantener o ampliar una parte del sistema. Por ejemplo, una consulta de lectura y una edición pueden seguir reglas distintas aunque usen la misma base de datos. | [Consola y edición en Data Forge](portfolio/evidencia.md#data-forge) |
| Seguridad | Defino qué puede consultar o cambiar cada cuenta y compruebo esa regla en el servidor. De las pruebas me interesa tanto el acceso permitido como el que debe rechazarse. | [Permisos de seguimiento en SchoolTrack](portfolio/evidencia.md#schooltrack) |
| Datos y grafos | Elijo cómo representar los datos según la pregunta que necesito responder. Cuando el problema depende de relaciones o rutas, uso grafos para representar las conexiones y comparar recorridos. | [Búsqueda y rutas en el simulador](portfolio/evidencia.md#hill-climbing) |
| Calidad y entrega | Compruebo primero el comportamiento que motivó el cambio y después las funciones relacionadas. Dejo los pasos y la versión para que otra persona pueda repetir la prueba. | [Pruebas y análisis de Data Forge](https://github.com/JuanCarlosBarronLopez/DataForge/actions/runs/48181405991) |
<!-- END ENFOQUE TECNICO -->

**[Abrir el mapa interactivo de competencias](https://juancarlosbarronlopez.github.io/JuanCarlosBarronLopez/#enfoque)**

## Calidad y seguridad

Cuando una aplicación muestra datos a distintas personas, defino en el servidor qué puede consultar cada cuenta. Después pruebo el acceso y qué ocurre si se interrumpe el servicio. En SchoolTrack, eso significó comprobar por separado quién podía suscribirse al seguimiento en vivo y si la última posición guardada se podía recuperar por HTTP.

| Cambio | Comprobación |
| :--- | :--- |
| [Permisos y recuperación del seguimiento](https://github.com/JuanCarlosBarronLopez/SchoolTrack/commit/d08133ae6fe48ed1a090afc5b701963b382d2169) | [Pruebas del canal en vivo y de la consulta HTTP](https://github.com/JuanCarlosBarronLopez/SchoolTrack/blob/a24903455c37868b37a4284fd125e0e77bf621f9/backend/tests/websockets.test.js) |

## Stack

Tecnologías, herramientas y métodos por área. El catálogo enlazado amplía el contexto de cada experiencia.

<!-- BEGIN STACK COMPLETO -->
<table>
<tr><th>Área</th><th>Íconos y tecnologías</th></tr>
<tr><th align="left">Desarrollo y mantenimiento</th><td><img src="https://skillicons.dev/icons?i=python,ts,js,cs,cpp,dart,php&amp;theme=dark&amp;perline=7" width="252" height="36" alt="Python, TypeScript, JavaScript, C#, C++, Dart, PHP" loading="lazy"> <img src="https://skillicons.dev/icons?i=html,css,react,nextjs,vue,pinia,nodejs,express,vite,tailwind,fastapi,django&amp;theme=dark&amp;perline=7" width="252" height="72" alt="HTML, CSS, React, Next.js, Vue, Pinia, Node.js, Express, Vite, Tailwind CSS, FastAPI, Django" loading="lazy"><br>Python, TypeScript, C#, C++, React, Vue, FastAPI, Django, JavaScript, Next.js, Pinia, Vite, Node.js, Express, PHP, HTML, CSS, Tailwind CSS, Vue Router, Git, Vitest, Playwright, Dart<br><sub>C# y C++ en práctica de programación, Dart en práctica multiplataforma. FastAPI y Django en prototipos internos.</sub></td></tr>
<tr><th align="left">Ingeniería de IA aplicada</th><td><img src="https://img.shields.io/badge/OpenAI-28475d?style=flat-square&amp;logo=openai&amp;logoColor=white" height="23" alt="OpenAI" loading="lazy"> <img src="https://img.shields.io/badge/Gemini-28475d?style=flat-square&amp;logo=googlegemini&amp;logoColor=white" height="23" alt="Gemini" loading="lazy"> <img src="https://img.shields.io/badge/Anthropic-28475d?style=flat-square&amp;logo=anthropic&amp;logoColor=white" height="23" alt="Anthropic" loading="lazy"> <img src="https://img.shields.io/badge/OpenRouter-28475d?style=flat-square&amp;logo=openrouter&amp;logoColor=white" height="23" alt="OpenRouter" loading="lazy"> <img src="https://img.shields.io/badge/Ollama-28475d?style=flat-square&amp;logo=ollama&amp;logoColor=white" height="23" alt="Ollama" loading="lazy"> <img src="https://img.shields.io/badge/MCP-28475d?style=flat-square" height="23" alt="MCP" loading="lazy"> <img src="https://img.shields.io/badge/n8n-28475d?style=flat-square&amp;logo=n8n&amp;logoColor=white" height="23" alt="n8n" loading="lazy"> <img src="https://img.shields.io/badge/Codex-28475d?style=flat-square" height="23" alt="Codex" loading="lazy"> <img src="https://img.shields.io/badge/OpenCode-28475d?style=flat-square&amp;logo=opencode&amp;logoColor=white" height="23" alt="OpenCode" loading="lazy"> <img src="https://img.shields.io/badge/GitHub%20Copilot-28475d?style=flat-square&amp;logo=githubcopilot&amp;logoColor=white" height="23" alt="GitHub Copilot" loading="lazy"> <img src="https://img.shields.io/badge/Cursor-28475d?style=flat-square&amp;logo=cursor&amp;logoColor=white" height="23" alt="Cursor" loading="lazy"> <img src="https://img.shields.io/badge/Antigravity-28475d?style=flat-square" height="23" alt="Antigravity" loading="lazy"><br>Ollama, MCP, Codex, OpenCode, n8n, Anthropic, TypeScript, OpenRouter, Google Gemini, REST, OpenAI, HTTP, Next.js, Skills, Python, LLM APIs, GitHub Copilot, Cursor, Antigravity, Git, Vitest<br><sub>Proveedores y Ollama en Chat Lab. Asistentes, MCP y n8n en desarrollo y automatización.</sub></td></tr>
<tr><th align="left">Arquitectura e integración</th><td><img src="https://skillicons.dev/icons?i=postman&amp;theme=dark&amp;perline=1" width="36" height="36" alt="Postman" loading="lazy"> <img src="https://img.shields.io/badge/REST-28475d?style=flat-square" height="23" alt="REST" loading="lazy"> <img src="https://img.shields.io/badge/Socket.IO-28475d?style=flat-square&amp;logo=socketdotio&amp;logoColor=white" height="23" alt="Socket.IO" loading="lazy"> <img src="https://img.shields.io/badge/WebSockets-28475d?style=flat-square" height="23" alt="WebSockets" loading="lazy"> <img src="https://img.shields.io/badge/SSE-28475d?style=flat-square" height="23" alt="SSE" loading="lazy"> <img src="https://img.shields.io/badge/Leaflet-28475d?style=flat-square&amp;logo=leaflet&amp;logoColor=white" height="23" alt="Leaflet" loading="lazy"> <img src="https://img.shields.io/badge/OpenStreetMap-28475d?style=flat-square&amp;logo=openstreetmap&amp;logoColor=white" height="23" alt="OpenStreetMap" loading="lazy"> <img src="https://img.shields.io/badge/OSRM-28475d?style=flat-square" height="23" alt="OSRM" loading="lazy"> <img src="https://img.shields.io/badge/GeoJSON-28475d?style=flat-square" height="23" alt="GeoJSON" loading="lazy"><br>REST, Socket.IO, SSE, OSRM, Postman, Mermaid, UML, TypeScript, Node.js, PHP, PDO, Express, WebSockets, GeoJSON, OpenStreetMap, Leaflet, HTTP, JSON, Joi, Supertest, Git, Markdown, Historias de usuario, Webhooks, n8n</td></tr>
<tr><th align="left">Seguridad, calidad y verificación</th><td><img src="https://skillicons.dev/icons?i=git,jest,vitest&amp;theme=dark&amp;perline=3" width="108" height="36" alt="Git, Jest, Vitest" loading="lazy"> <img src="https://img.shields.io/badge/Playwright-28475d?style=flat-square&amp;logo=playwright&amp;logoColor=white" height="23" alt="Playwright" loading="lazy"> <img src="https://img.shields.io/badge/PHPUnit-28475d?style=flat-square" height="23" alt="PHPUnit" loading="lazy"> <img src="https://img.shields.io/badge/PHPStan-28475d?style=flat-square" height="23" alt="PHPStan" loading="lazy"> <img src="https://img.shields.io/badge/Supertest-28475d?style=flat-square" height="23" alt="Supertest" loading="lazy"> <img src="https://img.shields.io/badge/Testing%20Library-28475d?style=flat-square&amp;logo=testinglibrary&amp;logoColor=white" height="23" alt="Testing Library" loading="lazy"> <img src="https://img.shields.io/badge/pytest-28475d?style=flat-square&amp;logo=pytest&amp;logoColor=white" height="23" alt="pytest" loading="lazy"> <img src="https://img.shields.io/badge/JWT-28475d?style=flat-square&amp;logo=jsonwebtokens&amp;logoColor=white" height="23" alt="JWT" loading="lazy"><br>CSRF, JWT, PHPUnit, Vitest, Playwright, Express, Socket.IO, MongoDB, PHP, Mongoose, PDO, MySQL, Argon2id, bcrypt, Redis, HTTP, Jest, pytest, PHPStan, Supertest, Testing Library, MCP, Git</td></tr>
<tr><th align="left">Datos, métricas y grafos</th><td><img src="https://skillicons.dev/icons?i=mysql,mongodb,postgres,sqlite,redis&amp;theme=dark&amp;perline=5" width="180" height="36" alt="MySQL, MongoDB, PostgreSQL, SQLite, Redis" loading="lazy"> <img src="https://img.shields.io/badge/Neo4j-28475d?style=flat-square&amp;logo=neo4j&amp;logoColor=white" height="23" alt="Neo4j" loading="lazy"> <img src="https://img.shields.io/badge/Cypher-28475d?style=flat-square" height="23" alt="Cypher" loading="lazy"> <img src="https://img.shields.io/badge/Cytoscape.js-28475d?style=flat-square&amp;logo=cytoscape&amp;logoColor=white" height="23" alt="Cytoscape.js" loading="lazy"> <img src="https://img.shields.io/badge/SQLAlchemy-28475d?style=flat-square&amp;logo=sqlalchemy&amp;logoColor=white" height="23" alt="SQLAlchemy" loading="lazy"> <img src="https://img.shields.io/badge/Alembic-28475d?style=flat-square" height="23" alt="Alembic" loading="lazy"> <img src="https://img.shields.io/badge/Mongoose-28475d?style=flat-square&amp;logo=mongoose&amp;logoColor=white" height="23" alt="Mongoose" loading="lazy"> <img src="https://img.shields.io/badge/Power%20BI-28475d?style=flat-square&amp;logo=powerbi&amp;logoColor=white" height="23" alt="Power BI" loading="lazy"><br>MySQL, MongoDB, Neo4j, Cypher, Power BI, PDO, SQL, Mongoose, Cytoscape.js, Django, FastAPI, PostgreSQL, SQLite, SQLAlchemy, Alembic, pandas, NumPy, scikit-learn, Matplotlib, Colab<br><sub>MySQL y MongoDB en repositorios públicos. PostgreSQL y las herramientas de grafos forman parte de proyectos internos.</sub></td></tr>
<tr><th align="left">Algoritmos y aprendizaje automático</th><td><img src="https://skillicons.dev/icons?i=python,sklearn&amp;theme=dark&amp;perline=2" width="72" height="36" alt="Python, scikit-learn" loading="lazy"> <img src="https://img.shields.io/badge/NumPy-28475d?style=flat-square&amp;logo=numpy&amp;logoColor=white" height="23" alt="NumPy" loading="lazy"> <img src="https://img.shields.io/badge/pandas-28475d?style=flat-square&amp;logo=pandas&amp;logoColor=white" height="23" alt="pandas" loading="lazy"> <img src="https://img.shields.io/badge/Matplotlib-28475d?style=flat-square" height="23" alt="Matplotlib" loading="lazy"> <img src="https://img.shields.io/badge/Colab-28475d?style=flat-square&amp;logo=googlecolab&amp;logoColor=white" height="23" alt="Colab" loading="lazy"> <img src="https://img.shields.io/badge/A%2A-28475d?style=flat-square" height="23" alt="A*" loading="lazy"> <img src="https://img.shields.io/badge/K--Means-28475d?style=flat-square" height="23" alt="K-Means" loading="lazy"> <img src="https://img.shields.io/badge/Q--learning-28475d?style=flat-square" height="23" alt="Q-learning" loading="lazy"><br>A*, BFS, scikit-learn, Q-learning, Python, Hill Climbing, Manhattan, heapq, Diccionarios, SVM, MLP, pandas, K-Means, NumPy</td></tr>
<tr><th align="left">Infraestructura, cloud y entrega</th><td><img src="https://skillicons.dev/icons?i=docker,linux,githubactions,cloudflare,aws,azure,gcp,kubernetes,firebase,supabase&amp;theme=dark&amp;perline=7" width="252" height="72" alt="Docker, Linux, GitHub Actions, Cloudflare, AWS, Azure, Google Cloud, Kubernetes, Firebase, Supabase" loading="lazy"> <img src="https://img.shields.io/badge/Oracle%20Cloud-28475d?style=flat-square&amp;logo=oracle&amp;logoColor=white" height="23" alt="Oracle Cloud" loading="lazy"> <img src="https://img.shields.io/badge/Cloudflare%20Pages-28475d?style=flat-square&amp;logo=cloudflarepages&amp;logoColor=white" height="23" alt="Cloudflare Pages" loading="lazy"> <img src="https://img.shields.io/badge/R2-28475d?style=flat-square&amp;logo=cloudflare&amp;logoColor=white" height="23" alt="R2" loading="lazy"> <img src="https://img.shields.io/badge/Workers-28475d?style=flat-square&amp;logo=cloudflareworkers&amp;logoColor=white" height="23" alt="Workers" loading="lazy"> <img src="https://img.shields.io/badge/Docker%20Compose-28475d?style=flat-square&amp;logo=docker&amp;logoColor=white" height="23" alt="Docker Compose" loading="lazy"><br>Docker Compose, GitHub Actions, Linux, Cloudflare Workers, Docker, Git, HTTPS, Cloudflare Pages, Cloudflare DNS, Cloudflare R2, TLS, Oracle Cloud Infrastructure, AWS, Microsoft Azure, Google Cloud, SSH, DNS, Kubernetes, Firebase, Supabase<br><sub>Cloudflare Workers en Tolari y GitHub Actions en los repositorios. Kubernetes como fundamento.</sub></td></tr>
<tr><th align="left">Automatización, producto y colaboración</th><td><img src="https://img.shields.io/badge/n8n-28475d?style=flat-square&amp;logo=n8n&amp;logoColor=white" height="23" alt="n8n" loading="lazy"> <img src="https://img.shields.io/badge/FFmpeg-28475d?style=flat-square&amp;logo=ffmpeg&amp;logoColor=white" height="23" alt="FFmpeg" loading="lazy"> <img src="https://img.shields.io/badge/Remotion-28475d?style=flat-square&amp;logo=remotion&amp;logoColor=white" height="23" alt="Remotion" loading="lazy"> <img src="https://img.shields.io/badge/Scrum-28475d?style=flat-square" height="23" alt="Scrum" loading="lazy"> <img src="https://img.shields.io/badge/Kanban-28475d?style=flat-square" height="23" alt="Kanban" loading="lazy"> <img src="https://img.shields.io/badge/Enterprise%20Design%20Thinking-28475d?style=flat-square&amp;logo=ibm&amp;logoColor=white" height="23" alt="Enterprise Design Thinking" loading="lazy"><br>n8n, Web APIs, Scrum, Enterprise Design Thinking, Python, APIs, HTML, JavaScript, SEO técnico, FFmpeg, Remotion, TTS, Git, Kanban, Markdown</td></tr>
</table>
<!-- END STACK COMPLETO -->

| Para consultar | Para buscar |
| :--- | :--- |
| [Stack con ejemplos y referencias](portfolio/STACK_PROFESIONAL_ES.md) | [Explorador por tecnología y evidencia](https://juancarlosbarronlopez.github.io/JuanCarlosBarronLopez/#explorador) |

## Experiencia

### OMNARA S.A.S. · Fundador y desarrollador

En OMNARA S.A.S. me encargo de definir qué necesita resolver un producto y de llevarlo hasta una versión que las personas puedan usar. En Tolari, ese trabajo incluyó organizar el catálogo por tareas, diseñar los pasos que conectan sus herramientas y publicar el sitio en español e inglés.

[Ver mi aportación en Tolari](portfolio/evidencia.md#tolari)

### Estadía universitaria · Cuatro meses en OMNARA

Durante mi estadía universitaria de cuatro meses en OMNARA me enfoqué en automatizar procesos internos. Con Python y n8n preparé un prototipo que elegía entre un modelo general de menor costo y uno especializado, según lo que tenía que resolver cada tarea. Definí las reglas de selección y comprobé cómo se ejecutaban las etapas.

### Desarrollo independiente

En mis proyectos independientes integro modelos en aplicaciones y preparo experimentos para comparar algoritmos. En los cuadernos documento los datos, los parámetros y los pasos de ejecución para que otra persona pueda repetir las pruebas.

## Cómo trabajo

Para una función nueva, empiezo por definir qué debe poder hacer quien la usa. Si estoy corrigiendo un fallo, primero lo reproduzco y sigo la petición hasta encontrar el origen. Cuando entro a un repositorio existente, reviso sus convenciones y sus pruebas antes de cambiar el código.

Uso Codex y OpenCode para explorar alternativas o preparar pruebas. Antes de incorporar una propuesta, reviso el cambio en Git y compruebo los flujos que puede afectar. Dejo por escrito qué cambió y cómo puede verificarlo otra persona.

## Certificaciones y formación

Estudio **Ingeniería en Tecnologías de la Información e Innovación Digital** en la Universidad Tecnológica de San Juan del Río, en el área de Desarrollo de Software Multiplataforma. [Oferta educativa de la UTSJR](https://www.utsjr.edu.mx/ofertaEducativa.php)

**Idiomas** · Español nativo e inglés B1.

<details open>
<summary><strong>Credenciales y cursos principales</strong></summary>

Selecciona una tarjeta para abrir su constancia.

<!-- BEGIN CREDENCIALES -->
**Certificación e insignia**

<p align="center">
<a href="docs/certificados/scrum.pdf"><img src="docs/assets/credenciales/scrum.webp" width="360" alt="Scrum Fundamentals Certified (SFC) · Certificación · SCRUMstudy · 3 nov 2026"></a>
<a href="docs/certificados/ibm.pdf"><img src="docs/assets/credenciales/ibm.webp" width="360" alt="Enterprise Design Thinking Practitioner · Insignia · IBM SkillsBuild · 16 feb 2026"></a>
</p>

**Cursos principales**

<p align="center">
<a href="docs/certificados/python1.pdf"><img src="docs/assets/credenciales/python1.webp" width="360" alt="Fundamentos de Python 1 · Curso · Cisco Networking Academy · 26 may 2025"></a>
<a href="docs/certificados/python2.pdf"><img src="docs/assets/credenciales/python2.webp" width="360" alt="Python Essentials 2 · Curso · Cisco Networking Academy · 3 jul 2025"></a>
</p>

<p align="center">
<a href="docs/certificados/linux.pdf"><img src="docs/assets/credenciales/linux.webp" width="360" alt="Fundamentos de Linux · Curso · Cisco Networking Academy · 14 abr 2025"></a>
<a href="https://verify.skilljar.com/c/mz4d55vp7iap"><img src="docs/assets/credenciales/postman.webp" width="360" alt="API Beginner Learning Path · Curso · Postman Academy · 16 feb 2026"></a>
</p>

<p align="center">
<a href="docs/certificados/aws.pdf"><img src="docs/assets/credenciales/aws.webp" width="360" alt="AWS Cloud Practitioner Essentials (Español LATAM) · Curso · AWS Training and Certification · 30 nov 2026"></a>
<a href="https://coursera.org/verify/OXGZVHDUO1OF"><img src="docs/assets/credenciales/design.webp" width="360" alt="Innovation Through Design: Think, Make, Break, Repeat · Curso · The University of Sydney / Coursera · 2 jun 2025"></a>
</p>
<!-- END CREDENCIALES -->

</details>

<details>
<summary><strong>Formación complementaria en IA y productividad</strong></summary>

<!-- BEGIN FORMACIÓN COMPLEMENTARIA -->
<p align="center">
<a href="docs/certificados/python-short.pdf"><img src="docs/assets/credenciales/python-short.webp" width="360" alt="Python · Curso · Santander Open Academy · 22 jun 2025"></a>
<a href="docs/certificados/chatgpt.pdf"><img src="docs/assets/credenciales/chatgpt.webp" width="360" alt="Fundamentos de ChatGPT · Curso · Santander Open Academy · 22 jun 2025"></a>
</p>

<p align="center">
<a href="docs/certificados/prompt.pdf"><img src="docs/assets/credenciales/prompt.webp" width="360" alt="Prompting responsable: maximiza la IA en tu negocio · Curso · Santander Open Academy · 22 jun 2025"></a>
<a href="docs/certificados/copilot.pdf"><img src="docs/assets/credenciales/copilot.webp" width="360" alt="Copilot: domina la IA en Microsoft 365 · Curso · Santander Open Academy · 22 jun 2025"></a>
</p>

<p align="center">
<a href="docs/certificados/productivity.pdf"><img src="docs/assets/credenciales/productivity.webp" width="360" alt="Google: Inteligencia Artificial y productividad · Curso · Santander Open Academy · 22 jun 2025"></a>
</p>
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
