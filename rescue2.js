// Year 2 questions for the Animal Rescue Centre. Levels: state.level 0 Explorer, 1 Adventurer, 2 Champion.
const R2 = {
  maths: (() => {
    const n2 = (q, a, hint, how, why, unit) => ({ type:"num", q, a, hint, how, why:why || `The answer is ${a}${unit ? " " + unit : ""}.`, unit });
    const add = (q, a, b) => n2(q, a + b, ["Put the bigger number in your head.", "Count on the tens, then the ones."], [`Start at ${a}.`, b >= 10 ? `Jump ${b - b % 10} more: ${a + b - b % 10}.` : `Count on in ones.`, b % 10 ? `Now count on ${b % 10} more.` : "That is where you land."], `${a} + ${b} = ${a + b}.`);
    const take = (q, a, b) => n2(q, a - b, ["Take away the tens first.", "Then take away the ones."], [`Start at ${a}.`, b >= 10 ? `Jump back ${b - b % 10}: ${a - (b - b % 10)}.` : "Count back in ones.", b % 10 ? `Now count back ${b % 10} more.` : "That is where you land."], `${a} − ${b} = ${a - b}.`);
    return [
      N => { const a = lv(rnd(11, 25), rnd(24, 55), rnd(36, 68)), b = lv(rnd(2, 8), rnd(11, 34), rnd(17, 29)); return add(`${N} ate ${a} pellets, then ${b} more.\nHow many pellets altogether?`, a, b); },
      N => { const a = lv(rnd(12, 20), rnd(35, 78), rnd(61, 95)), b = lv(rnd(2, 9), rnd(11, 29), rnd(26, 58)); return take(`There are ${a} treats in the jar. ${N} eats ${b}.\nHow many are left?`, a, b); },
      N => { const t = lv(2, pick([2, 5, 10]), pick([3, 4, 5])), n = lv(rnd(2, 6), rnd(3, 10), rnd(4, 12)); return n2(`${N} has ${t} snacks a day.\nHow many snacks in ${n} days?`, n * t, [`Count in ${t}s.`, `Count ${n} jumps.`], [`Draw ${n} circles, one for each day.`, `Put ${t} dots in each circle.`, `Count in ${t}s to find the total.`]); },
      N => { const t = lv(2, pick([2, 5, 10]), pick([3, 4, 5])), n = lv(rnd(2, 6), rnd(2, 8), rnd(4, 12)); return n2(`Share ${n * t} carrot sticks equally between ${t} animals.\nHow many does ${N} get?`, n, ["Give one to each animal in turn.", `How many ${t}s make ${n * t}?`], [`Draw ${t} boxes, one for each animal.`, `Put one stick in each box, again and again, until you have used ${n * t}.`, "Count the sticks in one box."]); },
      N => { const d = lv(2, pick([2, 4]), pick([3, 4])), n = lv(rnd(2, 6), rnd(2, 6), rnd(5, 12)) * d; return n2(`${N} has ${n} berries and eats ${d === 2 ? "half" : d === 3 ? "one third" : "one quarter"} of them.\nHow many berries did ${N} eat?`, n / d, [`Split the berries into ${d} equal groups.`, "Count one group."], [`Draw ${d} circles.`, `Share the ${n} berries between the circles, one at a time.`, "Count the berries in one circle."]); },
      N => { const t = lv(10, pick([10, 20]), pick([50, 100])), a = lv(rnd(1, 9), rnd(3, t - 3), rnd(11, t - 11)); return n2(`${N} needs ${t} stickers to finish a chart and has ${a}.\nHow many more are needed?`, t - a, ["This is a number bond.", `What goes with ${a} to make ${t}?`], [`Start at ${a}.`, a % 10 ? `Count up to the next ten: ${a + 10 - a % 10}.` : "You are on a ten already.", `Keep counting up to ${t} and add your jumps together.`]); },
      N => { const a = lv(pick([10, 20]), pick([10, 20, 50]), pick([20, 50])), b = lv(pick([2, 5]), pick([2, 5, 10]), pick([5, 10, 20])), c = lv(0, 0, pick([1, 2, 5])); return n2(`${N}'s toy costs ${a}p and a ball costs ${b}p${c ? ` and a bell costs ${c}p` : ""}.\nHow many pence altogether?`, a + b + c, ["Start with the biggest amount.", "Count on the others."], [`Start at ${a}p.`, `Count on ${b}p.`, c ? `Then count on ${c}p.` : "That is your total."], `The total is ${a + b + c}p.`, "p"); },
      N => { const s = lv(pick([2, 10]), pick([2, 5, 10]), pick([3, 5])), a = s * rnd(1, lv(4, 6, 12)); const seq = [a, a + s, a + 2 * s, "__"]; return n2(`${N} hops along the number line in ${s}s.\n${seq.join(",  ")}\nWhich number comes next?`, a + 3 * s, [`Each hop adds ${s}.`, `Add ${s} to ${a + 2 * s}.`], [`Look at the jump from ${a} to ${a + s}.`, `Each jump is the same: add ${s}.`, `Start at ${a + 2 * s} and add ${s}.`]); },
      N => { const t = lv(rnd(2, 5), rnd(2, 8), rnd(4, 9)), o = rnd(1, 9); return n2(`${N}'s food box holds ${t} bags of ten biscuits and ${o} single biscuits.\nHow many biscuits is that?`, t * 10 + o, ["Count the tens first.", "Then add the ones."], [`Count ${t} tens: 10, 20, 30…`, `Stop after ${t} tens.`, `Count on ${o} more ones.`]); }
    ];
  })(),
  english: [
    C("Which word is spelt correctly?", "because", ["becos", "becuase"], "It has 'au' in the middle.", "because"),
    C("Which word is spelt correctly?", "friend", ["frend", "freind"], "A friend to the end.", "friend"),
    C("Which word is spelt correctly?", "people", ["peple", "poeple"], "It has an 'o' you cannot hear.", "people"),
    C("Which word is spelt correctly?", "every", ["evry", "evrey"], "Say ev-er-y slowly.", "every"),
    C("hop + ing makes…", "hopping", ["hoping", "hopeing"], "Double the last letter.", "hopping"),
    C("One puppy, two…", "puppies", ["puppys", "puppyes"], "Change y to i and add es.", "puppies"),
    C("kind + ness makes…", "kindness", ["kindess", "kindnes"], "Just add the ending.", "kindness"),
    C("Which word is a describing word?", "fluffy", ["jump", "basket"], "It tells us what something is like.", "Fluffy is an adjective."),
    C("Which word is a doing word?", "splash", ["pond", "green"], "Which one can you do?", "Splash is a verb."),
    C("Which word is a naming word?", "hutch", ["sleepy", "quickly"], "You can put 'a' or 'the' in front.", "Hutch is a noun."),
    C("Which sentence is written correctly?", "The fox is asleep.", ["the fox is asleep.", "The fox is asleep"], "Capital letter and full stop.", "It starts with a capital and ends with a full stop."),
    C("Which mark goes at the end?\nWhere is the otter__", "?", [".", "!"], "Is it asking something?", "A question needs a question mark."),
    C("Which word joins these?\nThe owl sleeps ___ it is tired.", "because", ["but", "or"], "It tells us why.", "'because' gives the reason."),
    C("Which is the past of 'run'?", "ran", ["runned", "running"], "Yesterday I …", "ran"),
    C("Which is the short way to write 'do not'?", "don't", ["do'nt", "dont"], "The apostrophe goes where the o was.", "don't"),
    C("The deer is ___ than the rabbit.", "bigger", ["biger", "biggest"], "We are comparing two animals.", "bigger"),
    S("water", "The otter swims in the _____.", "you can drink it"),
    S("night", "The owl hunts at _____.", "when it is dark"),
    S("little", "The _____ rabbit is hiding.", "small"),
    S("house", "The goat ran past our _____.", "where you live")
  ],
  topics: [
    C("What do we call a baby fox?", "a cub", ["a calf", "a chick"], "Lions have them too.", "A baby fox is a cub."),
    C("What do we call a baby deer?", "a fawn", ["a kitten", "a lamb"], "It rhymes with 'dawn'.", "A baby deer is a fawn."),
    C("What do we call a baby swan?", "a cygnet", ["a duckling", "a gosling"], "It starts with 'cy'.", "A baby swan is a cygnet."),
    C("Which animal lays eggs?", "an owl", ["a goat", "a rabbit"], "Think of feathers.", "Birds lay eggs."),
    C("An animal that eats only plants is a…", "herbivore", ["carnivore", "omnivore"], "Herbs are plants.", "Herbivores eat plants."),
    C("Where an animal lives is called its…", "habitat", ["hobby", "diet"], "It means home.", "habitat"),
    C("Which of these lives in a pond?", "a frog", ["a camel", "a polar bear"], "Ribbit!", "Frogs live in and near ponds."),
    C("What do plants need to grow?", "water and light", ["sweets", "darkness only"], "Think about a sunny windowsill.", "Plants need water and light."),
    C("Which animal sleeps all winter?", "a hedgehog", ["a robin", "a sheep"], "It is prickly.", "Hedgehogs hibernate."),
    C("Which continent is the coldest?", "Antarctica", ["Africa", "Asia"], "Penguins live there.", "Antarctica is the coldest."),
    C("Which is a hot, dry place?", "a desert", ["a glacier", "a pond"], "Camels live there.", "A desert gets very little rain."),
    C("Which part of your body do you use to smell?", "nose", ["elbow", "knee"], "Sniff!", "We smell with our noses."),
    C("Which animal has a shell?", "a tortoise", ["a fox", "an otter"], "It can pull its head inside.", "A tortoise has a shell.")
  ]
};
