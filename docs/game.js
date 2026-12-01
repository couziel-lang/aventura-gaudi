const key = "gaudi-archive-v1";
let storageWorks = true;
let state = {lang:"es", won:{}, hints:{}, questionProgress:{}, final:false};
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
const directions = stop => "https://www.google.com/maps/dir/?api=1&destination=" + stop.coord.join(",");
const score = () => Object.values(state.won).reduce((total, value) => total + value, 0) + (state.final ? 100 : 0);
const count = () => Object.keys(state.won).length;
const art = stop => `<svg viewBox="0 0 140 100" aria-hidden="true"><path d="${stop.art}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 92h108M13 95h114" stroke="currentColor" opacity=".45"/></svg>`;
function render() {
  document.documentElement.lang = state.lang;
  document.title = t("title").replace(/<[^>]+>/g,"");
  document.querySelectorAll("[data-text]").forEach(el => {
    if (el.dataset.text === "title") el.innerHTML = t("title");
    else el.textContent = t(el.dataset.text);
  });
  $("#language").value = state.lang;
  $("#install").textContent = t("install");

  $(".close").setAttribute("aria-label",t("close"));
  renderProgress();
  renderMap();
}
function renderProgress() {
  $("#start").textContent = t("openMap");
  $("#score").textContent = `${score()} ${t("points")}`;
  $("#progress-label").textContent = `${count()}/6 ${t("fragments")}`;
  $("#progress").value = count();
  $("#progress").setAttribute("aria-label",t("fragments"));
  $("#cards").innerHTML = stops.map((s,i) => {
    const v = visits[i];
    return `
    <article class="card"${i === 0 ? ' id="tortugas"' : ""}><div class="card-art" style="--tone:${s.color}">
    <img src="photos/${v.photo}.webp" alt="" loading="lazy" width="880" height="580" style="object-position:${v.position}">
    <span class="district">${v.area}</span></div>
    <div class="card-body"><p class="eyebrow">${t("stop")} 0${i+1}${state.won[i] ? " · ✓ " + t("reward") : ""}</p>
    <h3>${s.name}</h3><p>${fieldClues[i][state.lang][0]}</p>
    <div class="card-actions"><button class="primary" data-play="${i}" aria-label="${t(state.won[i] ? "review" : "play")} · ${s.name}">${t(state.won[i] ? "review" : "play")}</button><button class="secondary" data-visit="${i}" aria-label="${t("guide")} · ${s.name}">${t("guide")}</button></div></div></article>`;
  }).join("");
}
const pinText = i => state.won[i] ? "✓" : String(i+1);
const pinName = i => `${stops[i].name} · ${t(state.won[i] ? "reward" : "play")}`;
function renderMapList() {
  $("#directions").innerHTML = stops.map((s,i) => `<button class="secondary map-stop" data-map="${i}" aria-label="${pinName(i)}">
    <span class="map-number ${state.won[i] ? "solved" : ""}" aria-hidden="true">${pinText(i)}</span>${s.name}</button>`).join("");
}
function renderMap() {
  const el = $("#map");
  renderMapList();
  el.setAttribute("aria-label",t("mapTitle"));
  if (!window.L || navigator.onLine === false) {
    if (map) { map.remove(); map = null; markers = []; }
    el.className = "map-fallback";
    el.setAttribute("aria-label",t("mapAlt"));
    el.innerHTML = stops.map((s,i) => `<button class="pin ${state.won[i] ? "solved" : ""}" style="left:${16+(s.coord[1]-2.15)*2450}%;top:${14+(41.415-s.coord[0])*1920}%" data-map="${i}" data-map-pin="${i}" aria-label="${pinName(i)}">${pinText(i)}</button>`).join("");
    return;
  }
  if (!map) {
    el.replaceChildren();
    el.classList.remove("map-fallback");
    map = L.map(el,{scrollWheelZoom:false});
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
    map.fitBounds(stops.map(s => s.coord),{padding:[35,34]});
    markers = stops.map((s,i) => {
      const marker = L.marker(s.coord,{icon:L.divIcon({className:"pin",iconSize:[44,44]})}).addTo(map);
      const pin = marker.getElement();
      pin.dataset.mapPin = i;
      marker.on("click",() => mapStop(i,pin));
      pin.addEventListener("keydown",event => {
        if (event.key === " ") {
          event.preventDefault();
          mapStop(i,pin);
        }
      });
      return marker;
    });
  }
  markers.forEach((marker,i) => {
    const pin = marker.getElement();
    pin.textContent = pinText(i);
    pin.classList.toggle("solved",Boolean(state.won[i]));
    pin.setAttribute("aria-label",pinName(i));
    pin.title = pinName(i);
  });
}
function mapStop(i,trigger) {
  openQuestions(i);
  homeFocus = trigger;
}
function open(next) {
  view = next;
  if (!dialog.open) homeFocus = document.activeElement;
  draw();
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $(".close").focus();
}
function openStop(i) {
  if (state.won[i]) open({type:"reward",i});
  else openQuestions(i);
}
function openQuestions(i, step = state.won[i] ? 0 : (state.questionProgress[i] ?? 0)) {
  open({type:"puzzle",i,step});
}
function currentQuestion() {
  const opening = fieldClues[view.i];
  if (view.step === 0) return {solution:opening.solution, text:opening[state.lang].slice(1,6)};
  const question = followUpClues[view.i][view.step-1];
  return {solution:question.solution,text:question[state.lang]};
}
function hasMoreQuestions() {
  return view.step < followUpClues[view.i].length;
}
const action = (id,label,primary=false) => `<button class="${primary ? "primary" : "secondary"}" data-action="${id}">${label}</button>`;
function draw() {
  const s = stops[view.i];
  if (view.type === "visit") {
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
  } else if (view.type === "puzzle") {
    const clue = fieldClues[view.i];
    const [title, , , , , , ...alts] = clue[state.lang];
    const {text:[prompt,first,second,hint,fact]} = currentQuestion();
    const copy = fieldCopy[state.lang];
    const number = view.step + 1;
    const total = followUpClues[view.i].length + 1;
    const responses = view.correct
      ? `<p class="clue-note"><strong>${copy.correct}</strong> · ${fact}</p>
         ${action("continue-question",hasMoreQuestions() ? copy.nextQuestion : copy.collect,true)}`
      : `<div class="clue-answers">${[first,second].map((label,i)=>`<button data-answer="${i}">${label}</button>`).join("")}</div>
         <p class="feedback" aria-live="polite">${view.message || ""}</p>
         ${view.hint ? `<p class="clue-note">${hint}</p>` : action("hint",state.won[view.i] || state.hints[view.i] ? copy.hint : t("hint"))}`;
    body.innerHTML = `<p class="eyebrow">${s.name} · ${copy.question} ${number}/${total}</p><h2>${title}</h2><p class="clue-prompt">${prompt}</p>
      ${cluePhotos(clue, alts)}
      ${responses}
      <p><a class="source-link" href="${directions(s)}" target="_blank" rel="noopener">${t("directions")}</a></p>`;
  } else if (view.type === "reward") {
    const clue = fieldClues[view.i];
    const next = stops.findIndex((_,i) => !state.won[i] && i > view.i);
    const remaining = next < 0 ? stops.findIndex((_,i) => !state.won[i]) : next;
    body.innerHTML = `<p class="eyebrow">${s.name}</p><h2>${t("reward")}</h2><div class="certificate"><div class="reward-art">${art(s)}</div><h3>${s.letter}</h3><p>+${state.won[view.i]} ${t("points")}</p></div>
      <p class="clue-note">${clue[state.lang][5]} <a class="source-link" href="${clue.source || visits[view.i].source}" target="_blank" rel="noopener">${t("source")}</a></p>
      <div class="actions">${action("replay",fieldCopy[state.lang].replay)}${remaining >= 0 ? action("next",t("next"),true) : ""}${action("journal",t(state.final ? "reveal" : "openJournal"),remaining < 0)}</div>`;
    view.next = remaining;
  } else {
    const list = stops.filter((_,i) => state.won[i]).map(s => `<li>${s.name} · ${s.letter}</li>`).join("");
    let finale = "";
    if (state.final) finale = `<div class="certificate"><span class="eyebrow">✦ 100 ${t("points")}</span><h3>${t("cert")}</h3><p>${t("ending")}</p></div>`;
    else if (count() === stops.length) finale = `<h3>${t("finalTitle")}</h3><p>${t("finalCopy")}</p>
      <form class="code-form"><label for="final-code">${fieldCopy[state.lang].answer}</label>
      <input id="final-code" name="code" maxlength="24" autocomplete="off" spellcheck="false" required>
      <button class="primary" type="submit">${t("finish")}</button>
      <p class="feedback" aria-live="polite"></p></form>`;
    body.innerHTML = `<h2>${t("journal")}</h2><p>${count()}/6 ${t("fragments")} · ${score()} ${t("points")}</p>
      ${list ? `<ol class="journal-list">${list}</ol>` : `<p>${t("empty")}</p>`}
      ${finale}<p class="muted">${t(storageWorks ? "saved" : "unsaved")}</p>`;
  }
  body.querySelector("h2").id = "dialog-title";
  dialog.setAttribute("aria-labelledby","dialog-title");
}
function win() {
  const i = view.i;
  if (!state.won[i]) {
    state.won[i] = state.hints[i] ? 75 : 100;
    delete state.questionProgress[i];
    save();
    const trigger = homeFocus;
    renderProgress();
    renderMap();
    if (trigger && !trigger.isConnected) {
      const attribute = ["play","mapPin","map"].find(name => trigger.dataset[name] !== undefined);
      if (attribute) {
        const dataAttribute = attribute === "mapPin" ? "map-pin" : attribute;
        homeFocus = document.querySelector(`[data-${dataAttribute}="${trigger.dataset[attribute]}"]`);
      }
    }
  }
  open({type:"reward",i});
}
$("#language").addEventListener("change",event => { state.lang = event.target.value; save(); render(); });
$("#journal").addEventListener("click",() => open({type:"journal"}));
$("#cards").addEventListener("click",event => {
  const button = event.target.closest("[data-play]");
  if (button) openStop(Number(button.dataset.play));
  const visit = event.target.closest("[data-visit]");
  if (visit) open({type:"visit",i:Number(visit.dataset.visit)});
});
for (const selector of ["#map","#directions"]) $(selector).addEventListener("click", event => {
  const button = event.target.closest("[data-map]");
  if (button) mapStop(Number(button.dataset.map),button);
});
dialog.addEventListener("close",() => {
  view = null;
  if (homeFocus?.isConnected) homeFocus.focus();
  else $("#journal").focus();
});
dialog.addEventListener("click",event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.answer !== undefined) {
    if (Number(button.dataset.answer) === currentQuestion().solution) {
      view.correct = true;
      if (!state.won[view.i] && hasMoreQuestions()) {
        state.questionProgress[view.i] = view.step + 1;
        save();
      }
      draw();
      body.querySelector('[data-action="continue-question"]').focus();
      return;
    }
    view.message = fieldCopy[state.lang].wrong;
    body.querySelector(".feedback").textContent = view.message;
    return;
  }
  switch (button.dataset.action) {
    case "close": return dialog.close();
    case "journal": return open({type:"journal"});
    case "next": return openStop(view.next);
    case "replay": return openQuestions(view.i,0);
    case "continue-question":
      if (hasMoreQuestions()) return openQuestions(view.i,view.step+1);
      return win();
    case "hint": {
      view.hint = true;
      if (!state.won[view.i] && !state.hints[view.i]) {
        state.hints[view.i] = true;
        save();
      }
      draw();
      body.querySelector(".clue-note").tabIndex = -1;
      body.querySelector(".clue-note").focus();
      break;
    }
  }
});
dialog.addEventListener("submit",event => {
  if (!event.target.matches(".code-form")) return;
  event.preventDefault();
  const code = new FormData(event.target).get("code").normalize("NFD").replace(/[\u0300-\u036f\s]/g,"").toUpperCase();
  if (code !== "TRENCADIS") {
    event.target.querySelector(".feedback").textContent = t("wrong");
    return;
  }
  state.final = true;
  save();
  renderProgress();
  open({type:"journal"});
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
