# Voces grabadas de la app
Todo lo que la app dice y se conoce de antemano está grabado con Kokoro-82M v1.0 (Apache 2.0): Emma = `af_heart`, Jake = `am_michael`.
Si cambias o añades frases, sin grabar suenan con la voz del tutor (Gemini Live) o la del móvil. Para grabarlas:

1. `pip install kokoro-onnx lameenc onnxruntime`; modelo `kokoro.onnx` y `voices.bin` en `/tmp/m/`.
2. `node 1-textos.js`: abre la app y saca todos los textos a `todo.json` (y las palabras sueltas a `tok.json`).
3. `python 2-grabar.py todo.json 0 4` (y 1 4, 2 4, 3 4 a la vez): mp3 en `/tmp/w/out/{e,j}`. Se salta lo ya hecho. Unos 2,5 clips por segundo con 4 núcleos.
4. `python 3-montar.py`: los copia a `audio/v/` con el nombre que busca la app (resumen del texto, `vhash`) y rehace `audio/v/lista.txt`. OJO: borra y rehace la carpeta entera, así que hace falta tener todos los clips en `/tmp/w/out`.

Los scripts usan rutas fijas en `/tmp/w` y `/home/user/comanda-english`.
