# Mantener el portafolio

Los datos públicos en español e inglés están en `content/profile.json`, `content/projects.json` y `content/competencies.json`. El generador comparte las credenciales, el stack, las fichas de proyectos y sus fuentes entre GitHub y el portafolio. Usa Python 3.11 o posterior con su biblioteca estándar.

```sh
python scripts/build_portfolio.py
python scripts/build_portfolio.py --check
python -m http.server 8814 --bind 127.0.0.1 --directory docs
```

La vista local abre en `http://127.0.0.1:8814/` y `http://127.0.0.1:8814/en/`. La hoja de estilo y la interacción viven en `docs/profile.css` y `docs/profile.js`. Las dos entradas y sus casos conservan el contenido principal con JavaScript desactivado. Al actualizar una métrica, registra su alcance y enlaza el commit, el cuaderno, la ejecución o el sitio que la respalda.

Cada competencia tiene un identificador, una descripción bilingüe, tecnologías asociadas y un tipo de evidencia. Añade referencias a casos públicos cuando acrediten la práctica descrita. Una fuente curricular describe el contenido de una credencial. Los documentos de finalización y sus identificadores se conservan en el expediente privado.
