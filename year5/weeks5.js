// Year 5 sets, following the school's published Year 5 history, geography and science topics.
// Same shape as the Year 2 weeks in weeks.js. Format: [question, right answer, wrong, wrong]

// ---- maths (levels: Explorer, Adventurer, Champion) ----
(() => {
  const near = (n, step) => [n + step, n - step > 0 ? n - step : n + 2 * step];
  const q = (text, right, step = 1) => mc(text, right, ...near(right, step));
  const fmt = n => n.toLocaleString("en-GB");
  Object.assign(GEN, {
    y5value() { const n = R(L(10000,100000,1000000), L(99999,999999,9999999)), s = String(n), i = R(0, 2), d = +s[i], v = d * 10 ** (s.length - 1 - i);
      return d === 0 ? GEN.y5value() : mc(`In ${fmt(n)}, what is the value of the digit ${d} shown ${["first","second","third"][i]} from the left?`, fmt(v), fmt(v / 10), fmt(v * 10)); },
    y5round() { const to = P(L([10,100], [100,1000,10000], [1000,10000,100000])), n = R(to + 1, to * L(9,30,60)); if (n % to === 0) return GEN.y5round(); const a = Math.round(n / to) * to;
      return mc(`Round ${fmt(n)} to the nearest ${fmt(to)}.`, fmt(a), fmt(a + to), fmt(Math.abs(a - to))); },
    y5add() { const lo = L(1000,10000,100000), a = R(lo, lo * 9), b = R(lo, lo * 9); if (R(0,1)) return q(`${a} + ${b} = ?`, a + b, L(100,1000,10000)); const hi = Math.max(a,b), sm = Math.min(a,b); return q(`${hi} - ${sm} = ?`, hi - sm, L(100,1000,10000)); },
    y5mult() { const a = R(L(12,115,1015), L(48,485,4850)), b = R(L(3,12,23), L(9,29,68)); return q(`${a} × ${b} = ?`, a * b, a); },
    y5div() { const d = R(L(3,4,6), L(6,9,12)), a = R(L(12,108,1040), L(48,480,2400)); return q(`${a * d} ÷ ${d} = ?`, a, 10); },
    y5powers() { const p = P([10,100,1000]), n = R(L(3,4,101), L(99,999,9999)) / L(1,10,100); const times = R(0,1), a = +(times ? n * p : n / p).toFixed(5);
      return mc(`${n} ${times ? "×" : "÷"} ${p} = ?`, a, +(a * 10).toFixed(5), +(a / 10).toFixed(6)); },
    y5square() { const n = R(2, L(5,10,12)), cube = LV > 0 && R(0,1) && n <= 10; return cube ? q(`What is ${n} cubed?`, n ** 3, n) : q(`What is ${n} squared?`, n * n, n); },
    y5factor() { const g = P(L([2,3,4,5], [4,6,8,9], [12,14,15,18])), [x,y] = P([[2,3],[3,4],[3,5],[4,5]]); return q(`What is the highest common factor of ${g*x} and ${g*y}?`, g); },
    y5prime() { const p = P(L([2,3,5,7,11,13], [17,19,23,29,31,37], [53,59,61,67,71,73,79,83,89,97])), c = P(L([[4,6],[8,9],[10,12]], [[21,27],[33,39],[25,35]], [[51,57],[87,91],[63,77]]));
      return mc("Which number is prime?", p, ...c); },
    y5equiv() { const [a,b] = P([[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5]]), k = R(2, L(3,6,12)); return q(`${a}/${b} = ?/${b*k}\nWhat is the missing number?`, a * k); },
    y5frac() { const b = P(L([4,5,6], [6,8,10,12], [12,15,16,20])), x = R(1, b-2), y = R(1, b-1-x); if (LV === 0) return mc(`${x}/${b} + ${y}/${b} = ?`, `${x+y}/${b}`, `${x+y}/${2*b}`, `${x+y+1}/${b}`);
      const n = R(L(2,3,6), L(4,9,15)) * b, k = R(1, b-1); return q(`What is ${k}/${b} of ${n}?`, n / b * k, n / b); },
    y5percent() { const pc = P(L([50,10], [10,20,25,50,75], [15,35,45,65,85])), n = R(L(2,3,6), L(10,20,40)) * 20; return q(`What is ${pc}% of ${n}?`, n * pc / 100, 5); },
    y5decimal() { const a = R(L(11,101,1001), L(89,899,8999)), b = R(L(11,101,1001), L(89,899,8999)), d = L(10,100,1000); const t = (a+b)/d;
      return mc(`${a/d} + ${b/d} = ?`, +t.toFixed(3), +(t + 1).toFixed(3), +(t + 1/d).toFixed(3)); },
    y5convert() { const [big,small,f] = P([["km","m",1000],["m","cm",100],["kg","g",1000],["litres","ml",1000]]), n = R(L(2,12,105), L(9,95,995)) / L(1,10,100);
      return mc(`How many ${small} are in ${n} ${big}?`, +(n*f).toFixed(2), +(n*f*10).toFixed(2), +(n*f/10).toFixed(2)); },
    y5area() { const a = R(L(3,6,13), L(9,18,35)), b = R(L(2,4,11), L(8,15,26)); return R(0,1) ? q(`A rectangle is ${a} m by ${b} m.\nWhat is its area in square metres?`, a*b, a) : q(`A rectangle is ${a} m by ${b} m.\nWhat is its perimeter in metres?`, 2*(a+b), 2); },
    y5angle() { if (LV === 0) { const a = R(2,16)*10; return q(`Two angles make a straight line. One is ${a}°.\nHow many degrees is the other?`, 180 - a, 10); }
      const a = R(40,160), b = R(35,150); return LV === 2 ? q(`Three angles meet at a point and make a full turn. Two are ${a}° and ${b}°.\nHow many degrees is the third?`, 360 - a - b, 10) : q(`Two angles make a straight line. One is ${a}°.\nHow many degrees is the other?`, 180 - a, 10); },
    y5time() { const h = R(1,9), m = P(L([0,30], [10,15,20,40,45], [23,37,48,52])), d = R(L(1,3,7), L(3,9,19)) * L(30,15,11); const t = h*60 + m + d, f = x => `${Math.floor(x/60)}:${String(x%60).padStart(2,"0")}`;
      return mc(`A film starts at ${f(h*60+m)} and lasts ${d} minutes.\nWhat time does it end?`, f(t), f(t+10), f(t-15)); },
    y5negative() { const a = R(1, L(5,9,30)), b = R(a+1, a + L(5,12,45)); return mc(`The temperature is ${a}°C. It falls by ${b} degrees.\nWhat is the temperature now?`, `${a-b}°C`, `${b-a}°C`, `${a-b-1}°C`); }
  });
})();

