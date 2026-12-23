# Criterio lingüístico de Barcelona Quest

## Español de España (es-ES)

- Es la variante de español preferida por Carlos para la interfaz, las fichas y las audioguías.
- Usa un registro de guía turístico profesional de Barcelona: cercano, claro, natural, con vocabulario habitual en España y tratamiento de tú.
- Mantén los topónimos y nombres propios catalanes en su grafía oficial (por ejemplo, Sagrada Família, Passeig de Gràcia, Montjuïc). Revisa su pronunciación por separado; no alteres la grafía en pantalla para corregir la síntesis.
- El generador existente usa Kokoro con `lang_code="e"` y la voz `ef_dora`. La documentación oficial establece que esta configuración emplea eSpeak NG `es` (España), distinto de `es-419` (Latinoamérica). Kokoro fue la primera opción, pero Carlos percibe un acento latinoamericano en su voz. No uses voces provisionales del navegador ni contrates servicios.
- Esta configuración no garantiza por sí sola el acento percibido de cada grabación ni la pronunciación correcta de nombres propios. Escucha y valida muestras antes de sustituir audios.
- Antes de regenerar, revisa los MP3 existentes y los workflows activos. Sustituye solo las pistas que necesiten correcciones o guiones nuevos, actualiza sus duraciones y ejecuta `python3 barcelona-quest/audit_audio.py` antes de publicar.
- El catalán (ca) y el inglés (en) siguen siendo idiomas previstos, independientes de la versión es-ES.

Fuentes técnicas:
- [Kokoro: voces y códigos](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md)
- [eSpeak NG: idiomas y dialectos](https://github.com/espeak-ng/espeak-ng/blob/master/docs/languages.md)

## Migración de voz: Piper DaveFX

- Voz masculina neural `es_ES-davefx-medium`, específica de España. Ejecutada localmente con Piper 1.9.2, modelo fijado a la revisión `97f2183611472245675bc257b5849a85ad0e853e` y dataset CC0 según su ficha.
- Piloto: Sagrada Família (`stop-8-es.mp3`), mismo guion de la versión Kokoro; 23,448 segundos, MP3 decodificado sin errores. El audio anterior permanece recuperable en el historial Git. Se identifica visualmente como DaveFX.
- Las otras 70 pistas conservan Kokoro. Evitar ejecutar el workflow antiguo de Kokoro, que podría sobrescribir el piloto. Migrar por lotes tras comprobar naturalidad y nombres propios, y actualizar las duraciones.
- Modelo y licencia: https://huggingface.co/rhasspy/piper-voices/blob/97f2183611472245675bc257b5849a85ad0e853e/es/es_ES/davefx/medium/MODEL_CARD
- Reproducción del piloto: generar WAV con `python -m piper -m es_ES-davefx-medium.onnx -f piloto.wav < guion.txt`; normalizar a MP3 con FFmpeg (loudnorm I=-16, TP=-1.5, LRA=11, 96 kb/s), y verificar con ffprobe y ffmpeg. No sustituir el archivo hasta superar las comprobaciones.
