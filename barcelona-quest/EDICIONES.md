# Ediciones por idioma

- `barcelona-quest/index.html`: selector inicial de idioma; las tres opciones tienen URL propia.
- `barcelona-quest/es/index.html`: edición completa en español de España (71 audioguías, portada y aventura existentes).
- `barcelona-quest/ca/index.html`: edición catalana en ampliación, con audios y transcripciones disponibles.
- `barcelona-quest/en/index.html`: edición inglesa británica en ampliación, con audios y transcripciones disponibles.
- Los MP3 son compartidos desde `barcelona-quest/audio/`; no duplicar ni regenerar audios aprobados. Usar las mismas voces y licencias de IDIOMA.md.
- Antes de publicar nuevas traducciones, actualizar el catálogo correspondiente, la cifra de disponibilidad de la portada y los enlaces. No presentar una aventura traducida hasta que esté completa; no insertar narraciones españolas en las ediciones catalana e inglesa como si fueran traducciones.
- La edición española utiliza `<base href="../">` para mantener los recursos y el service worker existentes. Los datos y funciones de la aventura siguen en el HTML español.
- El service worker usa claves diferentes para cada edición. Verificar los cuatro accesos y la carga de los MP3 tras publicar.
