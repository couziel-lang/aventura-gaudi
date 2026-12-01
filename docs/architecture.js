const fieldCopy = {
  es: {look:"Enigma de observación", wrong:"Mira el detalle que señala la pregunta y vuelve a intentarlo.", answer:"Escribe el código", zoom:"Ampliar foto", hint:"Ver pista", replay:"Volver al enigma", question:"Pregunta", correct:"¡Correcto!", nextQuestion:"Siguiente pregunta", collect:"Ver fragmento"},
  ca: {look:"Enigma d’observació", wrong:"Mira el detall que assenyala la pregunta i torna-ho a provar.", answer:"Escriu el codi", zoom:"Amplia la foto", hint:"Mostra la pista", replay:"Torna a l’enigma", question:"Pregunta", correct:"Correcte!", nextQuestion:"Pregunta següent", collect:"Mostra el fragment"},
  en: {look:"Observation challenge", wrong:"Look at the detail mentioned in the question and try again.", answer:"Enter the code", zoom:"Enlarge photo", hint:"Show hint", replay:"Revisit challenge", question:"Question", correct:"Correct!", nextQuestion:"Next question", collect:"View fragment"}
};

const fieldClues = [
  {
    photos:[[7,"nacimiento-terrestre"],[8,"nacimiento-marina"]],
    solution:1,
    source:"https://sagradafamilia.org/documents/20142/1000558/Cuaderno_06.pdf/39e435e3-b44e-5957-be88-6aa067dfcc04",
    es:["Las guardianas de piedra","Júlia encontró una nota al pie de las columnas del Nacimiento. Compara las patas de las dos esculturas. ¿Cuál tiene aletas y representa a una tortuga marina?","La primera foto","La segunda foto","Busca unas extremidades anchas y aplanadas, como remos.","Vista de frente, la tortuga marina queda a la izquierda, entre los portales de la Esperanza y la Caridad. La terrestre queda a la derecha, hacia la montaña.","Tortuga esculpida de frente bajo una columna","Tortuga esculpida de perfil bajo una columna"],
    ca:["Les guardianes de pedra","La Júlia ha trobat una nota al peu de les columnes del Naixement. Compara les potes de les dues escultures. Quina té aletes i representa una tortuga marina?","La primera foto","La segona foto","Busca unes extremitats amples i aplanades, com rems.","Mirant la façana de cara, la tortuga marina queda a l’esquerra, entre els portals de l’Esperança i la Caritat. La terrestre queda a la dreta, cap a la muntanya.","Tortuga esculpida de cara sota una columna","Tortuga esculpida de perfil sota una columna"],
    en:["The stone guardians","Júlia found a note at the foot of the Nativity columns. Compare the limbs of the two sculptures. Which one has flippers and represents a sea turtle?","The first photo","The second photo","Look for broad, flattened limbs shaped like paddles.","Facing the façade, the sea turtle stands on the left between Hope and Charity. The tortoise stands on the right, towards the mountains.","Carved turtle viewed head-on beneath a column","Carved turtle viewed from the side beneath a column"]
  },
  {
    photos:[[6,"batllo-sant-jordi"]], solution:0,
    es:["El lomo del dragón","Roc te pide que mires por encima de las rosas. ¿Qué detalle del tejado hace pensar en el lomo de un dragón?","Las tejas curvas superpuestas","La cruz de la torrecilla","Fíjate en las piezas de cerámica que se repiten a lo largo del tejado.","Las tejas se superponen como escamas. Las rosas de la foto se colocaron para Sant Jordi en 2025.","Casa Batlló engalanada con rosas, con la cubierta visible por encima de los balcones"],
    ca:["El llom del drac","En Roc et demana que miris per damunt de les roses. Quin detall de la teulada fa pensar en el llom d’un drac?","Les teules corbes superposades","La creu de la torreta","Fixa’t en les peces de ceràmica que es repeteixen al llarg de la teulada.","Les teules se superposen com escates. Les roses de la foto es van col·locar per Sant Jordi el 2025.","Casa Batlló guarnida de roses, amb la coberta visible per damunt dels balcons"],
    en:["The dragon’s back","Roc asks you to look above the roses. What makes the roof look like a dragon’s back?","The overlapping curved tiles","The cross on the turret","Look at the pieces of ceramic repeated along the roof.","The tiles overlap like scales. The roses in the photo were put up for Sant Jordi in 2025.","Casa Batlló decorated with roses, with the roof visible above the balconies"]
  },
  {
    photos:[[2,"mila"]], solution:1,
    es:["La piedra que ondula","Sigue con la mirada el borde de un piso de La Pedrera. ¿Qué contorno dibuja al recorrer la fachada?","Una línea recta","Una serie de curvas","Mira cómo la piedra avanza y retrocede bajo los balcones.","Las ondas de piedra dan continuidad a la fachada, incluso cuando el edificio gira en la esquina.","Fachada de La Pedrera en la esquina, con sus balcones y las franjas de piedra"],
    ca:["La pedra que ondula","Segueix amb la mirada la vora d’un pis de la Pedrera. Quin contorn dibuixa al llarg de la façana?","Una línia recta","Un seguit de corbes","Mira com la pedra avança i retrocedeix sota els balcons.","Les ones de pedra donen continuïtat a la façana, fins i tot quan l’edifici gira a la cantonada.","Façana de la Pedrera a la cantonada, amb els balcons i les franges de pedra"],
    en:["The wavy stone","Follow the edge of one floor of La Pedrera with your eyes. What shape does it trace across the façade?","A straight line","A series of curves","Watch the stone move in and out beneath the balconies.","The stone waves connect the façade across the building, even as it turns the corner.","La Pedrera’s corner façade, showing the balconies and bands of stone"]
  },
  {
    photos:[[3,"vicens"]], solution:0,
    es:["El estampado de Casa Vicens","Mira las franjas claras y verdes que rodean los huecos. ¿Qué material aparece en piezas que se repiten sobre el ladrillo?","Azulejos cerámicos","Vidrio de colores","Busca piezas opacas con bordes regulares, colocadas una junto a otra.","La fachada combina ladrillo con azulejos. Algunos de los motivos florales evocan los claveles de moro que crecían en el terreno.","Parte alta de Casa Vicens, con franjas de ladrillo, ventanas y piezas verdes y blancas"],
    ca:["L’estampat de la Casa Vicens","Mira les franges clares i verdes que envolten les obertures. Quin material hi apareix en peces repetides sobre el maó?","Rajoles ceràmiques","Vidre de colors","Busca peces opaques de vores regulars, col·locades l’una al costat de l’altra.","La façana combina maó amb rajoles. Alguns motius florals evoquen els clavells de moro que creixien al terreny.","Part alta de la Casa Vicens, amb franges de maó, finestres i peces verdes i blanques"],
    en:["The Casa Vicens pattern","Look at the pale and green bands around the openings. Which material appears in repeated pieces above the brickwork?","Ceramic tiles","Coloured glass","Look for opaque pieces with regular edges, laid side by side.","The façade combines brick and ceramic tiles. Some of the floral designs recall the marigolds that grew on the plot.","Upper façade of Casa Vicens with bands of brick, windows and green and white pieces"]
  },
  {
    photos:[[4,"park"]], solution:1,
    es:["La piel de la salamandra","Acércate a la salamandra de la escalinata. ¿Cómo encajan las piezas de colores alrededor de su cuerpo?","Forman hileras de cuadrados iguales","Se ajustan con bordes irregulares","Sigue las juntas de cerámica en una parte curva del animal.","Ese mosaico hecho con fragmentos irregulares se llama trencadís. Las piezas pequeñas acompañan las curvas de la escultura.","Salamandra del Park Güell revestida de cerámica de colores"],
    ca:["La pell de la salamandra","Acosta’t a la salamandra de l’escalinata. Com encaixen les peces de colors al voltant del cos?","Formen fileres de quadrats iguals","S’ajusten amb vores irregulars","Segueix les juntes de ceràmica en una part corba de l’animal.","Aquest mosaic fet amb fragments irregulars s’anomena trencadís. Les peces petites ressegueixen les corbes de l’escultura.","Salamandra del Park Güell revestida de ceràmica de colors"],
    en:["The salamander’s skin","Look closely at the salamander on the stairs. How do the coloured pieces fit around its body?","They form rows of equal squares","They fit together with irregular edges","Follow the seams between pieces on a curved part of the animal.","This mosaic of irregular fragments is called trencadís. Small pieces follow the curves of the sculpture.","The Park Güell salamander covered in coloured ceramics"]
  },
  {
    photos:[[5,"palau"]], solution:0,
    es:["El paso de los carruajes","Júlia busca la entrada antigua del palacio. Mira la parte inferior de la foto. ¿Qué dos elementos tienen tamaño suficiente para el paso de un carruaje?","Los portones de hierro bajo los arcos","Los balcones estrechos sobre la entrada","Busca las aberturas más grandes, cerca del nivel de la calle.","Los dos portones daban acceso al palacio a peatones y carruajes. El hierro forjado sigue la curva de los arcos.","Fachada del Palau Güell con los dos portones bajo arcos y los balcones por encima"],
    ca:["El pas dels carruatges","La Júlia busca l’entrada antiga del palau. Mira la part inferior de la foto. Quins dos elements són prou grans perquè hi passi un carruatge?","Els portals de ferro sota els arcs","Els balcons estrets sobre l’entrada","Busca les obertures més grans, prop del nivell del carrer.","Els dos portals donaven accés al palau a vianants i carruatges. El ferro forjat ressegueix la corba dels arcs.","Façana del Palau Güell amb dos portals sota arcs i els balcons al damunt"],
    en:["The carriage entrance","Júlia is looking for the old palace entrance. Look at the bottom of the photo. Which pair of features is large enough for a carriage to pass through?","The iron gates under the arches","The narrow balconies above the entrance","Find the largest openings, near street level.","Both gates gave people and carriages access to the palace. The wrought iron follows the curve of the arches.","Palau Güell façade with two arched gates and balconies above"]
  }
];

