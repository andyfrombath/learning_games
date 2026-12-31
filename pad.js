// A scratch pad for working out. PAD.mount(element) puts a button (and the pad, if it is on) after that element.
const PAD = (() => {
  const style = document.createElement("style");
  style.textContent = `.pad-wrap{margin:8px 0;text-align:center}
.pad-wrap button{font:600 15px system-ui,sans-serif;border:2px solid #c9d3ee;background:#fff;color:#16213f;border-radius:12px;padding:8px 14px;margin:3px;cursor:pointer;width:auto;display:inline-block;min-height:0}
.pad-wrap canvas{display:block;width:100%;height:220px;border-radius:12px;background:#fffdf4 linear-gradient(#0000 27px,#dbe4f5 28px) 0 0/100% 28px;touch-action:none;cursor:crosshair;border:2px solid #c9d3ee;box-sizing:border-box}`;
  document.head.append(style);
  let on = Store.get("pad", false);
  function mount(after) {
    const wrap = document.createElement("div"); wrap.className = "pad-wrap";
    const toggle = document.createElement("button"), clear = document.createElement("button"), sheet = document.createElement("canvas");
    toggle.type = clear.type = "button"; clear.textContent = "🧽 Clear"; sheet.setAttribute("aria-label", "Scratch pad for working out");
    wrap.append(toggle, clear, sheet); after.after(wrap);
    const ink = sheet.getContext("2d"); let last = null;
    function size() {
      const r = sheet.getBoundingClientRect(), k = window.devicePixelRatio || 1; if (!r.width) return;
      sheet.width = r.width * k; sheet.height = r.height * k; ink.scale(k, k); ink.lineWidth = 3; ink.lineCap = ink.lineJoin = "round"; ink.strokeStyle = ink.fillStyle = "#16213f";
    }
    function show() { toggle.textContent = on ? "✏️ Hide scratch pad" : "✏️ Scratch pad"; toggle.setAttribute("aria-pressed", on); sheet.style.display = on ? "block" : "none"; clear.style.display = on ? "" : "none"; if (on) size(); }
    const at = e => { const r = sheet.getBoundingClientRect(); return [(e.clientX - r.left) * (sheet.clientWidth / r.width), (e.clientY - r.top) * (sheet.clientHeight / r.height)]; };
    sheet.onpointerdown = e => { e.preventDefault(); try { sheet.setPointerCapture(e.pointerId); } catch {} last = at(e); ink.beginPath(); ink.arc(...last, 1.5, 0, 7); ink.fill(); };
    sheet.onpointermove = e => { if (!last) return; const p = at(e); ink.beginPath(); ink.moveTo(...last); ink.lineTo(...p); ink.stroke(); last = p; };
    sheet.onpointerup = sheet.onpointercancel = () => { last = null; };
    toggle.onclick = () => { on = !on; Store.set("pad", on); show(); };
    clear.onclick = size;
    show();
  }
  return { mount };
})();
