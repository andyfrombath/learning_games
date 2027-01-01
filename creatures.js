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
  const pick = t => { const left = CREATURES[t].filter(c=>!have.includes(c)); return left[Math.floor(Math.random()*left.length)]; };
  const c = pick(TIER(have.length+1)) || pick("common") || pick("rare") || pick("legend");
  if (c) Store.set("mystery", c);
  return c;
}
function awardCreature() {
  const c = mysteryCreature();
  if (c) Store.set("album", [...Store.get("album", []), c]);
  return c;
}