function cluePhotos(clue, alts) {
  return `<div class="clue-photos ${clue.photos.length > 1 ? "clue-pair" : ""}">${clue.photos.map(([creditIndex, file], i) => {
    const c = photoCredits[creditIndex];
    const url = `photos/${file}.webp`;
    const number = clue.photos.length > 1 ? `${i+1} · ` : "";
    return `<figure><a href="${url}" target="_blank" rel="noopener" aria-label="${fieldCopy[state.lang].zoom} · ${alts[i]}">
      <img src="${url}" alt="${alts[i]}"></a><figcaption>${number}<a href="${c.page}" target="_blank" rel="noopener">${c.author}</a>
      · <a href="${c.licenseUrl}" target="_blank" rel="noopener">${c.license}</a> · ${t("adapted")}</figcaption></figure>`;
  }).join("")}</div>`;
}

// Extra observations follow the opening clue at each stop.
const followUpClues = [
  [
    {solution:0,
      es:["Mira las columnas justo encima de las tortugas. ¿Qué recorrido siguen las estrías talladas en la piedra?","Giran en espiral","Suben rectas","Sigue una estría con el dedo sobre la foto.","Las estrías giran alrededor del fuste. El movimiento de la talla continúa por encima del caparazón."],
      ca:["Mira les columnes just damunt de les tortugues. Quin recorregut segueixen les estries tallades a la pedra?","Giren en espiral","Pugen rectes","Segueix una estria amb el dit sobre la foto.","Les estries giren al voltant del fust. El moviment de la talla continua per damunt de la closca."],
      en:["Look just above the turtles. What path do the grooves carved into the columns follow?","They spiral around the columns","They run straight upwards","Trace one groove with your finger on the photo.","The grooves wrap around the shafts. The carved pattern continues above each shell."]},
    {solution:1,
      es:["¿Qué parte de cada tortuga toca la base de la columna?","La cabeza","El caparazón","Fíjate en dónde acaba el círculo de piedra de la columna.","Las tortugas aparecen bajo las columnas como figuras que sostienen peso. Sus cabezas sobresalen hacia delante."],
      ca:["Quina part de cada tortuga toca la base de la columna?","El cap","La closca","Fixa’t en quin punt acaba el cercle de pedra de la columna.","Les tortugues apareixen sota les columnes com figures que aguanten pes. Els caps sobresurten cap endavant."],
      en:["Which part of each turtle touches the base of its column?","Its head","Its shell","Look where the round stone base of the column ends.","The turtles sit beneath the columns like figures bearing weight. Their heads project forward."]}
  ],
  [
    {solution:1,
      es:["Mira los balcones pequeños con rosas. ¿Qué forma tienen sus barandillas?","Un rectángulo de barrotes rectos","Un contorno curvo parecido a una máscara","Sigue el borde de un balcón por debajo de las rosas.","Las barandillas de los balcones pequeños recuerdan máscaras. Sus curvas se repiten en distintos pisos."],
      ca:["Mira els balcons petits amb roses. Quina forma tenen les baranes?","Un rectangle de barrots rectes","Un contorn corb semblant a una màscara","Segueix la vora d’un balcó per sota de les roses.","Les baranes dels balcons petits recorden màscares. Les corbes es repeteixen en diferents pisos."],
      en:["Look at the small balconies with roses. What shape do their railings make?","A rectangle of straight bars","A curved outline like a mask","Follow the edge of a balcony below the roses.","The small balcony railings resemble masks. Their curves repeat across several floors."]},
    {solution:0,
      es:["Busca la torrecilla a la izquierda del tejado. ¿Qué remata su parte más alta?","Una cruz","Una chimenea cuadrada","Mira la silueta que se recorta contra el cielo.","La cruz corona una torrecilla situada junto a la cubierta de cerámica."],
      ca:["Busca la torreta a l’esquerra de la teulada. Què en remata la part més alta?","Una creu","Una xemeneia quadrada","Mira la silueta que es retalla contra el cel.","La creu corona una torreta situada al costat de la coberta de ceràmica."],
      en:["Find the turret on the left of the roof. What tops it?","A cross","A square chimney","Look at the silhouette against the sky.","The cross crowns a turret beside the ceramic roof."]}
  ],
  [
    {solution:0,
      es:["Compara la piedra clara y las barandillas oscuras. ¿Qué material forma las barandillas?","Hierro trabajado","Piedra tallada","Busca las tiras oscuras y finas que se entrelazan delante de los balcones.","Las barandillas de hierro introducen un dibujo fino y oscuro sobre las bandas claras de piedra."],
      ca:["Compara la pedra clara i les baranes fosques. De quin material són les baranes?","Ferro treballat","Pedra tallada","Busca les tires fosques i fines que s’entrecreuen davant dels balcons.","Les baranes de ferro introdueixen un dibuix fi i fosc sobre les bandes clares de pedra."],
      en:["Compare the pale stone with the dark railings. What are the railings made of?","Worked iron","Carved stone","Look for thin, dark strips interlacing in front of the balconies.","The iron railings add fine, dark patterns over the pale bands of stone."]},
    {solution:1,
      es:["Sigue con la vista una franja de piedra hasta la esquina. ¿Qué hace la fachada en ese punto?","Se corta en un ángulo marcado","Sigue alrededor de la esquina con una curva","Mira el centro de la foto, donde se encuentran las calles.","La fachada enlaza los dos lados de la manzana con una esquina redondeada."],
      ca:["Segueix amb els ulls una franja de pedra fins a la cantonada. Què hi fa la façana?","S’interromp en un angle marcat","Continua al voltant de la cantonada amb una corba","Mira el centre de la foto, on es troben els carrers.","La façana enllaça els dos costats de l’illa amb una cantonada arrodonida."],
      en:["Trace a band of stone to the corner. What does the façade do there?","It breaks at a sharp angle","It curves around the corner","Look at the centre of the photo, where the streets meet.","A rounded corner connects the façades on the two sides of the block."]}
  ],
  [
    {solution:1,
      es:["Mira entre las ventanas de la parte alta. ¿Las piezas verdes y blancas cubren toda la pared?","Sí, forman una superficie continua","No, alternan con zonas de ladrillo","Localiza las áreas rojizas entre los motivos cerámicos.","La cerámica y el ladrillo conservan colores distintos. Al alternarlos, Gaudí hace visible el ritmo de la fachada."],
      ca:["Mira entre les finestres de dalt. Les peces verdes i blanques cobreixen tota la paret?","Sí, formen una superfície contínua","No, alternen amb zones de maó","Localitza les zones vermelloses entre els motius ceràmics.","La ceràmica i el maó conserven colors diferents. En alternar-los, Gaudí fa visible el ritme de la façana."],
      en:["Look between the upper windows. Do the green and white pieces cover the entire wall?","Yes, they form a continuous surface","No, they alternate with areas of brick","Find the reddish areas between the ceramic patterns.","The ceramics and brick keep their different colours. Alternating them creates a rhythm across the façade."]},
    {solution:0,
      es:["Observa los motivos claros y verdes de cerca. ¿Se repite la misma combinación de colores en distintos huecos?","Sí, el patrón reaparece","No, cada hueco usa colores distintos","Compara una ventana con la que tiene al lado.","Repetir la misma paleta ayuda a que los huecos y las franjas se lean como parte de una sola fachada."],
      ca:["Observa de prop els motius clars i verds. Es repeteix la mateixa combinació de colors en diferents obertures?","Sí, el patró reapareix","No, cada obertura fa servir colors diferents","Compara una finestra amb la del costat.","Repetir la mateixa paleta fa que les obertures i les franges es llegeixin com a part d’una sola façana."],
      en:["Look closely at the pale and green motifs. Does the same combination of colours recur around different openings?","Yes, the pattern repeats","No, each opening uses different colours","Compare one window with the one next to it.","Repeating the same palette ties the openings and bands together across the façade."]}
  ],
  [
    {solution:0,
      es:["Mira detrás de la salamandra. ¿Qué elemento organiza la subida al parque?","Una escalinata","Una rampa lisa","Busca los peldaños que suben por detrás de la figura.","La salamandra forma parte de la escalinata monumental del Park Güell. La encuentras al subir desde la entrada principal."],
      ca:["Mira darrere la salamandra. Quin element organitza la pujada al parc?","Una escalinata","Una rampa llisa","Busca els graons que pugen darrere la figura.","La salamandra forma part de l’escalinata monumental del Park Güell. La trobes pujant des de l’entrada principal."],
      en:["Look behind the salamander. What takes visitors uphill into the park?","A staircase","A smooth ramp","Find the steps behind the figure.","The salamander is part of Park Güell’s monumental staircase. You pass it as you climb from the main entrance."]},
    {solution:1,
      es:["Compara los tonos claros y azules de la piel. ¿Cómo se reparte el color?","Cada trozo tiene el mismo tono","Se combinan piezas de distintos colores","Fíjate en dos trozos que se toquen.","El contraste entre piezas vecinas permite que el dibujo cambie a medida que recorres la superficie."],
      ca:["Compara els tons clars i blaus de la pell. Com es reparteix el color?","Cada tros té el mateix to","Es combinen peces de colors diferents","Fixa’t en dues peces que es toquin.","El contrast entre peces veïnes fa que el dibuix canviï a mesura que recorres la superfície."],
      en:["Compare the pale and blue areas of the skin. How is the colour arranged?","Every piece has the same shade","Pieces of different colours are combined","Look at two neighbouring pieces.","The contrast between neighbouring pieces lets the pattern change as your eye moves across the surface."]}
  ],
  [
    {solution:1,
      es:["Compara el borde superior de un portón con el de las ventanas de arriba. ¿Qué forma tienen los portones?","Una parte superior recta","Un arco que se eleva en el centro","Sigue el borde de piedra que rodea la reja.","El arco concentra la altura en el centro, donde hay más espacio para el paso."],
      ca:["Compara la vora superior d’un portal amb la de les finestres de dalt. Quina forma tenen els portals?","Una part superior recta","Un arc que s’eleva al centre","Segueix la vora de pedra que envolta la reixa.","L’arc concentra l’alçada al centre, on hi ha més espai per passar."],
      en:["Compare the top of a gateway with the windows above. What shape do the gateways have?","A flat top","An arch that rises in the middle","Trace the stone edge around the ironwork.","The arch is highest in the middle, where it leaves the most room to pass through."]},
    {solution:0,
      es:["Mira el hierro dentro de uno de los arcos. ¿Qué dibujo destaca en la reja?","Curvas y espirales","Una cuadrícula regular","Fíjate en las líneas negras de la parte redondeada del portón.","El hierro forjado dibuja curvas dentro de la abertura de piedra, siguiendo y llenando su forma."],
      ca:["Mira el ferro dins d’un dels arcs. Quin dibuix destaca a la reixa?","Corbes i espirals","Una quadrícula regular","Fixa’t en les línies negres de la part arrodonida del portal.","El ferro forjat dibuixa corbes dins l’obertura de pedra, resseguint-ne i omplint-ne la forma."],
      en:["Look at the ironwork inside one arch. Which pattern stands out?","Curves and spirals","A regular grid","Look at the dark lines in the rounded part of the gate.","Curves in the wrought iron follow and fill the stone opening."]}
  ]
];
