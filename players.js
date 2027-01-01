// Who is playing. Profiles and progress stay in this browser only; nothing is sent anywhere.
const PL = (() => {
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const root = document.currentScript.src.replace(/players\.js.*$/, "");
  let list = read("lg-players", []);
  const KEYS = ["album","adventures","won","mystery","seen","theme","week","seasonal","sports","log","weekly-quest","penguin-island","animal-rescue","pad","training"];
  // Tidy up repeated copies of one player (an early bug saved a player once for every tap on "Let's play").
  const ids = new Set(), tidy = list.filter(p => p && !ids.has(p.id) && ids.add(p.id));
  if (tidy.length !== list.length) {
    list = tidy; write("lg-players", list);
    // the same bug could move the first player away from progress saved earlier: bring it back
    if (!list.some(p => p.prefix === "")) {
      const p = list[0];
      for (const k of KEYS) {
        const old = read(k, null), now = read(p.prefix + k, null);
        if (old === null) continue;
        if (now === null) write(p.prefix + k, old);
        else if (k === "album") write(p.prefix + k, [...new Set([...old, ...now])]);
      }
    }
  }
  function remove(id) {
    const p = list.find(x => x.id === id); if (!p) return;
    KEYS.forEach(k => { try { localStorage.removeItem(p.prefix + k); } catch {} });
    list = list.filter(x => x !== p); write("lg-players", list);
  }
  let me = list.find(p => p.id === read("lg-current", "")) || null;
  const update = changes => { if (!me) return; Object.assign(me, changes); write("lg-players", list); };
  // A "progress code" carries players and their progress between devices, or from Safari into the home screen app.
  function exportCode() {
    const data = {};
    for (const p of list) { data[p.id] = {}; for (const k of KEYS) { const v = read(p.prefix + k, null); if (v !== null) data[p.id][k] = v; } }
    return "LG1." + btoa(unescape(encodeURIComponent(JSON.stringify({ players:list, data }))));
  }
  function importCode(code) {
    let got;
    try { got = JSON.parse(decodeURIComponent(escape(atob(code.replace(/\s/g, "").replace(/^LG1\./, ""))))); } catch { return 0; }
    if (!got || !Array.isArray(got.players) || !got.players.length) return 0;
    for (const inc of got.players) {
      const old = list.find(p => p.id === inc.id || (p.name.toLowerCase() === inc.name.toLowerCase() && p.year === inc.year));
      const p = { ...inc };
      if (old) p.prefix = old.prefix; else if (list.some(x => x.prefix === p.prefix)) p.prefix = p.id + ":";
      for (const [k, v] of Object.entries(got.data[inc.id] || {})) if (KEYS.includes(k)) write(p.prefix + k, k === "album" ? [...new Set([...read(p.prefix + k, []), ...v])] : v);
      if (old) list[list.indexOf(old)] = p; else list.push(p);
    }
    write("lg-players", list); write("lg-current", got.players[0].id);
    return got.players.length;
  }
  return { read, write, root, update, remove, exportCode, importCode, get list() { return list; }, get me() { return me; } };
})();
const PLAYER = PL.me || { id:"", name:"", avatar:"⭐", year:2, level:1, prefix:"" };
// Each player has their own copy of every saved thing. The first player keeps what was saved before profiles.
const PK = key => PLAYER.prefix + key;
const Store = {
  get(k, d) { return k === "level" ? PLAYER.level : PL.read(PK(k), d); },
  set(k, v) { if (k === "level") { PLAYER.level = v; PL.update({ level:v }); } else PL.write(PK(k), v); }
};
if (location.protocol.startsWith("http") && "serviceWorker" in navigator) navigator.serviceWorker.register(PL.root + "sw.js").catch(() => {});
addEventListener("DOMContentLoaded", () => {
  const AVATARS = ["🦊","🐼","🦁","🐧","🐬","🦄","🚀","⚽","🤸","🐙","🦉","🐯"];
  const LEVEL_NAMES = ["🌱 Explorer (easier)","⭐ Adventurer","🏆 Champion (harder)"];
  const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const style = make("style", { textContent:`
  #who{position:fixed;inset:0;z-index:2000;background:#0a1030f2;overflow:auto;padding:16px;font:18px/1.4 system-ui,sans-serif;color:#16213f}
  #who .box{background:#fff;border-radius:20px;max-width:480px;margin:0 auto;padding:18px}
  #who h2{margin:.2em 0;color:#16213f;text-shadow:none}
  #who button.small{font-size:15px;padding:7px 12px;margin-top:14px}
  #who button{font:600 18px system-ui,sans-serif;border:2px solid #c9d3ee;background:#fff;color:#16213f;border-radius:12px;padding:10px 14px;margin:4px;cursor:pointer}
  #who button[aria-pressed=true]{background:#ffe38a;border-color:#e0a800}
  #who button.go{background:#1f7a55;border-color:#1f7a55;color:#fff}
  #who input{font:20px system-ui,sans-serif;padding:10px;border:2px solid #c9d3ee;border-radius:12px;width:100%;box-sizing:border-box}
  #me{display:block;margin:0 auto 8px;font:600 16px system-ui,sans-serif;background:#fff;color:#16213f;border:0;border-radius:30px;padding:8px 16px;cursor:pointer;box-shadow:0 2px 8px #0005}` });
  document.head.append(style);
  function open() {
    document.getElementById("who")?.remove();
    const wrap = make("div", { id:"who", role:"dialog", ariaLabel:"Who's playing?" }), box = make("div", { className:"box" });
    wrap.append(box); document.body.append(wrap);
    const pick = id => { PL.write("lg-current", id); location.reload(); };
    const form = existing => {
      const d = existing ? { ...existing } : { name:"", avatar:AVATARS[PL.list.length % AVATARS.length], year:0, level:1 };
      const name = make("input", { maxLength:14, placeholder:"Nickname", value:d.name, ariaLabel:"Nickname" });
      name.oninput = () => d.name = name.value;
      const group = (items, key) => {
        const row = make("div");
        items.forEach(([v, label]) => {
          const b = make("button", { type:"button", textContent:label, ariaPressed:String(d[key] === v) });
          b.onclick = () => { d[key] = v; [...row.children].forEach(c => c.ariaPressed = "false"); b.ariaPressed = "true"; };
          row.append(b);
        });
        return row;
      };
      const note = make("p", { role:"status" });
      const save = make("button", { type:"button", className:"go", textContent: existing ? "Save" : "Let's play!" });
      let saving = false;
      save.onclick = () => {
        d.name = d.name.trim();
        if (!d.name || !d.year) { note.textContent = "Type a nickname and choose a school year."; return; }
        if (saving) return; saving = true;
        const list = PL.list, same = !existing && list.find(p => p.name.toLowerCase() === d.name.toLowerCase() && p.year === d.year);
        if (same) return pick(same.id);
        if (existing) Object.assign(list.find(p => p.id === existing.id), d);
        else { d.id = "p" + Date.now().toString(36); d.prefix = list.length ? d.id + ":" : ""; list.push(d); }
        PL.write("lg-players", list); pick(d.id);
      };
      const back = make("button", { textContent:"Back" }); back.onclick = choose;
      box.replaceChildren(make("h2", { textContent: existing ? "Change my details" : "New player" }),
        make("p", { textContent:"Nickname (not your full name)" }), name,
        make("p", { textContent:"Picture" }), group(AVATARS.map(a => [a, a]), "avatar"),
        make("p", { textContent:"School year" }), group([[2, "Year 2"], [5, "Year 5"]], "year"),
        make("p", { textContent:"Level" }), group(LEVEL_NAMES.map((n, i) => [i, n]), "level"),
        note, save, ...(PL.list.length ? [back] : [bringButton()]), ...(existing ? [removeButton(existing)] : []));
    };
    function bringButton() {
      const b = make("button", { type:"button", className:"small", textContent:"📥 I've played before: bring my progress" });
      b.onclick = () => {
        const code = prompt("Paste your progress code:");
        if (code === null) return;
        if (PL.importCode(code)) location.reload(); else alert("That code didn't work. Copy the whole code and try again.");
      };
      return make("div", {}, b);
    }
    function removeButton(p) {
      const b = make("button", { type:"button", className:"small", textContent:"🗑️ Remove this player" });
      b.onclick = () => {
        if (!confirm(`Remove ${p.name} and all their progress from this device?`)) return;
        PL.remove(p.id); PL.write("lg-current", PL.list[0] ? PL.list[0].id : ""); location.reload();
      };
      return make("div", {}, b);
    }
    function choose() {
      if (!PL.list.length) return form();
      const add = make("button", { textContent:"➕ Add another player", className:"small" }); add.onclick = () => form();
      const rows = PL.list.map(p => {
        const b = make("button", { textContent:`${p.avatar} ${p.name} · Year ${p.year}`, ariaPressed:String(p.id === PLAYER.id) });
        b.onclick = () => pick(p.id);
        return make("div", {}, b);
      });
      const extra = [];
      if (PL.me) { const edit = make("button", { textContent:"✏️ Change my details" }); edit.onclick = () => form(PL.me); const close = make("button", { textContent:"Close" }); close.onclick = () => wrap.remove(); extra.push(edit, close); }
      extra.push(make("div", {}, add));
      box.replaceChildren(make("h2", { textContent:"Who's playing?" }), ...rows, ...extra);
    }
    choose();
  }
  const chip = make("button", { id:"me", textContent: PL.me ? `${PLAYER.avatar} ${PLAYER.name} · Year ${PLAYER.year} · Switch` : "Who's playing?" });
  chip.onclick = open;
  document.body.prepend(chip);
  if (!PL.me) open();
});
