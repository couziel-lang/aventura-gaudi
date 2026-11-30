const architectureCopy = {
  es: {nav:"Retos con fotos", title:"Mira de cerca", intro:"Observa las fachadas de Gaudí y descubre las pistas talladas en piedra.", play:"Jugar al reto", replay:"Volver a jugar", solved:"Resuelto", reset:"Reiniciar reto", fact:"Lo que acabas de descubrir", done:"¡Reto superado!", moves:"Intercambios", piece:"Pieza en la posición", select:"Has seleccionado la pieza", swap:"Intercambio hecho", reference:"Ver foto de referencia", archFound:"¡Arco encontrado!", miss:"Esa zona no encaja. Observa la foto e inténtalo otra vez.", arches:"Arcos encontrados"},
  ca: {nav:"Reptes amb fotos", title:"Mira de prop", intro:"Observa les façanes de Gaudí i descobreix les pistes tallades en pedra.", play:"Juga al repte", replay:"Torna a jugar", solved:"Resolt", reset:"Reinicia el repte", fact:"El que acabes de descobrir", done:"Repte superat!", moves:"Intercanvis", piece:"Peça a la posició", select:"Has seleccionat la peça", swap:"Intercanvi fet", reference:"Mostra la foto de referència", archFound:"Arc trobat!", miss:"Aquesta zona no encaixa. Observa la foto i torna-ho a provar.", arches:"Arcs trobats"},
  en: {nav:"Photo challenges", title:"Take a closer look", intro:"Look closely at Gaudí’s façades and discover the clues carved in stone.", play:"Play challenge", replay:"Play again", solved:"Solved", reset:"Restart challenge", fact:"What you just discovered", done:"Challenge complete!", moves:"Swaps", piece:"Piece in position", select:"Selected piece", swap:"Pieces swapped", reference:"Show reference photo", archFound:"Arch found!", miss:"That spot doesn’t fit. Look at the photo and try again.", arches:"Arches found"}
};

