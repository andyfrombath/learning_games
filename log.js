// Keeps a record of practice for the "For grown-ups" page. It stays in this browser; nothing is sent anywhere.
const LOG = (() => {
  const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
  const GAMES = { adventure:"Adventures", weekly:"Weekly Quest", sports:"Sports Star Academy", "animal-rescue":"Animal Rescue", "robot-penguin":"Robot Penguin Island", training:"SATs Training" };
  const game = GAMES[location.pathname.split("/").pop().replace(".html", "")];
  const read = prefix => PL.read(prefix + "log", { days:{}, missed:[] });
  function change(fn) {
    if (!PL.me) return;
    const log = read(PLAYER.prefix), day = log.days[today()] || (log.days[today()] = { sec:0, s:{}, g:{} });
    fn(log, day);
    Object.keys(log.days).sort().slice(0, -400).forEach(k => delete log.days[k]);
    PL.write(PLAYER.prefix + "log", log);
  }
  // Call once per question, with whether the first try was right.
  function answer(subject, ok, question, right) {
    change((log, day) => {
      const t = day.s[subject] || (day.s[subject] = [0, 0]); t[0]++; if (ok) t[1]++;
      const i = log.missed.findIndex(m => m.q === question && m.a === String(right));
      const m = i < 0 ? { q:question, a:String(right), s:subject, n:0 } : log.missed.splice(i, 1)[0];
      m.n += ok ? -1 : 1;
      if (m.n > 0) log.missed.unshift(m);
      log.missed.length = Math.min(log.missed.length, 60);
    });
  }
  // Active time: counts only while a game is on screen and was touched in the last minute.
  if (game) {
    let touched = 0;
    ["pointerdown", "keydown"].forEach(e => addEventListener(e, () => { touched = Date.now(); }, true));
    setInterval(() => {
      if (document.visibilityState === "visible" && Date.now() - touched < 60000) change((log, day) => { day.sec += 5; day.g[game] = (day.g[game] || 0) + 5; });
    }, 5000);
  }
  return { answer, read, today };
})();
