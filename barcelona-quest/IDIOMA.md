# Criterio lingüístico de Barcelona Quest

## Español de España (es-ES)

- Es la variante de español preferida por Carlos para la interfaz, las fichas y las audioguías.
- Usa un registro de guía turístico profesional de Barcelona: cercano, claro, natural, con vocabulario habitual en España y tratamiento de tú.
- Mantén los topónimos y nombres propios catalanes en su grafía oficial (por ejemplo, Sagrada Família, Passeig de Gràcia, Montjuïc). Revisa su pronunciación por separado; no alteres la grafía en pantalla para corregir la síntesis.
- El generador existente usa Kokoro con `lang_code="e"` y la voz `ef_dora`. La documentación oficial establece que esta configuración emplea eSpeak NG `es` (España), distinto de `es-419` (Latinoamérica). Conserva Kokoro gratuito; no uses voces provisionales del navegador ni contrates servicios.
- Esta configuración no garantiza por sí sola el acento percibido de cada grabación ni la pronunciación correcta de nombres propios. Escucha y valida muestras antes de sustituir audios.
- Antes de regenerar, revisa los MP3 existentes y los workflows activos. Sustituye solo las pistas que necesiten correcciones o guiones nuevos, actualiza sus duraciones y ejecuta `python3 barcelona-quest/audit_audio.py` antes de publicar.
- El catalán (ca) y el inglés (en) siguen siendo idiomas previstos, independientes de la versión es-ES.

Fuentes técnicas:
- [Kokoro: voces y códigos](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md)
- [eSpeak NG: idiomas y dialectos](https://github.com/espeak-ng/espeak-ng/blob/master/docs/languages.md)
