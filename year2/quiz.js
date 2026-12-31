// Question picking and answering, shared by the Weekly Quest and the adventures.
const SECTIONS = [["maths","🔢 Number"],["spell","🔤 Spelling"],["english","📖 Reading and writing"],["explore","🌍 Explorer"]];
const LEVELS = ["🌱 Explorer (easier)","⭐ Adventurer","🏆 Champion (harder)"];
const shuffle = a => { a=[...a]; for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]];} return a; };
function questions(week, k) {
  const out = [];
  if (k === "maths") {
    const seen = new Set(Store.get("seen", []));
    for (let i=0; out.length<5 && i<600; i++) { const q = GEN[week.maths[i % week.maths.length]](); if (!seen.has(q[0]) && !out.some(o=>o[0]===q[0])) out.push(q); }
    for (let i=0; out.length<5 && i<300; i++) { const q = GEN[week.maths[i % week.maths.length]](); if (!out.some(o=>o[0]===q[0])) out.push(q); }
    remember(out.map(q => q[0]));
  } else {
    // up to 2 from the chosen week (new ones only), the rest from the big bank
    const id = q => q[0] + "|" + q[1], seen = new Set(Store.get("seen", []));
    const own = shuffle(week[k].filter(q => !seen.has(id(q)))).slice(0, 2);
    remember(own.map(id));
    const mine = new Set(own.map(id)), shared = [...POOL[k], ...week[k]].filter(q => !mine.has(id(q)));
    out.push(...shuffle([...own, ...fresh(shared, 5 - own.length)]));
  }
  return out;
}
const SOUND_ALIKE = ["hour","whole","write","blue","great","knee","eat","tie","some","here","there","where","would","who","night","right","break","steak","find","mind","told","pass","through","weight","height","ceiling","rhyme","some","rain","mr"];
function ask(box, q, section, done) {
  const [text, right, ...wrong] = q;
  box.innerHTML = '<p class="qt"></p><div class="ans"></div><p class="fb" aria-live="polite"></p>';
  const [qt, ans, fb] = box.children; let missed = false, logged = false;
  const note = ok => { if (!logged && typeof LOG !== "undefined") { logged = true; LOG.answer(section, ok, text, right); } };
  qt.textContent = text;
  if (section === "maths") PAD.mount(qt);
  const win = () => { note(true); FX.right(); fb.textContent = "Brilliant! ⭐"; ans.querySelectorAll("button,input").forEach(e=>e.disabled=true); done(!missed); };
  const lose = () => { note(false); missed = true; FX.wrong(); fb.textContent = "Good try. Have another go!"; };
  const choices = () => {
    ans.innerHTML = ""; qt.textContent = text;
    for (const o of FX.place(LV===0 ? [right, shuffle(wrong)[0]] : [right, ...wrong])) {
      const b = document.createElement("button"); b.className = "opt"; b.textContent = o;
      b.onclick = () => { if (o === right) { b.classList.add("yes"); win(); } else { b.classList.add("no"); b.disabled = true; lose(); } };
      ans.appendChild(b);
    }
  };
  const listen = section === "spell" && text === "Which word is spelt correctly?" && !SOUND_ALIKE.includes(right) && "speechSynthesis" in window;
  if (LV === 2 && (listen || (section === "maths" && /^\d+$/.test(right)))) {
    const inp = document.createElement("input"), go = document.createElement("button");
    inp.autocomplete = "off"; inp.spellcheck = false; inp.setAttribute("autocorrect","off"); inp.setAttribute("autocapitalize","off"); inp.setAttribute("aria-label","Your answer");
    if (section === "maths") inp.inputMode = "numeric";
    go.textContent = "Check"; go.className = "gold";
    go.onclick = () => { const v = inp.value.trim().toLowerCase(); if (!v) return; if (v === right.toLowerCase()) win(); else lose(); };
    inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); go.click(); } };
    ans.append(inp, go);
    if (listen) {
      qt.textContent = "Listen, then type the word.";
      const hear = document.createElement("button"), show = document.createElement("button");
      hear.textContent = "🔈 Hear the word"; hear.onclick = () => { const u = new SpeechSynthesisUtterance(right); u.lang = "en-GB"; u.rate = .8; speechSynthesis.cancel(); setTimeout(()=>speechSynthesis.speak(u),100); };
      show.textContent = "No sound? Show choices"; show.onclick = choices;
      ans.append(hear, show); hear.click();
    }
  } else choices();
}
// Creature album: one new creature per finished quest or adventure. Every 5th is rare, every 10th legendary.
const CREATURES = {
  common: ["🐝 Buzzy bee","🐞 Lucky ladybird","🐸 Jumpy frog","🐿️ Nutty squirrel","🦔 Sleepy hedgehog","🐙 Wiggly octopus","🦀 Snappy crab","🐢 Steady turtle","🦆 Puddle duck","🐇 Bouncy bunny","🦊 Clever fox","🐧 Waddle penguin","🦒 Tall giraffe","🐘 Gentle elephant","🦘 Hoppy kangaroo","🐬 Splashy dolphin","🦜 Chatty parrot","🐌 Speedy snail","🐊 Smiley croc","🦥 Snoozy sloth","🐳 Big whale","🐴 Galloping pony","🦩 Pink flamingo","🐼 Munchy panda","🐨 Cuddly koala","🦓 Stripy zebra","🐫 Desert camel","🦇 Night bat"],
  rare: ["🦚 Jewel peacock","🦈 Silver shark","🦅 Sky eagle","🐅 Golden tiger","🦉 Moon owl","🦭 Frost seal"],
  legend: ["🐉 Fire dragon","🦄 Star unicorn","🦖 Mighty T-rex"]
};
// Creatures with their own picture; the rest show their emoji.
const ART = {"🐉 Fire dragon":"fire-dragon","🦄 Star unicorn":"star-unicorn","🦖 Mighty T-rex":"mighty-t-rex","🦚 Jewel peacock":"jewel-peacock","🦈 Silver shark":"silver-shark","🦅 Sky eagle":"sky-eagle","🐅 Golden tiger":"golden-tiger","🦉 Moon owl":"moon-owl","🦭 Frost seal":"frost-seal"};
const creatureArt = (c, px, otherwise) => ART[c] ? `<img src="../images/${ART[c]}.webp" alt="" style="width:${px}px;height:${px}px;object-fit:contain;display:block;margin:0 auto">` : otherwise;
const TIER = n => n % 10 === 0 ? "legend" : n % 5 === 0 ? "rare" : "common";
function mysteryCreature() {
  const have = Store.get("album", []), held = Store.get("mystery", null);
  if (held && !have.includes(held)) return held;
  const pick = t => shuffle(CREATURES[t].filter(c=>!have.includes(c)))[0];
  const c = pick(TIER(have.length+1)) || pick("common") || pick("rare") || pick("legend");
  if (c) Store.set("mystery", c);
  return c;
}
function awardCreature() {
  const c = mysteryCreature();
  if (c) Store.set("album", [...Store.get("album", []), c]);
  return c;
}
// Catchphrase-style picture: one block for each section, removed as you finish it.
function drawMystery(box, creature, done) {
  const icon = (creature || "❓").split(" ")[0];
  box.innerHTML = `<div style="position:relative;width:170px;height:170px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden">
    <div style="font-size:120px;line-height:170px;text-align:center">${creatureArt(creature, 170, icon)}</div></div>`;
  SECTIONS.forEach(([k], n) => {
    if (done.includes(k)) return;
    const t = document.createElement("div");
    t.className = "block"; t.textContent = "?";
    t.style.cssText = `position:absolute;width:50%;height:50%;left:${n%2*50}%;top:${Math.floor(n/2)*50}%;box-sizing:border-box;border:3px solid #0e2440;background:linear-gradient(135deg,#2aa3ef,#1565c0);color:#fff;font:bold 36px/76px system-ui;text-align:center`;
    box.firstChild.appendChild(t);
  });
}
