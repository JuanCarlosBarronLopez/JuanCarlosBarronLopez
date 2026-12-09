# Juan Carlos Barrón López

**Desarrollo de software · IA aplicada · Diseño de sistemas**

Construyo aplicaciones web y herramientas de datos. Al diseñarlas, me importa que las personas puedan completar su tarea y que el sistema controle quién accede a los datos y se recupere cuando falla una conexión. Estudio ingeniería en la UTSJR y soy fundador de **OMNARA S.A.S.**

[Proyectos](#proyectos) · [Cómo trabajo](#cómo-trabajo) · [Tecnologías](#tecnologías) · [OMNARA](#omnara) · [Formación](#formación) · [Contacto](#contacto)

## Proyectos

### Aplicaciones web y producto

**Data Forge** es una consola web para administrar bases MySQL. Permite crear tablas, editar registros y exportar datos desde la misma interfaz. El proyecto incluye un editor SQL de solo lectura, una bitácora de cambios y pruebas sobre la API y la base de datos. [Repositorio de Data Forge](https://github.com/JuanCarlosBarronLopez/DataForge)

**SchoolTrack** ayuda a coordinar el transporte escolar. Calcula recorridos por calles reales con OpenStreetMap y OSRM, y permite que cada familia siga la unidad que le corresponde. El seguimiento usa WebSockets y conserva una vía por HTTP si se interrumpe el canal. [Repositorio de SchoolTrack](https://github.com/JuanCarlosBarronLopez/SchoolTrack)

**Tolari** reúne herramientas para trabajar con PDF, imágenes, texto y cálculos desde el navegador. Sus flujos guían tareas concretas, como convertir varias fotos en un PDF o preparar una imagen para la web. [Abrir Tolari en español](https://tolari.dev/es/)

### IA aplicada e integración de modelos

**Chat Lab** permite elegir modelos de distintos proveedores y comparar dos configuraciones con el mismo mensaje. Consulta los catálogos disponibles, admite modelos locales mediante Ollama y exporta las comparaciones. [Repositorio de Chat Lab](https://github.com/JuanCarlosBarronLopez/ChatBot)

### Algoritmos, aprendizaje automático y datos

**Hill Climbing** muestra por qué un algoritmo que elige la mejor opción inmediata puede quedar atrapado en un laberinto. El simulador en Python permite comparar variantes, inspeccionar cada decisión y reproducir el experimento. [Repositorio de Hill Climbing](https://github.com/JuanCarlosBarronLopez/Hill-climbing)

En Colab documento tres experimentos de aprendizaje automático. Cada cuaderno describe los datos, el método y cómo repetir la evaluación. [Reconocimiento de dígitos](https://github.com/JuanCarlosBarronLopez/reconocimiento-digitos) · [Robot de almacén con Q-learning](https://github.com/JuanCarlosBarronLopez/robot-almacen-q-learning) · [Segmentación con K-Means](https://github.com/JuanCarlosBarronLopez/segmentacion-clientes-kmeans)

**[Ver los casos técnicos, las pruebas y la demostración animada](portfolio/evidencia.md)**

<a href="portfolio/evidencia.md#schooltrack--transporte-escolar-y-ubicación-en-tiempo-real"><img src="portfolio/media/schooltrack.webp" width="620" height="592" alt="Planificador de SchoolTrack con una ruta real en San Juan del Río, una parada, distancia e indicaciones de giro"></a>

## Cómo trabajo

1. **Defino qué debe resolver el producto.** Aclaro quién lo usa, qué datos necesita y qué condiciones deben cumplirse para dar una tarea por terminada.
2. **Diseño y compruebo el cambio.** Uso asistentes de IA para explorar opciones, revisar código y preparar pruebas. Verifico el resultado con código, datos de prueba y el comportamiento de la aplicación.
3. **Dejo una forma de reproducirlo.** Documento el arranque y las decisiones que afectan el mantenimiento. En SchoolTrack, por ejemplo, las pruebas verifican quién puede recibir la posición de una unidad. [Ver la ejecución en GitHub Actions](https://github.com/JuanCarlosBarronLopez/SchoolTrack/actions/runs/48191439209)

## Tecnologías

- **Aplicaciones y APIs** · TypeScript, React y Next.js en Chat Lab. Vue, Vite, Node.js y Express en SchoolTrack. PHP y PDO en Data Forge.
- **Datos y sistemas en tiempo real** · MySQL para esquemas y transacciones. MongoDB y Socket.IO para el seguimiento. Server-Sent Events para actualizar el panel de Data Forge.
- **IA y experimentación** · Python, NumPy, pandas, scikit-learn y Jupyter/Colab. Integración de modelos locales y remotos en aplicaciones.
- **Pruebas y entrega** · Git, GitHub Actions y Docker Compose. PHPUnit y PHPStan en Data Forge, Jest en SchoolTrack y Vitest en Chat Lab.

También exploro APIs con FastAPI y bases de datos de grafos con Neo4j en prototipos locales.

## OMNARA

Fundé **OMNARA S.A.S.** para desarrollar productos digitales y explorar la automatización y la IA aplicada. En mis proyectos participo en la definición del problema, el diseño técnico, la implementación y la revisión antes de entregar. Tolari permite ver esa labor en un producto disponible en la web.

## Formación

**Ingeniería en Tecnologías de la Información e Innovación Digital**, en curso en la Universidad Tecnológica de San Juan del Río. Área de Desarrollo de Software Multiplataforma. [Oferta educativa de la UTSJR](https://www.utsjr.edu.mx/ofertaEducativa.php)

<details>
<summary>Ver formación complementaria</summary>

- **Cisco Networking Academy** · Fundamentos de Linux y Python Essentials 1 y 2.
- **Postman Academy** · API Beginner Learning Path.
- **IBM SkillsBuild** · Insignia Enterprise Design Thinking Practitioner.
- **SCRUMstudy** · Scrum Fundamentals Certified (SFC).
- **AWS Training and Certification** · Curso AWS Cloud Practitioner Essentials.
- **The University of Sydney, Coursera** · Innovation Through Design: Think, Make, Break, Repeat.

</details>

## Contacto

Me interesan oportunidades de desarrollo de software, backend e integración de IA. [Conectar en LinkedIn](https://www.linkedin.com/in/juancarlos-barron/)