// ---- spelling and grammar, in three tiers ----
const sp = (right, a, b) => ["Which word is spelt correctly?", right, a, b];
const SPELL5 = [
  [ sp("island","iland","isalnd"), sp("length","lenght","lenth"), sp("strength","strenght","strenth"), sp("special","speshal","specail"), sp("usually","usualy","ushually"), sp("certain","certin","sertain"), sp("thorough","thorogh","thurough"), sp("caught","cought","caut"), sp("favourite","favrite","favouright"), sp("separate","seperate","sepparate") ],
  [ sp("necessary","neccessary","necesary"), sp("government","goverment","governmant"), sp("environment","enviroment","environmant"), sp("temperature","temperture","temprature"), sp("immediately","immediatly","imediately"), sp("neighbour","nieghbour","neighber"), sp("definite","definate","defanite"), sp("available","availible","avaliable"), sp("community","comunity","communitty"), sp("language","langauge","languge"), sp("muscle","mussle","muscel"), sp("bicycle","bycicle","bicicle") ],
  [ sp("accommodate","accomodate","acommodate"), sp("embarrass","embarass","embarras"), sp("rhythm","rythm","rhythym"), sp("conscience","concience","consience"), sp("parliament","parliment","parlament"), sp("privilege","priviledge","privelege"), sp("queue","que","queu"), sp("mischievous","mischievious","mischevous"), sp("yacht","yaght","yatch"), sp("sufficient","sufficiant","suficient"), sp("recommend","reccommend","recomend"), sp("marvellous","marvellos","marvellus") ]
];
const ENGLISH5 = [
  [ ["Which word is a modal verb?","might","jump","quickly"], ["Choose the word to start the relative clause.\nThe boy ___ lives next door has a kite.","who","which","where"], ["Which word is an adverb?","carefully","careful","care"],
    ["Which sentence uses a capital letter correctly?","We visit York on Friday.","We visit york on Friday.","we visit York on Friday."], ["Which means the same as 'enormous'?","huge","tiny","narrow"], ["Which is the opposite of 'ancient'?","modern","old","dusty"],
    ["Choose the correct word.\nThe dogs wagged ___ tails.","their","there","they're"], ["Choose the correct word.\n___ going to be sunny.","It's","Its","Its'"], ["Which sentence has a fronted adverbial?","After lunch, we played rounders.","We played rounders after lunch.","We played rounders."], ["Which prefix means 'again'?","re","un","dis"] ],
  [ ["Which sentence has a relative clause?","The river, which was deep, flowed fast.","The deep river flowed fast.","The river was deep and fast."], ["Which shows the MOST certainty?","must","might","could"],
    ["Where do the commas go?","My uncle, a keen cyclist, rode home.","My uncle a keen, cyclist rode home.","My, uncle a keen cyclist rode, home."], ["Which sentence uses brackets correctly?","Ben Nevis (in Scotland) is very high.","Ben (Nevis in Scotland) is very high.","(Ben Nevis) in Scotland is very high."],
    ["Which word links ideas by showing a contrast?","however","therefore","furthermore"], ["Which is a synonym for 'reluctant'?","unwilling","eager","certain"], ["Choose the correct word.\nPlease ___ your seat belt.","fasten","fastern","fassen"],
    ["Which suffix turns 'length' into a verb?","en","ness","ful"], ["Which sentence is in the past perfect?","She had finished her race.","She finishes her race.","She will finish her race."], ["Which needs a hyphen to make sense?","a man-eating shark","a tall man","a hungry shark"],
    ["Choose the correct word.\nThe weather will ___ the match.","affect","effect","affekt"], ["Which is an expanded noun phrase?","the old stone bridge over the river","ran over the bridge","very slowly indeed"] ],
  [ ["Which sentence is in the passive voice?","The castle was built by the Normans.","The Normans built the castle.","The Normans were busy."], ["Which sentence uses a semicolon correctly?","The tide rose; the beach vanished.","The tide; rose the beach vanished.","The tide rose the; beach vanished."],
    ["Which sentence uses a colon correctly?","Bring three things: boots, a map and water.","Bring: three things boots, a map and water.","Bring three things boots: a map and water."], ["Which is the subjunctive form?","If I were taller, I would reach it.","If I was taller, I would reach it.","If I am taller, I will reach it."],
    ["In 'Tom gave the ball to Ali', what is 'the ball'?","the object","the subject","the verb"], ["Which is the most formal?","We request your assistance.","Can you give us a hand?","Help us out, will you?"],
    ["Which sentence uses dashes correctly?","The winner – a Year 5 pupil – cheered.","The winner a – Year 5 pupil – cheered.","The – winner a Year 5 pupil – cheered."], ["Which word is a determiner?","several","swiftly","because"],
    ["Which word is an antonym of 'generous'?","mean","kind","lavish"], ["Choose the correct word.\nI need to ___ my spellings.","practise","practice","practis"] ]
];

