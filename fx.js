// Sounds and star bursts shared by all the games. No files to download.
const FX = (() => {
  let ctx = null, muted = false;
  try { muted = localStorage.getItem("fx-muted") === "1"; } catch {}
  function tone(f, at, len, type="triangle") {
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at;
    o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len);
  }
  function play(notes, step, len, type) {
    if (muted) return;
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); notes.forEach((f,i) => tone(f, i*step, len, type)); } catch {}
  }
  function burst(n) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (let i=0;i<n;i++) {
      const s = document.createElement("div"); s.textContent = ["⭐","🌟","✨","🎉"][i%4];
      s.style.cssText = "position:fixed;left:50%;top:45%;font-size:" + (18+Math.random()*26) + "px;pointer-events:none;z-index:999";
      document.body.appendChild(s);
      const a = Math.random()*6.28, d = 120 + Math.random()*260;
      s.animate([{transform:"translate(-50%,-50%) scale(.3)",opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) rotate(${Math.random()*360}deg) scale(1.3)`,opacity:0}], {duration:900+Math.random()*700, easing:"cubic-bezier(.2,.7,.3,1)"}).onfinish = () => s.remove();
    }
  }
  addEventListener("DOMContentLoaded", () => {
    const b = document.createElement("button");
    const label = () => { b.textContent = muted ? "🔇" : "🔊"; b.setAttribute("aria-label", muted ? "Turn sounds on" : "Turn sounds off"); };
    b.style.cssText = "position:fixed;right:10px;bottom:10px;z-index:1000;font-size:22px;border:0;border-radius:50%;width:46px;height:46px;background:#fff;cursor:pointer";
    b.onclick = () => { muted = !muted; try { localStorage.setItem("fx-muted", muted ? "1" : "0"); } catch {} label(); };
    label(); document.body.appendChild(b);
    const p = document.querySelector("[data-bonus]");
    if (p) {
      const d = document.createElement("details"), s = document.createElement("summary");
      d.style.cssText = "max-width:640px;margin:8px auto;background:#fff;color:#16213f;border-radius:12px;padding:8px 12px";
      s.textContent = "ℹ️ " + p.dataset.bonus; s.title = p.dataset.skills; s.style.cursor = "pointer";
      d.append(s, p.dataset.skills); p.replaceWith(d);
    }
  });
  // Deals the right answer to each position in turn (in a random order), so it can't bunch at the top.
  const mix = a => { for (let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
  function place(options) {
    const [right, ...wrong] = options, n = options.length, key = "answer-spot-" + n;
    let bag = [];
    try { bag = JSON.parse(localStorage.getItem(key)) || []; } catch {}
    if (!bag.length) bag = mix([...Array(n).keys()]);
    const at = bag.pop();
    try { localStorage.setItem(key, JSON.stringify(bag)); } catch {}
    const out = mix(wrong); out.splice(at, 0, right); return out;
  }
  return {
    place,
    right() { play([660, 990], .09, .18); },
    wrong() { play([300, 240], .12, .2, "sine"); },
    win() { play([523, 659, 784, 1047, 784, 1047], .11, .3); burst(40); }
  };
})();
