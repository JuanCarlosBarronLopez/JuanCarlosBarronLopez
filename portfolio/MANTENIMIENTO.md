# Mantener el portafolio

Los datos públicos en español e inglés están en `content/profile.json` y `content/projects.json`. El generador conserva las fichas, las cifras y sus fuentes entre GitHub, la portada y los casos de estudio. Usa Python 3 con su biblioteca estándar.

```sh
python scripts/build_portfolio.py
python scripts/build_portfolio.py --check
python -m http.server 8814 --bind 127.0.0.1 --directory docs
```

La vista local abre en `http://127.0.0.1:8814/` y `http://127.0.0.1:8814/en/`. La hoja de estilo y la interacción viven en `docs/profile.css` y `docs/profile.js`. Las dos entradas y sus casos conservan el contenido principal con JavaScript desactivado. Al actualizar una métrica, registra su alcance y enlaza el commit, el cuaderno, la ejecución o el sitio que la respalda.