// ---- topics ----
const WEEKS5 = (() => {
  // Explorer draws on the first two tiers, Champion on the last two.
  const tier = pool => (LV === 0 ? pool[0] : LV === 2 ? [...pool[2], ...pool[1].slice(0, 4)] : [...pool[1], ...pool[0].slice(0, 3)]);
  const set = (id, term, label, theme, skills, maths, explore) => ({ id, term, label, theme, icon:"🏅", prize:"a new creature", skills, maths, explore,
    get spell() { return tier(SPELL5); }, get english() { return tier(ENGLISH5); } });
  return [
    set("y5a","Terms 1 and 2","Set 1","Anglo-Saxons",["Place value and rounding","Year 5 and 6 spellings","Grammar and punctuation","History: Anglo-Saxons"],["y5value","y5round","y5add","y5negative","y5powers"],[
      ["Where did many of the Anglo-Saxons come from?","what is now Germany and Denmark","Egypt","Greece"], ["Which empire's army left Britain before the Anglo-Saxons settled?","the Roman Empire","the Aztec Empire","the Persian Empire"],
      ["What is the famous ship burial found in Suffolk?","Sutton Hoo","Stonehenge","Skara Brae"], ["What did many Anglo-Saxon houses have on top?","a thatched roof","a slate roof","a glass roof"],
      ["What were Anglo-Saxon letters called?","runes","hieroglyphs","emojis"], ["Which long poem tells of a hero who fights Grendel?","Beowulf","The Odyssey","Robin Hood"],
      ["Which day of the week is named after the god Woden?","Wednesday","Monday","Saturday"], ["Which was an Anglo-Saxon kingdom?","Mercia","Sparta","Carthage"],
      ["Who was sent from Rome in 597 to spread Christianity in Kent?","Augustine","Julius Caesar","Guy Fawkes"], ["What does a place name ending in 'ton' often mean?","farm or village","mountain","battle"],
      ["Which king of Wessex was known as 'the Great'?","Alfred","Harold","Edward"], ["Who studies objects dug from the ground to learn about the past?","an archaeologist","an astronomer","a meteorologist"] ]),
    set("y5b","Terms 1 and 2","Set 2","Rivers and materials",["Multiplying and dividing","Factors, primes and squares","Geography: rivers","Science: properties and changes of materials"],["y5mult","y5div","y5factor","y5prime","y5square"],[
      ["Where a river begins is called its...","source","mouth","delta"], ["Where a river meets the sea is called its...","mouth","source","spring"], ["A bend in a river is called a...","meander","summit","dune"],
      ["A smaller river that joins a bigger one is a...","tributary","estuary","reservoir"], ["What is the longest river in the UK?","the Severn","the Thames","the Avon"], ["Water turning into water vapour is called...","evaporation","condensation","freezing"],
      ["Which change can be reversed?","melting chocolate","burning paper","baking a cake"], ["How can you get salt back from salty water?","let the water evaporate","use a magnet","use a sieve"],
      ["How would you separate sand from water?","filtering","melting","magnetism"], ["A material that lets heat pass through easily is a thermal...","conductor","insulator","solvent"], ["Sugar that disappears into water has...","dissolved","melted","evaporated"],
      ["The liquid that something dissolves in is called the...","solvent","solute","filter"] ]),
    set("y5c","Terms 3 and 4","Set 3","Vikings and mountains",["Fractions","Percentages","History: Vikings","Geography: mountains"],["y5equiv","y5frac","y5percent","y5decimal"],[
      ["Where did the Vikings sail from?","Scandinavia","North Africa","South America"], ["What was a Viking warship called?","a longship","a galleon","a submarine"], ["What did the Vikings call the city of York?","Jorvik","Londinium","Camelot"],
      ["Which island monastery did Vikings raid in 793?","Lindisfarne","the Isle of Man","the Isle of Wight"], ["What was the part of England ruled by Viking law called?","the Danelaw","the Roman Wall","the Commonwealth"], ["Who was a Viking god of thunder?","Thor","Zeus","Ra"],
      ["What is the highest mountain in the UK?","Ben Nevis","Scafell Pike","Snowdon"], ["In which range is Mount Everest?","the Himalayas","the Alps","the Andes"], ["How do fold mountains form?","Earth's plates push together","rivers pile up rocks","wind builds up sand"],
      ["The very top of a mountain is called the...","summit","source","foothill"], ["As you climb higher up a mountain, it usually gets...","colder","warmer","more crowded"], ["Which long mountain range runs down South America?","the Andes","the Rockies","the Pennines"] ]),
    set("y5d","Terms 3 and 4","Set 4","Space and forces",["Measures and conversions","Time","Science: Earth and space","Science: forces"],["y5convert","y5time","y5decimal","y5powers"],[
      ["What is at the centre of our solar system?","the Sun","the Earth","the Moon"], ["How long does Earth take to orbit the Sun?","about 365 days","about 24 hours","about 28 days"], ["Why do we have day and night?","Earth spins on its axis","the Sun orbits Earth","the Moon blocks the Sun"],
      ["Which is the largest planet?","Jupiter","Saturn","Earth"], ["Which planet is closest to the Sun?","Mercury","Venus","Mars"], ["About how long does the Moon take to orbit Earth?","a month","a day","a year"],
      ["Which force pulls objects towards Earth?","gravity","friction","upthrust"], ["Which force slows things moving through air?","air resistance","magnetism","upthrust"], ["Which force pushes up on a floating boat?","upthrust","friction","gravity"],
      ["What unit is force measured in?","newtons","litres","degrees"], ["Which lets a small force lift a heavy load?","a lever","a mirror","a filter"], ["Friction happens when surfaces...","rub against each other","are far apart","give out light"] ]),
    set("y5e","Terms 5 and 6","Set 5","Normans and castles",["Area and perimeter","Angles","History: the Normans","Geography: National Parks"],["y5area","y5angle","y5mult","y5percent"],[
      ["Which year was the Battle of Hastings?","1066","1666","1966"], ["Who led the Normans to victory at Hastings?","William of Normandy","Harold Godwinson","King Alfred"], ["Which English king was defeated at Hastings?","Harold","Henry VIII","Arthur"],
      ["What long embroidery tells the story of the conquest?","the Bayeux Tapestry","the Magna Carta","the Sutton Hoo helmet"], ["The Normans came from a region in which modern country?","France","Spain","Italy"], ["What was the great survey of England ordered by William?","the Domesday Book","the Red Book","the Highway Code"],
      ["In a motte and bailey castle, what is the motte?","a mound of earth","a moat of water","a wooden gate"], ["Which was England's first National Park area, named in 1951?","the Peak District","Hyde Park","Sherwood Forest"],
      ["Which National Park has lakes such as Windermere?","the Lake District","Dartmoor","the South Downs"], ["Which National Park in Wales now often goes by the name Eryri?","Snowdonia","Exmoor","the Broads"], ["Which park in south-west England is known for wild ponies and granite tors?","Dartmoor","the Broads","the New Forest"],
      ["Why do National Parks exist?","to protect landscapes and let people enjoy them","to build more motorways","to keep everyone out"] ]),
    set("y5f","Terms 5 and 6","Set 6","Living things and our bodies",["Mixed calculations","Science: habitats and life cycles","Science: animals including humans"],["y5add","y5div","y5square","y5frac","y5time"],[
      ["Which animal goes through metamorphosis?","a frog","a horse","a rabbit"], ["What is the young of a butterfly called before the chrysalis?","a caterpillar","a tadpole","a nymph"], ["Moving pollen from one flower to another is called...","pollination","germination","evaporation"],
      ["When a seed starts to grow, it is called...","germination","pollination","migration"], ["Which group feeds its babies on milk?","mammals","reptiles","insects"], ["Which of these is a mammal that lays eggs?","a platypus","a penguin","a turtle"],
      ["Which part of the body pumps blood?","the heart","the lungs","the stomach"], ["The time a baby spends growing inside its mother is called...","gestation","puberty","hibernation"], ["The time when a child's body changes into an adult's is...","puberty","germination","digestion"],
      ["Which gas do humans need to breathe in?","oxygen","carbon dioxide","helium"], ["An animal's natural home is its...","habitat","orbit","diet"], ["Making a new plant from a cutting is what kind of reproduction?","asexual","mineral","magnetic"] ]) ];
})();
if (PLAYER.year === 5) WEEKS.splice(0, WEEKS.length, ...WEEKS5);
