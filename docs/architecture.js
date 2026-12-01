const fieldCopy = {
  es: {look:"Enigma de observación", wrong:"Mira el detalle que señala la pregunta y vuelve a intentarlo.", answer:"Escribe el código", zoom:"Ampliar foto", hint:"Ver pista", replay:"Volver al enigma"},
  ca: {look:"Enigma d’observació", wrong:"Mira el detall que assenyala la pregunta i torna-ho a provar.", answer:"Escriu el codi", zoom:"Amplia la foto", hint:"Mostra la pista", replay:"Torna a l’enigma"},
  en: {look:"Observation challenge", wrong:"Look at the detail mentioned in the question and try again.", answer:"Enter the code", zoom:"Enlarge photo", hint:"Show hint", replay:"Revisit challenge"}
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
