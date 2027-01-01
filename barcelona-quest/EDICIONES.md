# Ediciones por idioma

- `barcelona-quest/index.html`: entrada automática según el idioma del navegador (ES/CA/EN), con preferencia manual persistente. Si no se admite el idioma, usa español. `?choose=1` mantiene visible el selector original; las tres ediciones tienen URL propia.
- `barcelona-quest/es/index.html`: edición completa en español de España (71 audioguías, portada y aventura existentes).
- `barcelona-quest/ca/index.html`: portada equivalente a la española con seis accesos propios; contenido disponible: dos fichas, dos audioguías, recorrido introductorio de Gaudí, mapa/GPS, búsqueda gastronómica y retos con progreso. La historia de Barcelona está traducida en texto, pendiente de audio.
- `barcelona-quest/en/index.html`: portada equivalente a la española, con las mismas funciones limitadas a las dos fichas traducidas. No equivale todavía a la aventura completa española.
- Cada edición dispone de un selector de idioma en su portada; la española también lo muestra en el encabezado de la aplicación cuando está visible. Cambiarlo guarda la preferencia en el dispositivo. Los enlaces directos mantienen el idioma solicitado.
- Las dos portadas en ampliación comparten `edition-home.css` y `edition-home.js`, con textos y datos localizados en sus HTML independientes. El progreso de retos se guarda por idioma y la ubicación se solicita únicamente al pulsar el control GPS.
- Los MP3 son compartidos desde `barcelona-quest/audio/`; no duplicar ni regenerar audios aprobados. Usar las mismas voces y licencias de IDIOMA.md.
- Antes de publicar nuevas traducciones, actualizar el catálogo correspondiente, la cifra de disponibilidad de la portada y los enlaces. No presentar una aventura traducida hasta que esté completa; no insertar narraciones españolas en las ediciones catalana e inglesa como si fueran traducciones.
- La edición española utiliza `<base href="../">` para mantener los recursos y el service worker existentes. Los datos y funciones de la aventura siguen en el HTML español.
- El service worker usa claves diferentes para cada edición. Verificar los cuatro accesos y la carga de los MP3 tras publicar.
