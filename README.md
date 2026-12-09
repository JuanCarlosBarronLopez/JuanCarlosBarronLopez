# Juan Carlos Barrón López

**Desarrollador de software · Fundador de OMNARA S.A.S.**

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/assets/especialidades.webp">
  <img src="docs/assets/especialidades.gif" width="960" height="180" alt="Aplicaciones web, inteligencia artificial aplicada, algoritmos y datos, calidad y seguridad">
</picture>

Me gusta trabajar en software que se pueda poner sobre la mesa y probar. En este perfil puedes recorrer una ruta de transporte, comparar modelos de IA, administrar una base de datos o ver en qué punto falla un algoritmo. Estudio ingeniería en la UTSJR y desarrollo productos en **OMNARA S.A.S.**

**[Abrir el portafolio interactivo ↗](https://juancarlosbarronlopez.github.io/JuanCarlosBarronLopez/)** · [Formación](#formación) · [Contacto](#contacto)

<p>
  <a href="#software-y-producto"><kbd>Software y producto</kbd></a>
  <a href="#ia-aplicada"><kbd>IA aplicada</kbd></a>
  <a href="#algoritmos-y-datos"><kbd>Algoritmos y datos</kbd></a>
  <a href="#calidad-y-seguridad"><kbd>Calidad y seguridad</kbd></a>
  <a href="#omnara"><kbd>OMNARA</kbd></a>
</p>

## Software y producto

He trabajado en aplicaciones donde la interfaz debe explicar decisiones que ocurren en el servidor. En Data Forge, las tablas determinan los formularios. En SchoolTrack, la asignación de una unidad determina qué ubicación puede ver cada familia. En Tolari, la tarea del usuario determina qué herramientas necesita y en qué orden.

<table>
<tr>
<td width="50%" valign="top">
<a href="https://github.com/JuanCarlosBarronLopez/DataForge"><img src="docs/assets/data-forge.webp" width="100%" alt="Consola SQL y catálogo de tablas de Data Forge"></a>
<h3>Data Forge</h3>
<p><strong>OMNARA S.A.S.</strong> · Gestión de bases de datos</p>
<p>Diseñé una consola web para crear tablas MySQL, editar registros y exportar datos. Los formularios se generan a partir del esquema de cada tabla.</p>
<p><strong>PHP · PDO · MySQL · Docker Compose</strong></p>
<p><a href="https://github.com/JuanCarlosBarronLopez/DataForge">Código y puesta en marcha</a> · <a href="https://github.com/JuanCarlosBarronLopez/DataForge/actions/runs/48181634603">Pruebas</a></p>
</td>
<td width="50%" valign="top">
<a href="https://github.com/JuanCarlosBarronLopez/SchoolTrack"><img src="docs/assets/schooltrack.webp" width="100%" alt="Planificador de SchoolTrack con ruta, paradas y giros calculados"></a>
<h3>SchoolTrack</h3>
<p><strong>OMNARA S.A.S.</strong> · Transporte en tiempo real</p>
<p>Coordinación planifica rutas por calles reales. Los conductores comparten la ubicación de su unidad y cada familia consulta el vehículo asignado.</p>
<p><strong>Vue · Express · MongoDB · Socket.IO · OSRM</strong></p>
<p><a href="https://github.com/JuanCarlosBarronLopez/SchoolTrack">Código y capturas</a> · <a href="https://github.com/JuanCarlosBarronLopez/SchoolTrack/blob/main/docs/ARCHITECTURE.md">Arquitectura</a></p>
</td>
</tr>
</table>

<details>
<summary><strong>Qué resolví en Data Forge y SchoolTrack</strong></summary>

- **Data Forge.** Separé la exploración de datos de las operaciones de edición. La consola SQL permite lecturas y el panel usa Server-Sent Events para mostrar actividad sin recargar la página. PHPUnit cubre autenticación, catálogo, migraciones y entrega de eventos. [Caso técnico de Data Forge](portfolio/evidencia.md#data-forge--administrar-bases-mysql-desde-la-web)
- **SchoolTrack.** El servidor persiste las posiciones y verifica permisos antes de entregar cada evento. Si se interrumpe Socket.IO, la interfaz consulta y recupera el estado mediante HTTP. OSRM calcula el recorrido y las indicaciones a partir de la red vial de OpenStreetMap. [Caso técnico de SchoolTrack](portfolio/evidencia.md#schooltrack--transporte-escolar-y-ubicación-en-tiempo-real)

</details>

### Tolari

<a href="https://tolari.dev/es/"><img src="docs/assets/tolari.webp" width="700" height="457" alt="Tolari en español con un buscador, accesos a herramientas y guías de tareas"></a>

**OMNARA S.A.S. · Producto disponible en la web.** Tolari reúne herramientas de PDF, imágenes, texto y cálculos. Organicé la entrada alrededor de tareas concretas, como preparar una imagen para la web o combinar varias fotos en un solo documento. Cada ficha explica cómo se procesan los datos de esa herramienta. [Abrir Tolari](https://tolari.dev/es/) · [Probar el formateador JSON](https://tolari.dev/devutility/es/tools/json-format.html)

## IA aplicada

He usado asistentes de IA para desarrollar software y también he integrado modelos dentro de aplicaciones. En el primer caso reviso los cambios y compruebo el resultado. En el segundo, diseño el flujo para elegir proveedores, comparar configuraciones y entender qué ocurre cuando un servicio falla.

<table>
<tr>
<td width="48%" valign="top"><a href="https://github.com/JuanCarlosBarronLopez/ChatBot"><img src="docs/assets/chat-lab.webp" width="100%" alt="Comparación A/B de dos respuestas en Chat Lab"></a></td>
<td width="52%" valign="top">
<h3>Chat Lab</h3>
<p><strong>Laboratorio de integración de modelos</strong></p>
<p>Elige un proveedor y consulta qué modelos ofrece. Puedes comparar dos configuraciones con el mismo mensaje, registrar un modelo manualmente y exportar las respuestas para revisarlas.</p>
<p><strong>Next.js · React · TypeScript · Vitest</strong></p>
<p><a href="https://github.com/JuanCarlosBarronLopez/ChatBot">Repositorio</a> · <a href="https://github.com/JuanCarlosBarronLopez/ChatBot/tree/main/lib/ai">Integración de proveedores</a> · <a href="https://github.com/JuanCarlosBarronLopez/ChatBot/tree/main/tests">Pruebas</a></p>
</td>
</tr>
</table>

<details>
<summary><strong>Cómo funciona la comparación</strong></summary>

- El servidor consulta los catálogos de proveedores como Gemini, OpenAI, Anthropic y OpenRouter. También puede conectarse con Ollama para usar modelos locales.
- La comparación mantiene el mensaje en común y permite cambiar modelo o configuración. El modo de demostración usa respuestas de ejemplo para recorrer la interfaz.
- Las pruebas cubren el descubrimiento de modelos, la validación de solicitudes, la generación y los componentes. [Ver los casos y la implementación](portfolio/evidencia.md#ia-aplicada)

</details>

## Algoritmos y datos

Me interesa ver dónde falla una solución y poder repetir las condiciones del fallo. En estos proyectos comparé variantes de un algoritmo, revisé errores de clasificación y medí cómo cambian los resultados con distintos datos o parámetros.

### Hill Climbing

<a href="https://github.com/JuanCarlosBarronLopez/Hill-climbing"><img src="docs/assets/hill-climbing.webp" width="700" height="498" alt="Simulador web con un laberinto, controles de ejecución y el razonamiento de cada movimiento"></a>

Construí un simulador para explicar por qué elegir el mejor siguiente paso puede dejarte atrapado en un laberinto. Puedes cambiar el mapa y la variante, avanzar paso a paso y abrir el historial de decisiones. El motor está escrito en Python. [Abrir el repositorio](https://github.com/JuanCarlosBarronLopez/Hill-climbing) · [Ver la demostración](portfolio/evidencia.md#hill-climbing--reproducir-un-fallo-de-la-búsqueda-local)

<details>
<summary><strong>Ver la gráfica del experimento</strong></summary>

<img src="docs/assets/benchmark.webp" width="720" height="308" alt="En el mapa B el método de mayor mejora llega desde 24 de 50 celdas y la penalización por revisitas llega desde 50 de 50">

La comparación usa distancia Manhattan, cuatro direcciones y los mismos 50 puntos de partida. Una implementación independiente de A* confirma una ruta mínima de 16 movimientos desde la salida marcada. [Datos y método del experimento](https://github.com/JuanCarlosBarronLopez/Hill-climbing/blob/main/results/tabla_metricas.md)

</details>

### Laboratorio de aprendizaje automático en Colab

<table>
<tr>
<td width="50%" valign="top">
<img src="docs/assets/digitos.webp" width="100%" alt="Gráfica de errores de KNN, SVM y MLP con dos estrategias de entrenamiento">
<h3>Reconocimiento de dígitos</h3>
<p>Comparé KNN, SVM y una red MLP sobre imágenes de 8 × 8 píxeles. Revisé qué errores cambian al aumentar el conjunto de entrenamiento.</p>
<p><a href="https://github.com/JuanCarlosBarronLopez/reconocimiento-digitos">Ver modelos y errores</a></p>
</td>
<td width="50%" valign="top">
<img src="docs/assets/robot.webp" width="100%" alt="Rutas de 8 y 14 movimientos en dos cuadrículas de almacén">
<h3>Robot de almacén</h3>
<p>Entrené un agente con Q-learning y comprobé las rutas de 8 y 14 movimientos con búsqueda en anchura en dos mapas de prueba.</p>
<p><a href="https://github.com/JuanCarlosBarronLopez/robot-almacen-q-learning">Ver entrenamiento y evaluación</a></p>
</td>
</tr>
</table>

<details>
<summary><strong>Segmentación de clientes con K-Means</strong></summary>

<img src="docs/assets/segmentacion.webp" width="640" height="355" alt="Dispersión de ingresos y gasto con los centroides de cinco grupos">

Estandaricé ingreso y gasto y comparé configuraciones de dos a diez grupos en una muestra de 200 clientes. Cinco obtuvo la mejor silueta media en esa muestra. El cuaderno documenta la comparación y describe los perfiles resultantes. [Ver el análisis de segmentación](https://github.com/JuanCarlosBarronLopez/segmentacion-clientes-kmeans)

</details>

## Calidad y seguridad

Para revisar un cambio vuelvo al escenario que debe funcionar. En SchoolTrack, la prueba importante es que dos cuentas con unidades distintas reciban ubicaciones distintas. En Data Forge, es que la consola respete la política de lectura. En el simulador, es que otra persona pueda ejecutar el mismo caso y comprobar el resultado.

| Trabajo | Ejemplo que puedes revisar |
| --- | --- |
| Permisos y recuperación | SchoolTrack verifica la audiencia del GPS y la recuperación de la sesión. [Verificación en GitHub Actions](https://github.com/JuanCarlosBarronLopez/SchoolTrack/actions/runs/48191439209) |
| Validación de datos | Data Forge valida consultas, registra cambios y prueba migraciones. [Pruebas de Data Forge](https://github.com/JuanCarlosBarronLopez/DataForge/tree/main/tests) |
| Integración y mantenimiento | Chat Lab prueba catálogos, entradas y respuestas ante distintos proveedores. [Pruebas de Chat Lab](https://github.com/JuanCarlosBarronLopez/ChatBot/tree/main/tests) |

<details>
<summary><strong>Mapa de tecnologías y dónde las uso</strong></summary>

- **Interfaces web** · Vue, Pinia y Vite en SchoolTrack. React, Next.js y TypeScript en Chat Lab.
- **Backend** · PHP y PDO en Data Forge. Node.js y Express en SchoolTrack. Práctica local con FastAPI.
- **Persistencia** · MySQL en Data Forge, MongoDB en SchoolTrack y Redis como opción para el límite de solicitudes. Exploración local de relaciones con Neo4j.
- **Datos e IA** · Python, NumPy, pandas y scikit-learn en los cuadernos. APIs de modelos y Ollama en Chat Lab.
- **Verificación y entrega** · Git, GitHub Actions, Docker Compose, Jest, Vitest, PHPUnit y PHPStan.

</details>

## OMNARA

**Fundador y desarrollador de OMNARA S.A.S.** Me ocupo de definir el problema, elegir la arquitectura, desarrollar y verificar lo que se entrega. Data Forge, SchoolTrack y Tolari llevan esta marca. Los laboratorios y cuadernos de este perfil muestran mi práctica en otras áreas.

[Ver la experiencia en OMNARA](https://juancarlosbarronlopez.github.io/JuanCarlosBarronLopez/#experiencia)

## Formación

**Ingeniería en Tecnologías de la Información e Innovación Digital**, en curso en la Universidad Tecnológica de San Juan del Río. Mi área es Desarrollo de Software Multiplataforma. [Oferta educativa de la UTSJR](https://www.utsjr.edu.mx/ofertaEducativa.php)

<details>
<summary><strong>Ver cursos, insignias y certificaciones</strong></summary>

- **Cisco Networking Academy** · Fundamentos de Linux y Python Essentials 1 y 2.
- **Postman Academy** · API Beginner Learning Path.
- **IBM SkillsBuild** · Insignia Enterprise Design Thinking Practitioner.
- **SCRUMstudy** · Scrum Fundamentals Certified (SFC).
- **AWS Training and Certification** · Curso AWS Cloud Practitioner Essentials.
- **The University of Sydney, Coursera** · Innovation Through Design: Think, Make, Break, Repeat.

</details>

## Contacto

Me interesan oportunidades de desarrollo de software, backend e integración de IA. [LinkedIn](https://www.linkedin.com/in/juancarlos-barron/) · [Portafolio interactivo](https://juancarlosbarronlopez.github.io/JuanCarlosBarronLopez/) · [Casos técnicos](portfolio/evidencia.md)
