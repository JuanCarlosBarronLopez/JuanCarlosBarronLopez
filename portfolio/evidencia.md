# Casos técnicos de Juan Carlos Barrón López

[Volver al perfil](../README.md) · [Aplicaciones](#aplicaciones) · [IA aplicada](#ia-aplicada) · [Algoritmos y datos](#algoritmos-y-datos)

## Aplicaciones

### Data Forge · Administrar bases MySQL desde la web

El catálogo lee los metadatos de MySQL para construir formularios de edición a partir de las columnas de cada tabla. Las exportaciones se generan en CSV o SQL. El editor SQL tiene una política de solo lectura y el panel recibe eventos del servidor mediante **Server-Sent Events (SSE)**, un canal que actualiza la interfaz sin recargar la página.

**Implementación** · PHP, PDO, MySQL y Docker Compose. Límite de solicitudes con almacenamiento local o Redis opcional. PHPUnit verifica autenticación, catálogo, migraciones y eventos. [Código y guía de arranque](https://github.com/JuanCarlosBarronLopez/DataForge) · [Pruebas en GitHub Actions](https://github.com/JuanCarlosBarronLopez/DataForge/actions/runs/48181634603)

<img src="media/data-forge.webp" width="720" height="506" alt="Consola SQL de Data Forge, con catálogo lateral, editor y resultados de una consulta de lectura">

### SchoolTrack · Transporte escolar y ubicación en tiempo real

Coordinación define paradas y calcula el trazado por calles con OSRM. Un conductor puede compartir el GPS de la unidad que tiene asignada. El servidor guarda la posición y comprueba la autorización de cada cuenta antes de enviar el evento. La interfaz recupera el último estado por HTTP cuando se interrumpe la conexión en vivo.

**Implementación** · Vue, Pinia, Vite, Node.js, Express, MongoDB y Socket.IO. GeoJSON para intercambiar geometrías, Leaflet para dibujarlas y OpenStreetMap como fuente cartográfica. Las pruebas cubren el aislamiento de ubicaciones entre cuentas y los pases QR temporales. [Arquitectura](https://github.com/JuanCarlosBarronLopez/SchoolTrack/blob/main/docs/ARCHITECTURE.md) · [Seguridad](https://github.com/JuanCarlosBarronLopez/SchoolTrack/blob/main/SECURITY.md) · [Pruebas en GitHub Actions](https://github.com/JuanCarlosBarronLopez/SchoolTrack/actions/runs/48191439209)

### Tolari · Herramientas web para tareas cotidianas

Un directorio de herramientas que incluye unión de PDF, ajuste de imágenes, formato de JSON y conversión de zonas horarias. El sitio reúne herramientas en flujos guiados y describe dónde se procesan los archivos en cada caso. Para verlo en uso, abre el formateador y prueba un JSON propio. [Directorio en español](https://tolari.dev/es/) · [Formateador de JSON](https://tolari.dev/devutility/es/tools/json-format.html)

## IA aplicada

### Chat Lab · Comparar dos configuraciones de modelos

La aplicación consulta el catálogo del proveedor seleccionado. Permite buscar un modelo por nombre o identificador y registrar manualmente un modelo que la cuenta admite. La comparación A/B envía el mismo mensaje a ambas configuraciones y permite exportar lo observado. El modo de demostración usa respuestas de ejemplo.

**Implementación** · Next.js, React y TypeScript. Adaptadores de servidor para proveedores como OpenAI, Gemini, Anthropic y OpenRouter, además de Ollama para modelos locales. Hay pruebas de catálogo, generación, validación y componentes. [Guía de proveedores y modos](https://github.com/JuanCarlosBarronLopez/ChatBot#proveedores-y-conexiones) · [Código de integración](https://github.com/JuanCarlosBarronLopez/ChatBot/tree/main/lib/ai) · [Suite de pruebas](https://github.com/JuanCarlosBarronLopez/ChatBot/tree/main/tests)

<img src="media/chat-lab.webp" width="570" height="638" alt="Comparación A/B de Chat Lab con dos configuraciones y sus respuestas en la misma pantalla">

## Algoritmos y datos

### Hill Climbing · Reproducir un fallo de la búsqueda local

El algoritmo intenta acercarse a la meta eligiendo el mejor vecino. En el mapa B, con distancia Manhattan y cuatro direcciones, llega desde **24 de 50** puntos iniciales con ascenso más pronunciado. La variante que penaliza volver a visitar una celda llega desde **50 de 50** en ese benchmark. Una implementación independiente de A* confirma una ruta mínima de **16 movimientos** desde la salida indicada. [Resultados y condiciones del benchmark](https://github.com/JuanCarlosBarronLopez/Hill-climbing/blob/main/results/tabla_metricas.md) · [Código de verificación independiente](https://github.com/JuanCarlosBarronLopez/Hill-climbing/blob/main/tools/verificacion_independiente.py)

<details>
<summary>Ver la demostración animada (4 segundos)</summary>

<img src="media/hill-climbing.gif" width="768" height="546" alt="El simulador Hill Climbing dibuja el historial de movimientos de la variante con penalización hasta alcanzar la meta">

[Grabación completa del simulador](https://github.com/JuanCarlosBarronLopez/Hill-climbing/blob/main/docs/imagenes/demostracion-web.mp4)

</details>

### Experimentos en Colab

- **Clasificación de imágenes.** Comparación de KNN, SVM y una red neuronal MLP sobre dígitos manuscritos de 8 × 8 píxeles. El cuaderno contrasta el entrenamiento original con el aumento de datos e incluye un análisis de los errores. [Cuaderno de reconocimiento de dígitos](https://github.com/JuanCarlosBarronLopez/reconocimiento-digitos)
- **Aprendizaje por refuerzo.** Un agente Q-learning aprende a mover un paquete por una cuadrícula. La búsqueda en anchura comprueba que las rutas finales de 8 y 14 pasos son mínimas en los dos mapas del ejercicio. [Cuaderno del robot de almacén](https://github.com/JuanCarlosBarronLopez/robot-almacen-q-learning)
- **Agrupamiento.** K-Means sobre ingreso y gasto en una muestra de 200 clientes. La comparación entre 2 y 10 grupos da la mayor silueta media con cinco grupos dentro de esa muestra. [Cuaderno de segmentación de clientes](https://github.com/JuanCarlosBarronLopez/segmentacion-clientes-kmeans)
