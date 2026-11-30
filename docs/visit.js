const visits = [
  {
    photo:"sagrada-2023", position:"50% 43%", area:"Eixample", address:"Carrer de Mallorca, 401",
    official:"https://sagradafamilia.org/", source:"https://whc.unesco.org/en/list/320",
    es:["La fachada del Nacimiento y la cripta forman parte del conjunto de obras de Gaudí inscrito por la UNESCO. Desde la calle de la Marina, busca la diferencia entre la escala de los portales y la de los cuatro campanarios.","Mira cómo las figuras y las formas vegetales llenan los huecos de la fachada."],
    ca:["La façana del Naixement i la cripta formen part del conjunt d’obres de Gaudí inscrit per la UNESCO. Des del carrer de la Marina, fixa’t en la diferència d’escala entre els portals i els quatre campanars.","Mira com les figures i les formes vegetals omplen els buits de la façana."],
    en:["The Nativity Façade and the crypt are part of the UNESCO-listed works of Gaudí. From Carrer de la Marina, compare the scale of the portals with the four bell towers.","Look at the way figures and plant forms fill the spaces on the façade."]
  },
  {
    photo:"batllo", position:"50% 42%", area:"Eixample", address:"Passeig de Gràcia, 43",
    official:"https://www.casabatllo.es/", source:"https://www.casabatllo.es/en/antoni-gaudi/casa-batllo/facade/",
    es:["La cubierta curva de Casa Batlló recuerda el lomo de un dragón. La cerámica y el vidrio de la fachada cambian de aspecto con la luz.","Desde Passeig de Gràcia, localiza la cruz de cuatro brazos junto al tejado."],
    ca:["La coberta corba de la Casa Batlló recorda el llom d’un drac. La ceràmica i el vidre de la façana canvien d’aspecte amb la llum.","Des del passeig de Gràcia, localitza la creu de quatre braços al costat de la teulada."],
    en:["Casa Batlló’s curved roof evokes a dragon’s back. The façade’s ceramics and glass change appearance with the light.","From Passeig de Gràcia, look for the four-armed cross beside the roof."]
  },
  {
    photo:"mila", position:"50% 46%", area:"Eixample", address:"Passeig de Gràcia, 92",
    official:"https://www.lapedrera.com/", source:"https://www.lapedrera.com/en/casa-mila/architecture/",
    es:["La fachada ondulada de piedra le valió el nombre de La Pedrera, que significa «la cantera». Gaudí dio forma escultórica a las chimeneas de la azotea.","Desde la esquina, sigue con la mirada una de las líneas horizontales de piedra."],
    ca:["La façana ondulada de pedra li va donar el nom de La Pedrera. Gaudí va donar forma escultòrica a les xemeneies del terrat.","Des de la cantonada, segueix amb la mirada una de les línies horitzontals de pedra."],
    en:["The undulating stone façade earned the building its nickname, La Pedrera, meaning ‘the quarry’. Gaudí gave the rooftop chimneys sculptural forms.","From the corner, follow one of the horizontal lines in the stonework."]
  },
  {
    photo:"vicens", position:"50% 52%", area:"Gràcia", address:"Carrer de les Carolines, 20–26",
    official:"https://casavicens.org/", source:"https://www.casabatllo.es/en/antoni-gaudi/casa-vicens/",
    es:["Casa Vicens nació como residencia de verano. Las flores de los azulejos evocan los claveles de moro que crecían en el terreno.","Busca cómo se alternan las piezas florales y geométricas en la fachada."],
    ca:["La Casa Vicens va néixer com a residència d’estiueig. Les flors de les rajoles evoquen els clavells de moro que creixien al terreny.","Busca com s’alternen les peces florals i geomètriques a la façana."],
    en:["Casa Vicens was designed as a summer home. The flowers on its tiles recall the marigolds that grew on the plot.","Look at how floral and geometric tiles alternate on the façade."]
  },
  {
    photo:"park", position:"50% 66%", area:"Gràcia", address:"Carrer d’Olot, s/n",
    official:"https://parkguell.barcelona/", source:"https://parkguell.barcelona/en/park-guell/emblematic-features/dragon-stairway",
    es:["En la escalinata principal destaca una salamandra revestida de trencadís, el mosaico hecho con fragmentos irregulares.","Fíjate en cómo los trozos de cerámica encajan alrededor de las curvas del animal."],
    ca:["A l’escalinata principal destaca una salamandra revestida de trencadís, el mosaic fet amb fragments irregulars.","Fixa’t en com els trossos de ceràmica encaixen al voltant de les corbes de l’animal."],
    en:["A salamander covered in trencadís, a mosaic made from irregular fragments, stands on the main staircase.","Notice how the ceramic shards fit together around the animal’s curves."]
  },
  {
    photo:"palau", position:"50% 44%", area:"El Raval", address:"Carrer Nou de la Rambla, 3–5",
    official:"https://palauguell.cat/", source:"https://www.lapedrera.com/en/work-antoni-gaudi/palau-guell/",
    es:["Las dos grandes entradas permitían acceder al palacio a pie o en carruaje. El hierro forjado se adapta a la forma de los arcos.","Mira cómo el dibujo de las rejas aprovecha la altura de las dos entradas."],
    ca:["Les dues grans entrades permetien accedir al palau a peu o en carruatge. El ferro forjat s’adapta a la forma dels arcs.","Mira com el dibuix de les reixes aprofita l’alçada de les dues entrades."],
    en:["Two large gateways let visitors enter the palace on foot or by carriage. The wrought iron follows the shape of the arches.","Look at how the ironwork uses the full height of the two entrances."]
  }
];

const visitLabels = {
  es:{guide:"Ver ficha",field:"Cuaderno de campo",observe:"Qué observar",official:"Web oficial y entradas",source:"Fuente histórica",photo:"Foto",adapted:"redimensionada y recortada en pantalla",install:"Instalar app"},
  ca:{guide:"Mostra la fitxa",field:"Quadern de camp",observe:"Què observar",official:"Web oficial i entrades",source:"Font històrica",photo:"Foto",adapted:"redimensionada i retallada en pantalla",install:"Instal·la l’app"},
  en:{guide:"View landmark",field:"Field notes",observe:"What to look for",official:"Official website and tickets",source:"Historical source",photo:"Photo",adapted:"resized and cropped on screen",install:"Install app"}
};
