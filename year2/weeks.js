// One entry per week. To add a week: copy an entry, then change the label, summary and questions.
// Question format: [question, right answer, wrong, wrong]
const R = (a,b) => a + Math.floor(Math.random()*(b-a+1));
const P = x => x[R(0,x.length-1)];
const mc = (q,right,w1,w2) => [q,String(right),String(w1),String(w2)];
const WORDS = ["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
const TENS = ["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
const say = n => n<20 ? WORDS[n] : TENS[Math.floor(n/10)] + (n%10 ? "-"+WORDS[n%10] : "");
let LV = 1; // 0 Explorer, 1 Adventurer, 2 Champion
const L = (a,b,c) => [a,b,c][LV];
const GEN = {
  place(){ const n=R(L(12,21,41),L(49,99,99)); if(n%11===0) return GEN.place(); const t=Math.floor(n/10),u=n%10;
    return P([mc(`How many tens are in ${n}?`,t,u,[t+1,t-1,t+2,t-2].find(x=>x>0&&x<10&&x!==u)), mc(`What is ${t} tens and ${u} ones?`,n,u*10+t,n+10>99?n-10:n+10)]); },
  compare(){ const a=R(10,L(50,99,99)); let b=LV===2&&R(0,1) ? (a%10*10+Math.floor(a/10))||a+1 : R(10,L(50,99,99)); if(a===b) b=a===99?98:a+1; const s=a>b?">":"<";
    return mc(`Which sign goes in the gap?\n${a} __ ${b}`,s,s===">"?"<":">","="); },
  words(){ const n=R(21,L(50,99,99)); return mc(`Which number is "${say(n)}"?`,n,n+10>99?n-10:n+10,n%10*10+Math.floor(n/10)===n?n-1:n%10*10+Math.floor(n/10)); },
  count(){ const s=P(L([2,10],[2,3,5,10],[3,4,5,10])), a = s===10 ? R(1,L(9,40,89)) : R(0,L(3,6,12))*s, seq=[a,a+s,a+2*s,a+3*s]; const g=R(1,3), ans=seq[g]; seq[g]="__";
    return mc(`Count in ${s}s. Fill the gap:\n${seq.join(",  ")}`,ans,ans+1,ans-1); },
  line(){ const n=P([10,30,50,70,90]); return mc(`A number line goes from 0 to 100.\nAn arrow is ${n===50?"exactly half way":n<50?"near the start":"near the end"}. Which number is the best estimate?`, n, n===50?5:100-n, n===50?95:n<50?99:1); },
  addsub(){ if(R(0,1)){ const a=R(L(10,21,26),L(30,60,69)),b=R(L(1,11,15),L(9,38,29)); return mc(`${a} + ${b} = ?`,a+b,a+b+10,a+b-1); }
    const a=R(L(12,45,51),L(29,99,99)),b=R(L(1,11,15),L(9,34,49)); return mc(`${a} - ${b} = ?`,a-b,a-b+10,a-b+1); },
  mental(){ const a=R(15,L(40,70,79)),b=P(L([1,2,10],[8,9,11,12,20],[9,11,19,21])); return R(0,1)||a<25 ? mc(`In your head: ${a} + ${b} = ?`,a+b,a+b+1,a+b-10) : mc(`In your head: ${a} - ${b} = ?`,a-b,a-b-1,a-b+10); },
  bonds(){ const t=P(L([10],[10,20,100],[20,50,100])); const a= t===100&&LV<2 ? R(1,9)*10 : R(1,t-1); return mc(`${a} + __ = ${t}`,t-a,t-a+1,t-a-1); },
  tables(){ const t=P(L([2,10],[2,3,5,10],[2,3,4,5,10])),n=R(2,L(6,12,12)); return R(0,1) ? mc(`${n} × ${t} = ?`,n*t,n*t+t,n*t-t) : mc(`${n*t} shared into groups of ${t}.\nHow many groups?`,n,n+1,n-1); },
  fraction(){ const d=P(L([2],[2,3,4],[3,4])), n=R(2,L(6,6,12))*d; return mc(`What is ${d===2?"half":d===3?"one third":"one quarter"} of ${n}?`,n/d,n/d+1,n/d-1); },
  money(){ const a=P([10,20,50]),b=P([2,5,10]); return P([mc(`You have a ${a}p coin and a ${b}p coin. How much?`,`${a+b}p`,`${a+b+5}p`,`${a+b-1}p`), mc(`A sticker costs ${a+b}p. You pay £1. How much change?`,`${100-a-b}p`,`${100-a-b+10}p`,`${100-a-b-5}p`)]); },
  clock(){ const h=R(1,11); return P([mc(`The long hand points to 3 and the short hand is just past ${h}.\nWhat time is it?`,`quarter past ${h}`,`quarter to ${h}`,`3 o'clock`), mc(`The long hand points to 9 and the short hand is nearly at ${h+1}.\nWhat time is it?`,`quarter to ${h+1}`,`quarter past ${h+1}`,`9 o'clock`), mc("How many minutes are in one hour?","60","100","30")]); }
};

const PUNCT = [
 ["Which sentence is written correctly?","My dog can jump.","my dog can jump.","My dog can jump"],
 ["Which mark ends a question?","?","!","."],
 ["Which sentence is an exclamation?","What a huge wave!","Is the wave huge?","The wave is big."],
 ["Which needs capital letters?","monday and london","apple and table","quickly and slowly"],
 ["Where do the commas go?","I saw a cat, a dog and a fox.","I, saw a cat a dog and a fox.","I saw, a cat a dog, and a fox."],
 ["Which word joins these?\nI wore a coat ___ it was cold.","because","but","or"]
];
const SPELL = (right,w1,w2) => ["Which word is spelt correctly?",right,w1,w2];

const WEEKS = [
 {id:"t1w3", term:"Term 1", label:"Week 3", theme:"Place value and Antarctica", icon:"🐧", prize:"Explorer penguin",
  skills:["Tens and ones in two-digit numbers","Comparing numbers with < > =","Numbers in words and figures","Sounds: air, ear, oi, ow, or, ur, ar, oo, nk","Tricky words; describing a character","Seven continents and Antarctica"],
  maths:["place","compare","words"],
  spell:[SPELL("could","cud","coud"),SPELL("should","shud","shoud"),SPELL("water","worter","watter"),SPELL("house","howse","hous"),SPELL("asked","askt","arsked"),SPELL("very","verry","vrey"),["Which word has the 'air' sound?","chair","cheer","char"],["Which word has the 'oi' sound?","coin","corn","cow"]],
  english:[["Which word describes a character?","grumpy","jump","table"],["'The giant had ___ hands.' Pick an adjective.","enormous","quickly","ran"],...PUNCT],
  explore:[["Where do penguins in this topic live?","Antarctica","a desert","a jungle"],["How many continents are there?","7","5","10"],["Antarctica is the ___ continent.","coldest","hottest","busiest"],["Which is a continent?","Africa","London","the Atlantic"],["What keeps a penguin warm?","blubber","sunglasses","leaves"],["Which is the white land at the bottom of the world?","Antarctica","Europe","Asia"]]},
 {id:"t1w4", term:"Term 1", label:"Week 4", theme:"Counting in steps and habitats", icon:"🦭", prize:"Splashy seal",
  skills:["Counting in 2s, 3s, 5s and 10s","Estimating on a number line","Sounds: ay, ir, oy, ou, ie, ue, ea","How penguins are adapted","Living, dead or never alive","What a habitat provides"],
  maths:["count","line","place"],
  spell:[SPELL("play","plai","pley"),SPELL("bird","brid","burd"),SPELL("toy","toi","touy"),SPELL("cloud","clowd","cloed"),SPELL("blue","bloo","bluw"),SPELL("beach","beache","beche"),SPELL("tie","tigh","tiy"),SPELL("girl","gril","gurl")],
  english:PUNCT,
  explore:[["A wooden chair is...","dead","living","never alive"],["A rock is...","never alive","dead","living"],["A seed is...","living","never alive","made of metal"],["A feather on the ground is...","dead","living","never alive"],["A habitat gives animals...","food, water and shelter","toys and games","homework"],["Why do penguins huddle?","to stay warm","to race","to fly"],["Penguins use their flippers to...","swim","climb trees","dig"]]},
 {id:"t1w5", term:"Term 1", label:"Week 5", theme:"Microhabitats and deserts", icon:"🐫", prize:"Desert camel",
  skills:["Number fluency practice","Talking about a story and predicting","Microhabitats","Hot and cold deserts","How animals adapt"],
  maths:["bonds","count","compare"],
  spell:[SPELL("because","becos","becuase"),SPELL("people","peeple","peopel"),SPELL("animal","aminal","animel"),SPELL("cold","coled","colde"),SPELL("every","evry","evrey"),SPELL("who","hoo","whu")],
  english:[["Sam packed a towel and a bucket. Where is he going?","the beach","to bed","school"],["Mia yawned and rubbed her eyes. How does she feel?","tired","angry","hungry"],["The sky went dark and drops began to fall. What happens next?","it rains","it gets sunny","it snows sand"],["Who is a story mostly about?","the main character","the title page","the page number"],["Tom grinned from ear to ear. He is...","happy","scared","sleepy"],["To predict means to...","say what might happen next","copy the words","close the book"]],
  explore:[["A microhabitat is a...","very small habitat","very big desert","kind of food"],["Which might live under a log?","woodlouse","shark","eagle"],["A desert is a place that is very...","dry","wet","busy"],["Can a desert be cold?","yes","no","only at school"],["A camel stores fat in its...","hump","ears","tail"],["Which animal suits a cold desert?","a furry animal","a tropical fish","a tree frog"]]},
 {id:"t1w6", term:"Term 1", label:"Week 6", theme:"Food chains", icon:"🦊", prize:"Clever fox",
  skills:["Quick recall of number facts","Joining handwriting","Food chains and energy","Animals adapting to survive","Reading and talking about books"],
  maths:["bonds","tables","place"],
  spell:[SPELL("plant","plarnt","plannt"),SPELL("eat","eet","ete"),SPELL("sun","sunn","suhn"),SPELL("grass","gras","grasse"),SPELL("friend","freind","frend"),SPELL("find","fynd","finde")],
  english:PUNCT,
  explore:[["A food chain usually starts with...","a plant","a lion","a rock"],["Plants get their energy from...","the Sun","the Moon","mud pies"],["In grass → rabbit → fox, who eats the rabbit?","fox","grass","nobody"],["An animal that eats only plants is a...","herbivore","carnivore","omnivore"],["An animal that eats meat is a...","carnivore","herbivore","plant"],["The arrow in a food chain means...","is eaten by","runs from","is bigger than"],["Animals that hunt other animals are...","predators","prey","seeds"]]},
 {id:"t1w7", term:"Term 1", label:"Week 7", theme:"Adding, subtracting and hot and cold places", icon:"🦁", prize:"Brave lion",
  skills:["Two-digit adding and subtracting","Number lines and tens-and-ones drawings","Writing character descriptions","Comparing Zambia and Antarctica","The Equator and climate"],
  maths:["addsub","addsub","bonds"],
  spell:[SPELL("hot","hott","hoat"),SPELL("after","arfter","aftre"),SPELL("beast","beest","beste"),SPELL("wanted","wantid","wontid"),SPELL("old","oald","oled"),SPELL("most","moast","moste")],
  english:[["Which is the best description?","The hairy beast had sharp, yellow teeth.","The beast.","Beast had teeth the."],["Which word is an adjective?","spiky","stomp","and"],["A 'Wanted' poster should tell you...","what the character looks like","how to bake","the times tables"],...PUNCT],
  explore:[["Zambia is in which continent?","Africa","Antarctica","Europe"],["Places near the Equator are usually...","hot","icy","dark all year"],["Which is far from the Equator?","Antarctica","Zambia","neither is"],["Which animal might you see in Zambia?","elephant","penguin","polar bear"],["Climate means...","the usual weather of a place","a kind of map","a type of animal"]]},
 {id:"t2w1", term:"Term 2", label:"Week 1", theme:"Powerful words and the history of flight", icon:"🎈", prize:"Hot-air balloon",
  skills:["Adding and subtracting to 100","Exciting adjectives and verbs","Spelling with ea, ee and y","History of flight and the Wright brothers"],
  maths:["addsub","addsub","place"],
  spell:[SPELL("dream","dreem","dreme"),SPELL("green","grean","grene"),SPELL("sheep","sheap","shepe"),SPELL("happy","happee","happey"),SPELL("sunny","sunney","sunnee"),SPELL("please","pleese","plese"),SPELL("three","threa","threy"),SPELL("lonely","lonley","loanly")],
  english:[["Which is a more powerful word than 'said'?","shouted","the","said it"],["Which is a more exciting word than 'went'?","zoomed","go","was"],["Pick the adjective: 'a gleaming robot'","gleaming","robot","a"],["Pick the verb: 'The cogs whirred loudly.'","whirred","cogs","loudly"],["Which describes a machine best?","a rumbling, clanking machine","a machine a","the machine is"],...PUNCT.slice(0,3)],
  explore:[["Who made the first powered aeroplane flight?","the Wright brothers","a penguin","Robin Hood"],["Which flew first?","hot-air balloon","aeroplane","space rocket"],["What fills a hot-air balloon?","hot air","water","sand"],["An aeroplane has ___ to lift it.","wings","roots","gills"],["A timeline puts events in...","time order","size order","colour order"]]},
 {id:"t2w3", term:"Term 2", label:"Week 3", theme:"Mental maths and reading detective", icon:"🦉", prize:"Wise owl",
  skills:["Adding and subtracting in your head","2, 3, 5 and 10 times tables","Understanding what you read","Finding evidence in a text","Year 2 tricky words"],
  maths:["mental","tables","tables"],
  spell:[SPELL("because","becaus","becose"),SPELL("children","childrun","childen"),SPELL("beautiful","butiful","beutiful"),SPELL("money","munny","monny"),SPELL("again","agen","agian"),SPELL("sure","shure","suer"),SPELL("parents","parunts","perants")],
  english:[["'Ben shivered and pulled his hat down.' How does Ben feel?","cold","hot","bored"],["'Ava ran to her mum, smiling, holding a gold cup.' What happened?","she won something","she lost her shoe","she went to sleep"],["'The puppy hid under the bed when the thunder crashed.' Why?","it was scared","it was hungry","it was playing chess"],["'Raj watered the seed every day.' What does Raj want?","it to grow","it to melt","it to fly"],["Evidence is...","words in the text that show your answer","a wild guess","the book cover only"],["'Lila tiptoed past the sleeping baby.' Why tiptoe?","to be quiet","to be tall","to be quick"]],
  explore:[["Who is in charge of a story's events?","the author","the reader's cat","the shelf"],["A non-fiction book gives you...","facts","only made-up tales","nothing"],["A contents page helps you...","find a part of the book","colour in","count words"],["The blurb is usually on the...","back cover","last word","spine only"],["A glossary tells you...","what words mean","who bought the book","the price of milk"]]},
 {id:"t2w5", term:"Term 2", label:"Week 5", theme:"Instructions and solar planes", icon:"🛩️", prize:"Solar plane",
  skills:["Writing instructions with bossy verbs","Partitioning into tens and ones","Comparing old and new aeroplanes","Shading to show light and dark"],
  maths:["addsub","mental","place"],
  spell:[SPELL("mix","mixs","micks"),SPELL("fold","foled","folde"),SPELL("build","bild","buld"),SPELL("first","frist","furst"),SPELL("finally","finaly","finelly"),SPELL("after","aftur","afta")],
  english:[["Which is a bossy (command) verb?","stir","spoon","sticky"],["Which is an instruction?","Cut out the shape.","The shape is red.","Do you like shapes?"],["Which word starts a list of steps?","First","Because","Finally"],["Why number the steps?","to show the order","to look pretty","to make it longer"],["Which comes last?","Finally","First","Next"],["Pick the best instruction.","Fold the paper in half.","Paper half folding is.","The paper."]],
  explore:[["The 1903 Wright Flyer had a wooden frame and ___ wings.","fabric","glass","paper"],["A solar plane gets energy from...","the Sun","coal","the wind only"],["The Wright Flyer used a ___ engine.","petrol","solar","clockwork"],["Where are a solar plane's panels?","on its wings","under its seats","in the clouds"],["A modern solar plane is made of...","light materials","heavy stone","chocolate"]]},
 {id:"t2w6", term:"Term 2", label:"Week 6", theme:"2D shapes and smooth reading", icon:"🦄", prize:"Sparkle unicorn",
  skills:["Sides and vertices of 2D shapes","Lines of symmetry","Reading with expression and punctuation","Year 2 tricky words","Joined handwriting"],
  maths:["shape2d"],
  spell:[SPELL("could","culd","cood"),SPELL("whole","hoal","wole"),SPELL("hour","howr","houer"),SPELL("sugar","shugar","suger"),SPELL("great","grait","graet"),SPELL("only","onley","olny")],
  english:PUNCT,
  explore:[["When you see ! you should read with...","excitement","a whisper only","no sound"],["At a full stop you...","pause","speed up","stop reading for ever"],["Speech marks show...","someone talking","a new page","a number"],["Reading it again helps you read more...","smoothly","slowly for ever","backwards"],["A question should sound...","like you are asking","like a robot","silent"]]},
 {id:"t2w7", term:"Term 2", label:"Week 7", theme:"2D and 3D shapes", icon:"🤖", prize:"Cube robot",
  skills:["Naming 2D and 3D shapes","Sides, vertices and symmetry","Faces, edges and vertices","Spotting shapes around you","Holiday diary writing"],
  maths:["shape2d","shape3d"],
  spell:[SPELL("circle","cirkle","sercle"),SPELL("square","sqare","squair"),SPELL("triangle","triangel","tryangle"),SPELL("sphere","sfere","spheer"),SPELL("holiday","holliday","holiady"),SPELL("special","speshal","speciel")],
  english:PUNCT,
  explore:[["A ball is shaped like a...","sphere","cube","cone"],["A tin of beans is a...","cylinder","sphere","pyramid"],["A dice is a...","cube","cone","cylinder"],["An ice cream cone is a...","cone","cuboid","sphere"],["A cereal box is a...","cuboid","sphere","cylinder"]]},
 {id:"p3", term:"Coming up (preview)", label:"Term 3", theme:"Flight and materials", icon:"✈️", prize:"Treasure turtle",
  skills:["Women who flew: history of flight", "Everyday materials and what they are used for","Multiplying and dividing by 2, 5 and 10","Coins and giving change","Spellings: words like want and walk","Comparing with -er and -est"],
  maths:["tables","money","tables"],
  spell:[SPELL("want","wannt","whant"),SPELL("walk","wark","wolk"),SPELL("warm","wharm","wahm"),SPELL("tallest","tallist","talest"),SPELL("father","fathur","fathar"),SPELL("half","harf","haf")],
  english:[["tall, taller, ...","tallest","most tall","tallerest"],["big + er =","bigger","biger","biggger"],["Which compares two things?","faster","fast","fastest"],["Which sea/see is right? 'I can ___ you.'","see","sea","cee"],["'The ___ is blue.'","sea","see","se"],["Which is the longest of three?","longest","longer","long"]],
  explore:[["Which material is waterproof?","plastic","paper","tissue"],["Glass is used for windows because it is...","see-through","soft","stretchy"],["Amelia Earhart is famous for...","flying planes","painting pictures","baking bread"],["Amy Johnson flew from England to...","Australia","the Moon","Antarctica"],["Which is a good material for a plane's body?","light, strong metal","chocolate","wet paper"],["Which material can you stretch?","rubber","brick","glass"],["'Altitude' means...","how high something is","how fast it is","how loud it is"]]},
 {id:"p4", term:"Coming up (preview)", label:"Term 4", theme:"Food journeys and staying safe online", icon:"🍎", prize:"Puzzle panda",
  skills:["Where food comes from and why it matters", "Staying safe online", "First steps in Scratch coding","Halves, thirds and quarters","Plurals: babies, teeth","The prefix un- and suffix -ly","Silent letters kn, gn and wr","Compound words"],
  maths:["fraction","fraction","tables"],
  spell:[SPELL("knee","nee","knea"),SPELL("write","rite it","wrighte"),SPELL("gnome","nome","gnoam"),SPELL("babies","babys","babyes"),SPELL("teeth","tooths","teeths"),SPELL("children","childs","childrens")],
  english:[["un + kind means...","not kind","very kind","kind again"],["quick + ly =","quickly","quickley","quicly"],["foot + ball =","football","footbal","foot-bowl"],["One city, two...","cities","citys","cityes"],["Which has a silent letter?","knock","kick","cook"],["rain + bow =","rainbow","rainbo","rane bow"]],
  explore:[["Where does milk come from?","a cow","a tree","a mine"],["Bread is mostly made from...","wheat","cotton","sand"],["Which of these grows on a tree?","an apple","a carrot","a potato"],["Bananas come to the UK by ship because they...","grow in hot countries","are made in factories","live in the sea"],["Someone online asks where you live. You should...","tell a trusted adult","type your address","send a photo of your house"],["Your password should be...","kept secret","shouted out","written on your bag"],["In Scratch, the blocks you join make a...","script","sandwich","shelf"]]},
 {id:"p5", term:"Coming up (preview)", label:"Term 5", theme:"London 1666 and faraway homes", icon:"🔥", prize:"Time rocket",
  skills:["The Great Fire of London", "Comparing Kampong Ayer, a water village in Brunei, with home","Quarter past and quarter to","Past tense: went, saw","Contractions: don't, can't","Doubling letters before -ing and -ed"],
  maths:["clock","addsub","mental"],
  spell:[SPELL("hopping","hopin","hoppin"),SPELL("clapped","claped","clappt"),SPELL("biggest","bigest","bigist"),SPELL("don't","do'nt","dont'"),SPELL("can't","ca'nt","cant'"),SPELL("didn't","did'nt","didnt'")],
  english:[["Today I go. Yesterday I...","went","goed","going"],["Today I see. Yesterday I...","saw","seed","sawed it"],["'do not' can be written...","don't","do'nt","dont"],["'I am' can be written...","I'm","Im'","I'am"],["run + ing =","running","runing","runeing"],["Which is in the past?","She jumped.","She jumps.","She will jump."]],
  explore:[["The Great Fire of London began in...","a bakery","a castle","a school"],["In which year was the Great Fire?","1666","1966","2016"],["The fire started in...","Pudding Lane","Penny Lane","Baker Street"],["Who wrote about the fire in a diary?","Samuel Pepys","Father Christmas","Neil Armstrong"],["Why did the fire spread quickly?","houses were wooden and close together","houses were made of ice","it was raining hard"],["Homes in Kampong Ayer are built...","on stilts over water","up in the clouds","under the sand"],["People in a water village often travel by...","boat","sledge","camel"]]},
 {id:"p6", term:"Coming up (preview)", label:"Term 6", theme:"Living things and space station", icon:"🛰️", prize:"Friendly dragon",
  skills:["What animals, humans and plants need", "The International Space Station","Suffixes -ful, -less, -ment, -ness","Apostrophes to show owning","Mixed number practice","Money, time and fractions"],
  maths:["money","clock","fraction","addsub","tables"],
  spell:[SPELL("helpful","helpfull","helpfl"),SPELL("careless","carelis","carelass"),SPELL("kindness","kindnes","kindniss"),SPELL("enjoyment","enjoiment","enjoymant"),SPELL("station","stashun","stasion"),SPELL("vision","vizhun","vission")],
  english:[["The bag that belongs to the girl:","the girl's bag","the girls bag","the girl bag's"],["care + ful =","careful","carefull","carful"],["'Without hope' is...","hopeless","hopeful","hopeness"],["sad + ness =","sadness","sadnes","saddness"],...PUNCT.slice(0,3)],
  explore:[["What do plants need to grow well?","water and light","salt and sand","darkness only"],["A baby frog is a...","tadpole","chick","cub"],["Humans need food, water and...","air","a TV","a car"],["A seed grows into a...","plant","stone","cloud"],["The International Space Station goes round...","the Earth","the Moon only","Mars"],["People who live on the space station are called...","astronauts","sailors","miners"],["Things float inside the space station because it is...","falling around the Earth","full of water","tied to a balloon"]]}
];
GEN.shape2d = () => P([["How many sides has a triangle?","3","4","5"],["How many vertices has a square?","4","3","6"],["How many sides has a pentagon?","5","6","4"],["How many sides has a hexagon?","6","8","5"],["How many lines of symmetry has a square?","4","2","1"],["How many vertices has a hexagon?","6","5","4"],["Which shape has no vertices?","circle","rectangle","triangle"],["How many lines of symmetry has a rectangle (not a square)?","2","4","0"],["A vertex is...","a corner","a straight edge","a curve"]]);
GEN.shape3d = () => P([["How many faces has a cube?","6","4","8"],["How many edges has a cube?","12","8","6"],["How many vertices has a cube?","8","6","12"],["Which shape can roll in every direction?","sphere","cube","cuboid"],["How many flat faces has a cylinder?","2","1","3"],["A square-based pyramid has how many faces?","5","4","6"]]);

// Wider versions of the small question makers, so rounds don't repeat.
(() => {
  const near = (n, d = 1) => [n + d, n - d > 0 ? n - d : n + 2 * d];
  const num = (q, n, d) => mc(q, n, ...near(n, d));
  const pickSide = [["triangle",3],["square",4],["rectangle",4],["pentagon",5],["hexagon",6],["octagon",8]];
  const solids = [["cube",6,12,8],["cuboid",6,12,8],["square-based pyramid",5,8,5],["triangular prism",5,9,6]];
  const thing = () => P(["stickers","marbles","shells","cards","buttons","acorns","beads","crayons"]);
  const child = () => P(["Ali","Mia","Zac","Ella","Sam","Priya","Jack","Lily"]);
  GEN.line = () => { const top = P(L([20],[20,50,100],[50,100])), at = P([0.25,0.5,0.75,0.1,0.9]), n = Math.round(top*at);
    const where = {0.25:"a quarter of the way along",0.5:"exactly half way",0.75:"three quarters of the way along",0.1:"very near the start",0.9:"very near the end"}[at];
    const others = [Math.round(top*(at < .5 ? at+.5 : at-.5)), at === .5 ? Math.round(top*.1) : Math.round(top*.5)];
    return mc(`A number line goes from 0 to ${top}.\nAn arrow is ${where}. Which number is the best estimate?`, n, ...others); };
  GEN.clock = () => { const h = R(1,11), next = h % 12 + 1, kind = R(0, L(3,5,6));
    if (kind === 0) return mc(`The long hand points to 12 and the short hand points to ${h}.\nWhat time is it?`, `${h} o'clock`, `${next} o'clock`, `half past ${h}`);
    if (kind === 1) return mc(`The long hand points to 6 and the short hand is half way between ${h} and ${next}.\nWhat time is it?`, `half past ${h}`, `half past ${next}`, `${h} o'clock`);
    if (kind === 2) return mc(`The long hand points to 3 and the short hand is just past ${h}.\nWhat time is it?`, `quarter past ${h}`, `quarter to ${h}`, `${h} o'clock`);
    if (kind === 3) return mc(`The long hand points to 9 and the short hand is nearly at ${next}.\nWhat time is it?`, `quarter to ${next}`, `quarter past ${next}`, `${next} o'clock`);
    if (kind === 4) return mc(`It is ${h} o'clock. What time will it be in ${2} hours?`, `${(h+1)%12+1} o'clock`, `${next} o'clock`, `${(h+2)%12+1} o'clock`);
    if (kind === 5) { const m = P([5,10,20,25]); return mc(`The long hand points to ${m/5}.\nHow many minutes past the hour is that?`, m, m/5, m+5); }
    return mc(`It is half past ${h}. What time will it be in 30 minutes?`, `${next} o'clock`, `${h} o'clock`, `half past ${next}`); };
  GEN.money = () => { const k = R(0,4), a = P(L([2,5,10],[5,10,20,50],[10,20,50])), b = P([1,2,5,10]), price = R(L(3,11,21),L(9,59,89)), n = R(2,L(3,5,6));
    if (k === 0) return mc(`You have a ${a}p coin and a ${b}p coin. How much is that?`, `${a+b}p`, `${a+b+5}p`, `${a+b+1}p`);
    if (k === 1) { const paid = price < 10 ? 10 : price < 20 ? 20 : price < 50 ? 50 : 100; return mc(`${child()} buys ${P(["an apple","a pencil","a badge","a sticker","a rubber"])} for ${price}p and pays with ${paid === 100 ? "£1" : paid+"p"}.\nHow much change?`, `${paid-price}p`, `${paid-price+10}p`, `${paid-price+1}p`); }
    if (k === 2) return mc(`You have ${n} coins and each one is ${a}p.\nHow much money is that?`, `${n*a}p`, `${n*a+a}p`, `${n+a === n*a ? n*a-1 : n+a}p`);
    if (k === 3) { const p2 = R(3,L(9,30,45)); return mc(`A yo-yo costs ${price}p and a top costs ${p2}p.\nHow much for both?`, `${price+p2}p`, `${price+p2+10}p`, `${price+p2-1}p`); }
    const have = price + R(2,L(9,20,40)); return mc(`You have ${have}p and spend ${price}p.\nHow much is left?`, `${have-price}p`, `${have-price+10}p`, `${have-price+1}p`); };
  GEN.fraction = () => { const d = P(L([2],[2,3,4],[3,4])), n = R(2,L(6,10,12))*d, name = d === 2 ? "half" : d === 3 ? "one third" : "one quarter";
    if (R(0,1)) return num(`What is ${name} of ${n}?`, n/d);
    return num(`${child()} has ${n} ${thing()} and gives away ${name} of them.\nHow many are given away?`, n/d); };
  GEN.shape2d = () => { const [s, n] = P(pickSide), [s2, n2] = P(pickSide), k = R(0,5);
    if (k === 0) return num(`How many sides has a ${s}?`.replace("a octagon","an octagon"), n);
    if (k === 1) return num(`How many vertices has a ${s}?`.replace("a octagon","an octagon"), n);
    if (k === 2) { const c = R(2,L(2,3,4)); return num(`How many sides do ${c} ${s}s have altogether?`, c*n); }
    if (k === 3 && n !== n2) return mc("Which shape has more sides?", n > n2 ? s : s2, n > n2 ? s2 : s, "they have the same");
    if (k === 4) return mc(`Which shape has exactly ${n === 4 ? "4 equal sides and 4 square corners" : n + " sides"}?`, n === 4 ? "square" : s, n === 4 ? "triangle" : pickSide.find(x => x[1] !== n)[0], n === 4 ? "pentagon" : pickSide.filter(x => x[1] !== n)[2][0]);
    return P([mc("Which shape has no vertices?","circle","rectangle","triangle"), mc("How many lines of symmetry has a square?","4","2","1"), mc("How many lines of symmetry has a rectangle that is not a square?","2","4","0"), mc("A vertex is...","a corner","a straight edge","a curve")]); };
  GEN.shape3d = () => { const [s, f, e, v] = P(solids), k = R(0,4);
    if (k === 0) return num(`How many faces has a ${s}?`, f);
    if (k === 1) return num(`How many edges has a ${s}?`, e);
    if (k === 2) return num(`How many vertices has a ${s}?`, v);
    if (k === 3) { const [obj, shape, w1, w2] = P([["a ball","sphere","cube","cone"],["a tin of soup","cylinder","sphere","cuboid"],["a dice","cube","cone","cylinder"],["a party hat","cone","cuboid","sphere"],["a cereal box","cuboid","sphere","cylinder"],["a shoe box","cuboid","cone","sphere"],["a drainpipe","cylinder","cube","cone"],["a globe","sphere","cylinder","pyramid"]]); return mc(`What 3D shape is ${obj}?`, shape, w1, w2); }
    return P([mc("Which shape can roll in every direction?","sphere","cube","cuboid"), mc("How many flat faces has a cylinder?","2","1","3"), mc("Which shape has a circle face and one point?","cone","cube","cylinder"), mc("What shape are the faces of a cube?","square","triangle","circle")]); };
})();
