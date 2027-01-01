# Criterio lingüístico de Barcelona Quest

## Idiomas de las audioguías

La interfaz española usa es-ES y sigue conservando los topónimos catalanes oficiales. Las narraciones deben ser naturales, con tono de guía turístico cercano, rigor histórico y sin títulos redundantes ni fórmulas de bienvenida a Barcelona Quest. Cada pista comienza con la historia o la observación del lugar. Carlos ha aprobado la voz DaveFX tras la prueba publicada de la Sagrada Família.

| Idioma | Motor y voz | Disponibilidad |
|---|---|---|
| Español de España | Piper, es_ES-davefx-medium | 71 de 71 |
| Català | Piper, ca_ES-upc_ona-medium | Sagrada Família y Casa Batlló |
| English (UK) | Piper, en_GB-cori-medium | Sagrada Família y Casa Batlló |

Las cuatro grabaciones traducidas incluyen transcripción en las respectivas ediciones independientes. Los demás lugares aún no disponen de versiones CA/EN; la interfaz española no debe afirmar lo contrario. La aplicación no usa voces provisionales del dispositivo. Véase [EDICIONES.md](EDICIONES.md) para la arquitectura de idioma.

## Generación y control de calidad

- Piper 1.9.2, generación local, sin contratar servicios. El modelo español se fijó a la revisión `97f2183611472245675bc257b5849a85ad0e853e` de rhasspy/piper-voices.
- Las 71 pistas españolas reutilizan los guiones del generador original, con la misma limpieza de títulos. La pista piloto de Sagrada Família se conserva exactamente.
- Los audios de catalán e inglés son traducciones propias de los guiones originales, sintetizadas con los modelos específicos arriba indicados. Se deben revisar el acento y los nombres propios en escucha humana.
- No ejecutar el workflow antiguo Barcelona Quest audio de Kokoro: sobrescribiría las grabaciones. Antes de regenerar, revisar trabajos activos. Generar en lotes, actualizar duraciones en `BQ_AUDIO_DURATIONS` y ejecutar `python3 barcelona-quest/audit_audio.py` antes de publicar. Mantener el audio anterior recuperable mediante Git.
- Normalización: FFmpeg loudnorm I=-16, TP=-1.5, LRA=11, MP3 96 kb/s. Verificar decodificación con ffmpeg y duración con ffprobe. Los 75 archivos actuales han pasado la auditoría técnica. Una duración corta no demuestra calidad narrativa.

## Créditos de voces y licencias

- **DaveFX** (es-ES): [Modelo y ficha](https://huggingface.co/rhasspy/piper-voices/blob/97f2183611472245675bc257b5849a85ad0e853e/es/es_ES/davefx/medium/MODEL_CARD). Dataset OHF-Voice, CC0 según ficha.
- **Ona / UPC FESTCAT** (ca-ES): [Ficha del modelo](https://huggingface.co/rhasspy/piper-voices/blob/main/ca/ca_ES/upc_ona/medium/MODEL_CARD), [corpus UPC FESTCAT distribuido por Col·lectivaT](https://collectivat.cat/asr#upc-festcat-tts-corpora), [CC BY-SA 3.0 ES](https://creativecommons.org/licenses/by-sa/3.0/es/). Audio sintetizado a partir de guiones originales traducidos y normalizado con FFmpeg. Las dos pistas CA se distribuyen bajo esta licencia por prudencia, sin extenderla al resto del sitio.
- **Cori Samuel** (en-GB): [Ficha del modelo](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_GB/cori/medium/MODEL_CARD), [Hi-Fi TTS Dataset, NVIDIA Corporation](https://www.openslr.org/109/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Grabaciones originales de Cori Samuel para LibriVox; texto nuevo sintetizado con Piper y normalizado con FFmpeg. Las dos pistas EN se distribuyen bajo CC BY 4.0 por prudencia, sin extenderla al resto del sitio.

Los enlaces de atribución no se utilizan para reproducir los audios; estos se sirven desde la propia aplicación.


## Revisiones editoriales de las pistas

- 1 de enero de 2027: se retiró la frase inicial de bienvenida en Historia de Barcelona (ES) y Casa Batlló (ES, CA y EN) recortando las grabaciones Piper originales en una pausa, sin volver a sintetizar ni recodificar el resto. Para futuras generaciones, usar los guiones corregidos en `audio-intro-overrides.json`. El antiguo `generate_audio.py` de Kokoro se mantiene únicamente como referencia histórica; no ejecutar su workflow.
