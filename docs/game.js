const key = "gaudi-archive-v1";
let storageWorks = true;
let state = {lang:"es", won:{}, hints:{}, final:false, architecture:{}};
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved && words[saved.lang]) state = {...state, ...saved};
} catch { storageWorks = false; }
const save = () => {
  try { localStorage.setItem(key, JSON.stringify(state)); storageWorks = true; }
  catch { storageWorks = false; }
};
const $ = selector => document.querySelector(selector);
const t = name => words[state.lang][name] ?? visitLabels[state.lang][name];
const dialog = $("#dialog");
const body = $("#dialog-body");
let view = null;
let homeFocus = null;
let map;
let markers = [];
let memoryTimer;
const directions = stop => "https://www.google.com/maps/dir/?api=1&destination=" + stop.coord.join(",");
const score = () => Object.values(state.won).reduce((total, value) => total + value, 0) + (state.final ? 100 : 0);
const count = () => Object.keys(state.won).length;
const art = stop => `<svg viewBox="0 0 140 100" aria-hidden="true"><path d="${stop.art}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 92h108M13 95h114" stroke="currentColor" opacity=".45"/></svg>`;
const portrait = name => `<svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#284337" stroke="#b89c69"/><path fill="#d9aa76" d="M10 43q1-9 10-11v-5h8v5q9 2 10 11z"/><ellipse cx="24" cy="22" rx="9" ry="11" fill="#e5bd8c"/>${name==="Júlia"?'<path d="M14 32V20q0-13 11-13 10 0 10 13v12l-5-3V17q-10 6-14 5z" fill="#573c35"/><path d="M16 22h7v4h-7zm9 0h7v4h-7zm-2 1h2" fill="none" stroke="#442c26"/>':'<path d="M15 21v-7q6-10 16-3l2 9-5-3-13 1zm2 5q8 5 15 0-2 8-8 8-5 0-7-8" fill="#624633"/>'}</svg>`;
function render() {
  document.documentElement.lang = state.lang;
  document.title = t("title").replace(/<[^>]+>/g,"");
  document.querySelectorAll("[data-text]").forEach(el => {
    if (el.dataset.text === "title") el.innerHTML = t("title");
    else el.textContent = t(el.dataset.text);
  });
  document.querySelectorAll("[data-architecture-text]").forEach(el => {
    el.textContent = photoGame(el.dataset.architectureText);
  });
  renderArchitecture();
  $("#language").value = state.lang;
  $("#install").textContent = t("install");

  $(".close").setAttribute("aria-label",t("close"));
  renderProgress();
  $("#directions").innerHTML = stops.map((s,i) => `<button class="secondary" data-map="${i}" aria-label="${t("show")} · ${s.name}">${s.name}</button>`).join("");
  renderMap();
}
function renderProgress() {
  $("#start").textContent = t(count() ? "resume" : "start");
  $("#score").textContent = `${score()} ${t("points")}`;
  $("#progress-label").textContent = `${count()}/6 ${t("fragments")}`;
  $("#progress").value = count();
  $("#progress").setAttribute("aria-label",t("fragments"));
  $("#cards").innerHTML = stops.map((s,i) => {
    const v = visits[i];
    return `
    <article class="card"><div class="card-art" style="--tone:${s.color}">
    <img src="photos/${v.photo}.webp" alt="" loading="lazy" width="880" height="580" style="object-position:${v.position}">
    <span class="district">${v.area}</span></div>
    <div class="card-body"><p class="eyebrow">${t("stop")} 0${i+1}${state.won[i] ? " · ✓ " + t("reward") : ""}</p>
    <h3>${s.name}</h3><p>${s[state.lang][0]}</p>
    <div class="card-actions"><button class="primary" data-play="${i}" aria-label="${t(state.won[i] ? "review" : "play")} · ${s.name}">${t(state.won[i] ? "review" : "play")}</button><button class="secondary" data-visit="${i}" aria-label="${t("guide")} · ${s.name}">${t("guide")}</button></div></div></article>`;
  }).join("");
}
function renderMap() {
  const el = $("#map");
  if (!window.L || navigator.onLine === false) {
    if (map) { map.remove(); map = null; markers = []; }
    el.className = "map-fallback";
    el.setAttribute("aria-label",t("mapAlt"));
    el.innerHTML = stops.map((s,i) => `<button class="pin tile" style="left:${16+(s.coord[1]-2.15)*2450}%;top:${14+(41.415-s.coord[0])*1920}%;width:32px;min-height:32px;font-size:1rem" data-map="${i}" aria-label="${s.name}">${i+1}</button>`).join("");
    return;
  }
  if (!map) {
    el.replaceChildren();
    el.classList.remove("map-fallback");
    el.removeAttribute("aria-label");
    map = L.map(el,{scrollWheelZoom:false});
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
    map.fitBounds(stops.map(s => s.coord),{padding:[30,28]});
    markers = stops.map((s,i) => L.marker(s.coord,{title:s.name,alt:s.name,icon:L.divIcon({className:"pin",html:i+1,iconSize:[30,30]})}).addTo(map));
  }
  markers.forEach((marker,i) => {
    const s = stops[i];
    marker.bindPopup(`<b>${s.name}</b><br><a href="${directions(s)}" target="_blank" rel="noopener">${t("directions")}</a>`);
  });
}
function mapStop(i) {
  if (map) {
    $("#map").scrollIntoView({block:"center"});
    map.panTo(stops[i].coord);
    markers[i].openPopup();
  } else {
    open({type:"location",i});
  }
}
function open(next) {
  clearTimeout(memoryTimer);
  view = next;
  if (!dialog.open) homeFocus = document.activeElement;
  draw();
  if (!dialog.open) dialog.showModal();
  $(".close").focus();
}
function openStop(i) {
  const s = stops[i];
  open({type:state.won[i] ? "reward" : "puzzle",i,selection:[],rotations:[3,0,1,2],flipped:[],matched:[],moves:0,message:""});
}
const action = (id,label,primary=false) => `<button class="${primary ? "primary" : "secondary"}" data-action="${id}">${label}</button>`;
const status = () => `<p class="feedback" aria-live="polite">${view.message || ""}</p>`;
function tile(value,i,pressed=false,disabled=false) {
  return `<button class="tile" data-tile="${i}" aria-label="${t("tile")} ${i+1} · ${value}" aria-pressed="${pressed}" ${disabled ? "disabled" : ""}>${value}</button>`;
}
function puzzleBoard(s) {
  const mode = s.mode;
  const visual = {
    order:'<div class="vitrail" aria-label="✦ ▲ ◆ ●">✦<br>▲<br>◆<br>●</div>',
    single:'<div class="motif">◆ ● ▲ ◆ ● <b>?</b></div>',
    sum:'<div class="motif dial">7 · 11 · 15</div>'
  }[mode] || "";
  const tiles = s.tiles.map((value,i) => {
    if (mode === "rotate") return tile(s.tiles[view.rotations[i]],i);
    if (mode === "memory") {
      const matched = view.matched.includes(i);
      const flipped = view.flipped.includes(i);
      return tile(matched || flipped ? value : "?",i,matched || flipped,matched);
    }
    return tile(value,i,view.selection.includes(i));
  }).join("");
  const selection = mode === "order" ? `<p>${t("sequence")} · ${view.selection.map(i => s.tiles[i]).join(" ") || "—"}</p>` : "";
  const moves = mode === "memory" ? `<p>${t("moves")} · ${view.moves}</p>` : "";
  return `${visual}<div class="gameboard ${mode}">${tiles}</div>${selection}${moves}`;
}
function draw() {
  const s = stops[view.i];
  if (view.type === "architecture") {
    body.innerHTML = drawArchitecture();
  } else if (view.type === "visit") {
    const v = visits[view.i];
    const c = photoCredits[view.i];
    const [fact,detail] = v[state.lang];
    body.innerHTML = `<p class="eyebrow">${t("field")} · ${v.area}</p><h2>${s.name}</h2>
      <figure class="visit-photo"><img src="photos/${v.photo}.webp" alt="${s.name}" style="object-position:${v.position}">
      <figcaption>${t("photo")} · <a href="${c.page}" target="_blank" rel="noopener">${c.author}</a> · <a href="${c.licenseUrl}" target="_blank" rel="noopener">${c.license}</a> · ${t("adapted")}</figcaption></figure>
      <p>${v.address}</p><p>${fact} <a class="source-link" href="${v.source}" target="_blank" rel="noopener">${t("source")}</a></p>
      <aside class="character"><div><strong>${t("observe")}</strong><br>${detail}</div></aside>
      <div class="actions"><a class="primary" href="${directions(s)}" target="_blank" rel="noopener">${t("directions")}</a>
      <a class="secondary" href="${v.official}" target="_blank" rel="noopener">${t("official")}</a></div>`;
  } else if (view.type === "location") {
    body.innerHTML = `<h2>${s.name}</h2><a class="primary" href="${directions(s)}" target="_blank" rel="noopener">${t("directions")}</a>`;
  } else if (view.type === "puzzle") {
    const [title,story,prompt,hint] = s[state.lang];
    body.innerHTML = `<p class="eyebrow">${s.name}</p><h2>${title}</h2>
      <p class="character"><span>${portrait(s.role)}</span><span><strong>${s.role}</strong><br>${story}</span></p><p>${prompt}</p>
      ${puzzleBoard(s)}<div class="actions">${s.mode === "memory" ? "" : action("check",t("check"),true)}
      ${action("clear",t("reset"))}${state.hints[view.i] ? "" : action("hint",t("hint"))}</div>
      ${state.hints[view.i] ? `<p class="muted">${hint}</p>` : ""}${status()}`;
  } else if (view.type === "reward") {
    const next = stops.findIndex((_,i) => !state.won[i] && i > view.i);
    const remaining = next < 0 ? stops.findIndex((_,i) => !state.won[i]) : next;
    body.innerHTML = `<p class="eyebrow">${s.name}</p><h2>${t("reward")}</h2><div class="certificate"><div class="reward-art">${art(s)}</div><h3>${s.letter}</h3><p>+${state.won[view.i]} ${t("points")}</p></div>
      <div class="actions">${remaining >= 0 ? action("next",t("next"),true) : ""}${action("journal",t(state.final ? "reveal" : "openJournal"),remaining < 0)}</div>`;
    view.next = remaining;
  } else {
    const letters = stops.map((s,i) => `<span class="fragment">${state.won[i] ? s.letter : "·"}</span>`).join("");
    const list = stops.filter((_,i) => state.won[i]).map(s => `<li>${s.name} · ${s.letter}</li>`).join("");
    let finale = "";
    if (state.final) finale = `<div class="certificate"><span class="eyebrow">✦ 100 ${t("points")}</span><h3>${t("cert")}</h3><p>${t("ending")}</p></div>`;
    else if (count() === stops.length) finale = `<h3>${t("finalTitle")}</h3><p>${t("finalCopy")}</p>
      <div class="gameboard">${stops.map((s,i) => tile(s.letter,i,view.selection.includes(i))).join("")}</div>
      <p>${t("sequence")} · ${view.selection.map(i=>stops[i].letter).join("") || "—"}</p>
      <div class="actions">${action("check",t("finish"),true)}${action("clear",t("clear"))}</div>${status()}`;
    body.innerHTML = `<h2>${t("journal")}</h2><p>${count()}/6 ${t("fragments")} · ${score()} ${t("points")}</p>
      <div class="journal-grid">${letters}</div>${list ? `<ol class="journal-list">${list}</ol>` : `<p>${t("empty")}</p>`}
      ${finale}<p class="muted">${t(storageWorks ? "saved" : "unsaved")}</p>`;
  }
  body.querySelector("h2").id = "dialog-title";
  dialog.setAttribute("aria-labelledby","dialog-title");
}
function win() {
  const i = view.i;
  state.won[i] = state.hints[i] ? 75 : 100;
  save();
  renderProgress();
  open({type:"reward",i});
}
function choose(i) {
  view.message = "";
  if (view.type === "journal") {
    if (!view.selection.includes(i)) view.selection.push(i);
    return;
  }
  const s = stops[view.i];
  switch (s.mode) {
    case "rotate":
      view.rotations[i] = (view.rotations[i]+1)%4;
      break;
    case "toggle":
      view.selection = view.selection.includes(i) ? view.selection.filter(n => n!==i) : [...view.selection,i];
      break;
    case "order":
      if (!view.selection.includes(i)) view.selection.push(i);
      break;
    case "memory":
      if (view.flipped.length === 2 || view.flipped.includes(i) || view.matched.includes(i)) return;
      view.flipped.push(i);
      if (view.flipped.length === 2) {
        view.moves++;
        const [a,b] = view.flipped;
        if (s.tiles[a] === s.tiles[b]) {
          view.matched.push(a,b);
          view.flipped = [];
          if (view.matched.length === s.tiles.length) win();
        } else {
          memoryTimer = setTimeout(() => {
            view.flipped = [];
            updateDialog();
          },750);
        }
      }
      break;
    default:
      view.selection = [i];
  }
}
function updateDialog(trigger = document.activeElement) {
  const tileIndex = trigger?.dataset?.tile;
  const actionName = trigger?.dataset?.action;
  draw();
  const target = tileIndex !== undefined ? body.querySelector(`[data-tile="${tileIndex}"]:not(:disabled)`) : body.querySelector(`[data-action="${actionName}"]`);
  (target || body.querySelector(".tile:not(:disabled), .primary") || $(".close")).focus({preventScroll:true});
}
function check() {
  if (view.type === "journal") {
    if (view.selection.map(i=>stops[i].letter).join("") === "TRENCADIS") {
      state.final = true;
      save();
      renderProgress();
      return;
    }
  } else {
    const s = stops[view.i];
    const answer = s.mode === "rotate" ? view.rotations : s.mode === "toggle" ? [...view.selection].sort((a,b)=>a-b) : view.selection;
    if (String(answer) === String(s.solution)) return win();
  }
  view.message = t("wrong");
}
$("#language").addEventListener("change",event => { state.lang = event.target.value; save(); render(); });
$("#start").addEventListener("click",event => {
  event.preventDefault();
  const i = stops.findIndex((_,id) => !state.won[id]);
  if (i < 0) open({type:"journal",selection:[]}); else openStop(i);
});
$("#journal").addEventListener("click",() => open({type:"journal",selection:[]}));
$("#cards").addEventListener("click",event => {
  const button = event.target.closest("[data-play]");
  if (button) openStop(Number(button.dataset.play));
  const visit = event.target.closest("[data-visit]");
  if (visit) open({type:"visit",i:Number(visit.dataset.visit)});
});
$("#architecture-cards").addEventListener("click", event => {
  const button = event.target.closest("[data-architecture]");
  if (button) openArchitecture(Number(button.dataset.architecture));
});
for (const selector of ["#map","#directions"]) $(selector).addEventListener("click", event => {
  const button = event.target.closest("[data-map]");
  if (button) mapStop(Number(button.dataset.map));
});
dialog.addEventListener("close",() => {
  clearTimeout(memoryTimer);
  view = null;
  if (homeFocus?.isConnected) homeFocus.focus();
  else $("#journal").focus();
});
dialog.addEventListener("click",event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.photoPiece !== undefined) {
    const piece = button.dataset.photoPiece;
    view.reference = Boolean(body.querySelector(".photo-reference[open]"));
    playArchitecture(Number(piece));
    draw();
    const target = view.done ? body.querySelector("h2") : body.querySelector(`[data-photo-piece="${piece}"]`);
    if (view.done) target.tabIndex = -1;
    target.focus({preventScroll:true});
    return;
  }
  if (button.dataset.tile !== undefined) {
    choose(Number(button.dataset.tile));
    if (view.type !== "reward") updateDialog(button);
    return;
  }
  switch (button.dataset.action) {
    case "close": return dialog.close();
    case "architecture-reset": return openArchitecture(view.i);
    case "journal": return open({type:"journal",selection:[]});
    case "next": return openStop(view.next);
    case "clear":
      if (view.type === "puzzle") return openStop(view.i);
      return open({type:"journal",selection:[]});
    case "hint": state.hints[view.i] = true; save(); break;
    case "check": check(); break;
    default: return;
  }
  if (view.type !== "reward") updateDialog(button);
});
render();

window.addEventListener("online", renderMap);
window.addEventListener("offline", renderMap);
let installPrompt;
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
  $("#install").hidden = false;
});
$("#install").addEventListener("click", async () => {
  if (!installPrompt) return;
  const request = installPrompt;
  installPrompt = null;
  $("#install").hidden = true;
  await request.prompt();
});
if ("serviceWorker" in navigator && location.protocol === "https:" && location.hostname.endsWith(".github.io")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
