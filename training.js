// SATs Training: reading, spelling written on paper, and handwriting challenges.
const YEAR = PLAYER.year === 5 ? 5 : 2;
const view = document.getElementById("view");
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const btn = (text, onclick, className = "") => el("button", { type:"button", textContent:text, onclick, className });
const card = (...kids) => el("div", { className:"card" }, ...kids);
const shuffled = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const saved = () => Store.get("training", { read:{}, spell:{}, seen:[], writing:0 });
const keep = fn => { const t = saved(); fn(t); Store.set("training", t); };
const show = (...kids) => { view.replaceChildren(...kids); window.scrollTo(0, 0); };
function reward() {
  const c = awardCreature(); FX.win();
  return el("p", { textContent: c ? `🎉 You won a new creature for your album: ${c}` : "🎉 You have collected every creature!" });
}
function home() {
  speechSynthesis?.cancel();
  show(card(el("p", { textContent: YEAR === 5 ? "Practise the skills you'll use in Year 6. Have a pencil and paper ready!" : "Reading and writing practice. Have a pencil and paper ready!" }),
    btn("📖 Read and answer", readingList, "wide"), btn("✏️ Listen and spell (on paper)", spelling, "wide"), btn("📝 Writing challenge", writing, "wide"),
    btn("🖨️ Print a practice sheet", printSheet, "wide")));
}
function readingList() {
  const done = saved().read;
  show(card(el("h2", { textContent:"Choose something to read" }),
    ...PASSAGES[YEAR].map(p => btn(`${done[p.id] != null ? "✅" : "📘"} ${p.title} · ${p.kind}${done[p.id] != null ? ` · best ${done[p.id]}/${p.qs.length + 1}` : ""}`, () => read(p), "wide")),
    btn("⬅ Back", home)));
}
function read(p) {
  let i = 0, score = 0;
  const area = card();
  show(el("div", { className:"card passage" }, el("h2", { textContent:p.title }), ...p.text.map(t => el("p", { textContent:t }))), area);
  const next = () => { i++; ask(); area.scrollIntoView({ block:"nearest" }); };
  function ask() {
    const total = p.qs.length + 1, head = el("small", { textContent:`Question ${i + 1} of ${total}` });
    if (i < p.qs.length) {
      const [skill, q, right, ...wrong] = p.qs[i], msg = el("p", { role:"status" }), go = btn("Next ➜", next, "gold");
      go.hidden = true; let tried = false;
      const options = shuffled([right, ...wrong]).map(o => btn(o, e => {
        const ok = o === right;
        ok ? FX.right() : FX.wrong();
        if (!tried) { tried = true; LOG.answer("english", ok, `${p.title}: ${q}`, right); if (ok) score++; }
        e.target.className = "wide " + (ok ? "yes" : "no");
        msg.textContent = ok ? "Well done!" : "Not quite. Look back at the text and try again.";
        if (ok) { options.forEach(b => b.disabled = true); go.hidden = false; }
      }, "wide"));
      area.replaceChildren(head, el("small", { textContent:` · ${skill}` }), el("h2", { textContent:q }), ...options, msg, go);
    } else if (i === p.qs.length) {
      const [q, good] = p.write, extra = el("div");
      const peek = btn("I've written it. Show a good answer", () => {
        peek.hidden = true;
        const mark = ok => { LOG.answer("english", ok, `${p.title}: ${q}`, good); if (ok) score++; next(); };
        extra.replaceChildren(el("p", { textContent:`A good answer includes: ${good}` }), el("p", { textContent:"Compare it with yours. Did you get it?" }),
          btn("✅ Yes, I did", () => mark(true), "wide yes"), btn("🤔 Not yet", () => mark(false), "wide no"));
      }, "gold");
      area.replaceChildren(head, el("h2", { textContent:q }), el("p", { textContent:"✏️ Write your answer on paper in full sentences." }), peek, extra);
    } else {
      keep(t => t.read[p.id] = Math.max(score, t.read[p.id] || 0));
      const won = score >= total - 1;
      area.replaceChildren(el("h2", { textContent:`You scored ${score} out of ${total}` }),
        won ? reward() : el("p", { textContent:`Get ${total - 1} or more to win a creature. Have another go!` }),
        btn("📖 Another text", readingList, "gold"), " ", btn("🔁 Try this one again", () => read(p)));
    }
  }
  ask();
}
function say(text) {
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.lang = "en-GB"; u.rate = .85;
  speechSynthesis.speak(u);
}
// Words missed before come first, then words not practised recently.
function pickWords(n) {
  const t = saved(), all = DICTATION[YEAR];
  const missed = shuffled(all.filter(w => t.spell[w[0]])).slice(0, 4);
  const age = w => t.seen.indexOf(w[0]);
  const rest = shuffled(all.filter(w => !missed.includes(w))).sort((a, b) => age(a) - age(b));
  const list = shuffled([...missed, ...rest.slice(0, n - missed.length)]);
  keep(t => t.seen = [...t.seen.filter(w => !list.some(l => l[0] === w)), ...list.map(l => l[0])]);
  return list;
}
function spelling() {
  const list = pickWords(10);
  let i = 0;
  const speak = () => say(`${list[i][0]}. ${list[i][1]} ${list[i][0]}.`);
  function word(autoplay) {
    const [w, sentence] = list[i], blank = sentence.replace(new RegExp(w, "i"), "_____");
    const peek = el("p", { role:"status" });
    show(card(el("small", { textContent:`Word ${i + 1} of ${list.length}` }), el("h2", { textContent:`✏️ Write number ${i + 1} on your paper` }),
      el("p", { textContent:blank }),
      btn("🔊 Say it again", speak, "gold"), " ",
      btn(i < list.length - 1 ? "Next word ➜" : "Pens down ➜", () => { i++; if (i < list.length) word(true); else check(); }),
      el("p", {}, el("small", { textContent:"No sound? A grown-up can read it out: " }), btn("Show the word for 3 seconds", () => { peek.textContent = w; setTimeout(() => peek.textContent = "", 3000); })), peek,
      btn("⬅ Stop", home)));
    if (autoplay) speak();
  }
  function check() {
    speechSynthesis?.cancel();
    const marks = list.map(() => null), finish = btn("Finish ➜", done, "gold");
    finish.disabled = true;
    const rows = list.map(([w], n) => {
      const yes = btn("✅", () => mark(true)), no = btn("❌", () => mark(false));
      yes.ariaLabel = `I spelt ${w} correctly`; no.ariaLabel = `I need to practise ${w}`;
      function mark(ok) { marks[n] = ok; yes.ariaPressed = String(ok); no.ariaPressed = String(!ok); finish.disabled = marks.includes(null); }
      return el("div", { className:"row" }, `${n + 1}.`, el("b", { textContent:w }), yes, no);
    });
    show(card(el("h2", { textContent:"Check your spellings" }), el("p", { textContent:"Check letter by letter. Tap ✅ or ❌ for each one." }), ...rows, finish));
    function done() {
      list.forEach(([w, s], n) => LOG.answer("spell", marks[n], `Spell on paper: ${s.replace(new RegExp(w, "i"), "_____")}`, w));
      keep(t => list.forEach(([w], n) => { if (marks[n]) delete t.spell[w]; else t.spell[w] = 1; }));
      const score = marks.filter(Boolean).length, wrong = list.filter((_, n) => !marks[n]).map(l => l[0]);
      show(card(el("h2", { textContent:`You scored ${score} out of ${list.length}` }),
        wrong.length ? el("p", { textContent:`To practise, write out three times: ${wrong.join(", ")}. They'll come back next time.` }) : el("p", { textContent:"Every one correct!" }),
        score >= 8 ? reward() : el("p", { textContent:"Get 8 or more to win a creature." }),
        btn("✏️ Ten more", spelling, "gold"), " ", btn("⬅ Back", home)));
    }
  }
  show(card(el("h2", { textContent:"Get ready" }), el("p", { textContent:"Take a pencil and paper, and write the numbers 1 to 10 down the side. Turn the sound up." }),
    btn("▶ Start", () => word(true), "gold"), " ", btn("⬅ Back", home)));
}
function writing() {
  const n = saved().writing % WRITING[YEAR].length, [task, checks] = WRITING[YEAR][n];
  const ticked = new Set(), done = btn("I've finished ➜", () => {
    keep(t => t.writing++);
    show(card(el("h2", { textContent:"Brilliant writing!" }), el("p", { textContent:"Show it to a grown-up and read it aloud together." }), reward(),
      btn("📝 Another challenge", writing, "gold"), " ", btn("⬅ Back", home)));
  }, "gold");
  done.disabled = true;
  show(card(el("h2", { textContent:task }), el("p", { textContent:"✏️ Write it neatly on paper. Then check your work and tap each one you have done." }),
    ...checks.map(c => btn(c, e => { e.target.ariaPressed = "true"; ticked.add(c); done.disabled = ticked.size < checks.length; }, "wide")),
    done, " ", btn("🔀 Different one", () => { keep(t => t.writing++); writing(); }), " ", btn("⬅ Back", home)));
}
function printSheet() {
  const sheet = document.getElementById("sheet"), t = saved();
  const p = PASSAGES[YEAR].find(p => t.read[p.id] == null) || PASSAGES[YEAR][0];
  const [task, checks] = WRITING[YEAR][t.writing % WRITING[YEAR].length];
  const lines = n => Array.from({ length:n }, () => el("div", { className:"line" }));
  sheet.replaceChildren(el("h1", { textContent:"My practice sheet" }), el("p", { textContent:"Name: ____________________     Date: ______________" }),
    el("h2", { textContent:"Spellings" }), el("ol", {}, ...Array.from({ length:10 }, () => el("li"))),
    el("h2", { textContent:`Reading: ${p.title}` }), el("p", { textContent:p.write[0] }), ...lines(4),
    el("h2", { textContent:"Writing challenge" }), el("p", { textContent:task }), ...lines(6), el("p", { textContent:`Check: ☐ ${checks.join("   ☐ ")}` }));
  window.print();
}
home();