const architecture = [
  {
    stop:2, mode:"swap", position:"50% 45%",
    es:["Reconstruye La Pedrera","Toca dos piezas para intercambiarlas. Reconstruye la fachada siguiendo las líneas onduladas de la piedra.","La fachada de piedra de La Pedrera es autoportante. Se une a la estructura mediante piezas metálicas y deja libertad para organizar el interior."],
    ca:["Reconstrueix la Pedrera","Toca dues peces per intercanviar-les. Reconstrueix la façana seguint les línies ondulades de la pedra.","La façana de pedra de la Pedrera és autoportant. S’uneix a l’estructura mitjançant peces metàl·liques i dona llibertat per organitzar l’interior."],
    en:["Rebuild La Pedrera","Tap two pieces to swap them. Rebuild the façade by following the wavy lines in the stone.","La Pedrera’s stone façade is self-supporting. Metal elements connect it to the structure, allowing for flexibility in the layout inside."]
  },
  {
    stop:1, mode:"profile", asset:"batllo-sant-jordi", credit:6, position:"50% 19%",
    es:["Sigue el lomo del dragón","Busca la cubierta por encima de las rosas. ¿Qué perfil reproduce mejor la curva del tejado?","Las tejas de cerámica se superponen como escamas. Esta foto muestra la fachada engalanada con rosas para Sant Jordi en 2025.","Tejado plano","Tejado curvo y asimétrico","Tejado triangular"],
    ca:["Segueix el llom del drac","Busca la coberta per sobre de les roses. Quin perfil reprodueix millor la corba de la teulada?","Les teules de ceràmica se superposen com escates. Aquesta foto mostra la façana guarnida amb roses per Sant Jordi el 2025.","Teulada plana","Teulada corba i asimètrica","Teulada triangular"],
    en:["Trace the dragon’s back","Look above the roses for the roof. Which outline best matches its curve?","The ceramic tiles overlap like scales. This photo shows the façade decorated with roses for Sant Jordi in 2025.","Flat roof","Curved, asymmetrical roof","Triangular roof"]
  },
  {
    stop:5, mode:"spot", position:"50% 88%",
    es:["Encuentra los arcos del palacio","Toca las dos zonas que encuadran las grandes entradas de hierro. Las ventanas altas también están marcadas.","Las dos grandes entradas de Palau Güell permitían el paso de personas y carruajes. El hierro forjado sigue la curva de los arcos.","Ventanas altas","Entrada de la izquierda","Entrada de la derecha"],
    ca:["Troba els arcs del palau","Toca les dues zones que emmarquen les grans entrades de ferro. Les finestres altes també estan marcades.","Les dues grans entrades del Palau Güell permetien el pas de persones i carruatges. El ferro forjat segueix la corba dels arcs.","Finestres altes","Entrada de l’esquerra","Entrada de la dreta"],
    en:["Find the palace arches","Tap the two areas framing the large iron gateways. The upper windows are marked too.","Palau Güell’s two large gateways let people and carriages enter. The wrought iron follows the curve of the arches.","Upper windows","Left entrance","Right entrance"]
  },
  {
    stop:0, mode:"turtles", asset:"nacimiento-marina", credit:8, position:"50% 64%",
    source:"https://sagradafamilia.org/documents/20142/1000558/Cuaderno_06.pdf/39e435e3-b44e-5957-be88-6aa067dfcc04",
    es:["Las guardianas de piedra","Júlia dejó una nota en el cuaderno: «Busca a las dos guardianas a los pies de las columnas del Nacimiento. Sus patas delatan de dónde vienen». ¿Cuál tiene aletas y vive en el mar?","La tortuga marina está a la izquierda, hacia el mar, entre los portales de la Esperanza y la Caridad. La terrestre está a la derecha, hacia la montaña, entre la Caridad y la Fe.","Foto A","Foto B","Ahora mira de frente la fachada desde el carrer de la Marina. ¿En qué lado buscarías la tortuga marina?","A la izquierda, hacia el mar","A la derecha, hacia la montaña","Compara las patas. La tortuga marina tiene aletas anchas y aplanadas."],
    ca:["Les guardianes de pedra","La Júlia ha deixat una nota al quadern: «Busca les dues guardianes als peus de les columnes del Naixement. Les potes delaten d’on venen». Quina té aletes i viu al mar?","La tortuga marina és a l’esquerra, cap al mar, entre els portals de l’Esperança i la Caritat. La terrestre és a la dreta, cap a la muntanya, entre la Caritat i la Fe.","Foto A","Foto B","Ara mira de cara la façana des del carrer de la Marina. A quin costat buscaries la tortuga marina?","A l’esquerra, cap al mar","A la dreta, cap a la muntanya","Compara les potes. La tortuga marina té aletes amples i aplanades."],
    en:["The stone guardians","Júlia left a note in the journal: ‘Find the two guardians at the base of the Nativity columns. Their limbs reveal where they come from.’ Which one has flippers and lives in the sea?","The sea turtle is on the left, towards the sea, between the Hope and Charity portals. The tortoise is on the right, towards the mountain, between Charity and Faith.","Photo A","Photo B","Now face the façade from Carrer de la Marina. Which side would you look on for the sea turtle?","On the left, towards the sea","On the right, towards the mountain","Compare their limbs. The sea turtle has wide, flattened flippers."]
  }
];
const photoGame = key => architectureCopy[state.lang][key];
const challengeImage = challenge => `photos/${challenge.asset || visits[challenge.stop].photo}.webp`;
const photoCounts = () => Object.keys(state.architecture).length;
function renderArchitecture() {
  $("#architecture-count").textContent = `${photoCounts()}/${architecture.length} · ${photoGame("solved")}`;
  $("#architecture-cards").innerHTML = [3,0,1,2].map(i => {
    const challenge = architecture[i];
    const complete = state.architecture[i];
    return `<article class="architecture-card"${challenge.mode === "turtles" ? ' id="tortugas"' : ""}>
      <img src="${challengeImage(challenge)}" alt="" loading="lazy" style="object-position:${challenge.position}">
      <div><p class="eyebrow">${stops[challenge.stop].name}</p><h3>${challenge[state.lang][0]}</h3>
      <button class="primary" data-architecture="${i}">${photoGame(complete ? "replay" : "play")}${complete ? " ✓" : ""}</button></div>
    </article>`;
  }).join("");
}
function openArchitecture(i) {
  open({type:"architecture",i, pieces:[4,0,2,1,5,3], selected:null, moves:0, found:[], stage:0, done:false, message:""});
}
function architectureBoard(challenge, title, labels) {
  const img = challengeImage(challenge);
  if (challenge.mode === "turtles") {
    if (view.stage === 0) {
      return `<div class="turtle-options">${["terrestre","marina"].map((kind,i) =>
        `<button data-photo-piece="${i}"><img src="photos/nacimiento-${kind}.webp" alt=""><span>${labels[i]}</span></button>`).join("")}</div>`;
    }
    return `<img class="solved-photo" src="${img}" alt="${labels[1]}">
      <div class="actions">${labels.slice(3,5).map((label,i)=>`<button class="secondary" data-photo-piece="${i}">${label}</button>`).join("")}</div>`;
  }
  if (challenge.mode === "swap") {
    return `<div class="photo-puzzle" aria-label="${title}">
      ${view.pieces.map((piece,i) => `<button data-photo-piece="${i}" style="--piece:url('${img}');--px:${piece%3*50}%;--py:${Math.floor(piece/3)*100}%" aria-label="${photoGame("piece")} ${i+1}" aria-pressed="${view.selected===i}"></button>`).join("")}</div>
      <p class="muted">${photoGame("moves")} · ${view.moves}</p>
      <details class="photo-reference"${view.reference ? " open" : ""}><summary>${photoGame("reference")}</summary><img src="${img}" alt="${stops[challenge.stop].name}"></details>`;
  }
  if (challenge.mode === "spot") {
    return `<div class="hotspot-board"><img src="${img}" alt="${stops[challenge.stop].name}">
      ${[[51,42],[19,83],[61,82]].map(([x,y],i) => `<button data-photo-piece="${i}" style="--x:${x}%;--y:${y}%" aria-label="${labels[i]}" aria-pressed="${view.found.includes(i)}">${view.found.includes(i) ? "✓" : i+1}</button>`).join("")}</div>
      <p class="muted">${photoGame("arches")} · ${view.found.length}/2</p>`;
  }
  return `<img class="profile-photo" src="${img}" alt="${stops[challenge.stop].name}">
    <div class="profile-options">${["M6 38H94","M6 39C20 39 30 12 53 13S79 34 94 39","M6 39L50 10 94 39"].map((shape,i) =>
      `<button data-photo-piece="${i}" aria-label="${labels[i]}"><svg viewBox="0 0 100 48" aria-hidden="true"><path d="${shape}"/></svg></button>`).join("")}</div>`;
}
function drawArchitecture() {
  const challenge = architecture[view.i];
  const [title,prompt,fact,...labels] = challenge[state.lang];
  const credits = challenge.mode === "turtles" ? photoCredits.slice(7,9) : [photoCredits[challenge.credit ?? challenge.stop]];
  const img = challengeImage(challenge);
  return `<p class="eyebrow">${stops[challenge.stop].name}</p><h2>${title}</h2><p>${challenge.mode === "turtles" && view.stage === 1 && !view.done ? labels[2] : prompt}</p>
    ${view.done ? `<img class="solved-photo" src="${img}" alt="${stops[challenge.stop].name}">
      <div class="certificate" role="status"><h3>${photoGame("done")}</h3>
      <p><strong>${photoGame("fact")}</strong> · ${fact}</p>
      <a class="source-link" href="${challenge.source || visits[challenge.stop].source}" target="_blank" rel="noopener">${t("source")}</a></div>` : architectureBoard(challenge,title,labels)}
    <p class="photo-credit">${credits.map((credit,i)=>`${challenge.mode === "turtles" ? labels[i] : t("photo")} · <a href="${credit.page}" target="_blank" rel="noopener">${credit.author}</a> · <a href="${credit.licenseUrl}" target="_blank" rel="noopener">${credit.license}</a>`).join("<br>")} · ${t("adapted")}</p>
    <p class="feedback" aria-live="polite">${view.done ? "" : view.message}</p>
    <button class="secondary" data-action="architecture-reset">${photoGame(view.done ? "replay" : "reset")}</button>`;
}
function playArchitecture(i) {
  const {mode} = architecture[view.i];
  view.message = "";
  if (mode === "swap") {
    if (view.selected === null) {
      view.selected = i;
      view.message = `${photoGame("select")} ${i+1}`;
      return;
    }
    const selected = view.selected;
    view.selected = null;
    if (selected === i) return;
    [view.pieces[selected],view.pieces[i]] = [view.pieces[i],view.pieces[selected]];
    view.moves++;
    view.message = photoGame("swap");
    view.done = view.pieces.every((piece,index) => piece === index);
  } else if (mode === "turtles") {
    if (view.stage === 0 && i === 1) view.stage = 1;
    else if (view.stage === 1 && i === 0) view.done = true;
    else view.message = view.stage === 0 ? architecture[view.i][state.lang][8] : photoGame("miss");
  } else if (mode === "spot") {
    if (i === 0) view.message = photoGame("miss");
    else if (!view.found.includes(i)) {
      view.found.push(i);
      view.message = photoGame("archFound");
    }
    view.done = view.found.length === 2;
  } else {
    view.done = i === 1;
    if (!view.done) view.message = photoGame("miss");
  }
  if (view.done && !state.architecture[view.i]) {
    state.architecture[view.i] = true;
    save();
    const opener = homeFocus?.dataset.architecture;
    renderArchitecture();
    if (opener !== undefined) homeFocus = document.querySelector(`[data-architecture="${opener}"]`);
  }
}
