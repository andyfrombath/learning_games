// Who is playing. Profiles and progress stay in this browser only; nothing is sent anywhere.
const PL = (() => {
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const root = document.currentScript.src.replace(/players\.js.*$/, "");
  let list = read("lg-players", []);
  let me = list.find(p => p.id === read("lg-current", "")) || null;
  const update = changes => { if (!me) return; Object.assign(me, changes); write("lg-players", list); };
  return { read, write, root, update, get list() { return list; }, get me() { return me; } };
})();
const PLAYER = PL.me || { id:"", name:"", avatar:"⭐", year:2, level:1, prefix:"" };
// Each player has their own copy of every saved thing. The first player keeps what was saved before profiles.
const PK = key => PLAYER.prefix + key;
const Store = {
  get(k, d) { return k === "level" ? PLAYER.level : PL.read(PK(k), d); },
  set(k, v) { if (k === "level") { PLAYER.level = v; PL.update({ level:v }); } else PL.write(PK(k), v); }
};
addEventListener("DOMContentLoaded", () => {
  const AVATARS = ["🦊","🐼","🦁","🐧","🐬","🦄","🚀","⚽","🤸","🐙","🦉","🐯"];
  const LEVEL_NAMES = ["🌱 Explorer (easier)","⭐ Adventurer","🏆 Champion (harder)"];
  const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const style = make("style", { textContent:`
  #who{position:fixed;inset:0;z-index:2000;background:#0a1030f2;overflow:auto;padding:16px;font:18px/1.4 system-ui,sans-serif;color:#16213f}
  #who .box{background:#fff;border-radius:20px;max-width:480px;margin:0 auto;padding:18px}
  #who h2{margin:.2em 0;color:#16213f}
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
      const save = make("button", { className:"go", textContent:"Let's play!" });
      save.onclick = () => {
        d.name = d.name.trim();
        if (!d.name || !d.year) { note.textContent = "Type a nickname and choose a school year."; return; }
        const list = PL.list;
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
        note, save, ...(PL.list.length ? [back] : []));
    };
    function choose() {
      if (!PL.list.length) return form();
      const add = make("button", { textContent:"➕ New player" }); add.onclick = () => form();
      const rows = PL.list.map(p => {
        const b = make("button", { textContent:`${p.avatar} ${p.name} · Year ${p.year}`, ariaPressed:String(p.id === PLAYER.id) });
        b.onclick = () => pick(p.id);
        return make("div", {}, b);
      });
      const extra = [add];
      if (PL.me) { const edit = make("button", { textContent:"✏️ Change my details" }); edit.onclick = () => form(PL.me); const close = make("button", { textContent:"Close" }); close.onclick = () => wrap.remove(); extra.push(edit, close); }
      box.replaceChildren(make("h2", { textContent:"Who's playing?" }), ...rows, ...extra);
    }
    choose();
  }
  const chip = make("button", { id:"me", textContent: PL.me ? `${PLAYER.avatar} ${PLAYER.name} · Year ${PLAYER.year} · Switch` : "Who's playing?" });
  chip.onclick = open;
  document.body.prepend(chip);
  if (!PL.me) open();
});
