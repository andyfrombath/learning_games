// Original reading passages, dictation words and writing challenges for SATs Training.
// Question rows: skill|question|right|wrong|wrong. "write" is answered on paper: [question, what a good answer includes].
const Q = s => s.trim().split("\n").map(r => r.trim().split("|"));
const PASSAGES = {
5: [
{ id:"lamp", title:"The Lamp Room", kind:"Story", text:[
"Nobody had climbed the lighthouse stairs for years, or so Grandad said. Yet as Priya put her foot on the first step, she noticed that the dust had already been disturbed. Small, neat prints led upwards and disappeared into the gloom.",
"\"Probably a cat,\" she muttered, although she did not believe it. Cats did not wear boots.",
"She counted the steps to keep herself calm. At fifty-two the wind began to moan through a cracked window. At ninety she heard something else: a thin, scraping sound, like a spoon being dragged slowly round a tin. Her hand tightened on the rail. Grandad was only across the yard, mending nets. She could easily go back.",
"Instead, she climbed.",
"The lamp room was brighter than she had expected. In the middle of it, kneeling beside the great glass lens, was her little brother. He had a rag in one hand and a bottle of vinegar in the other, and he was scrubbing with enormous concentration.",
"\"Don't tell,\" said Sam, without looking round. \"It's for Saturday. Grandad says he misses seeing it shine.\"",
"Priya looked at the clean half of the lens, which threw little rainbows across the floor, and then at the filthy half. She took off her jumper, rolled it into a cloth and knelt down beside him."],
qs: Q(`
Find it|What made Priya think someone had been on the stairs?|There were prints in the dust.|A door had been left open.|She saw a light at the top.
Word meaning|'Small, neat prints led upwards and disappeared into the gloom.' What does 'gloom' mean?|darkness|silence|distance
Work it out|Why did Priya count the steps?|to stop herself feeling frightened|to tell Grandad how tall it was|to win a game with Sam
Work it out|Why was Sam cleaning the lens?|as a surprise to make Grandad happy|because Grandad had told him off|to earn some pocket money
Sum it up|How did Priya's feelings change during the story?|from nervous to wanting to help|from excited to bored|from cheerful to angry`),
write:["How can you tell that Priya was brave? Use two things from the story.", "She carried on up even though she heard a strange noise. She knew she could easily go back, but chose to climb."] },
{ id:"octopus", title:"The Great Escaper", kind:"Information", text:[
"An octopus has no bones at all. The only hard part of its body is a beak, rather like a parrot's, hidden where its eight arms meet. This means that even a large octopus can squeeze through a gap hardly wider than that beak, which is very useful for hiding from hungry seals and sharks.",
"Escaping is not its only talent. An octopus can change the colour of its skin in less than a second, matching sand, rock or weed so closely that it seems to vanish. Some can also raise tiny bumps on their skin to copy the texture of their surroundings. If camouflage fails, the octopus squirts a cloud of dark ink and shoots away by forcing water out of its body.",
"Its insides are just as surprising. An octopus has three hearts and blue blood. It also has a remarkably large number of nerve cells, and most of them are not in its head but in its arms. Each arm can touch, taste and react almost on its own.",
"Aquarium keepers will tell you that octopuses are curious and clever. In captivity, they have been known to unscrew jar lids, squirt water at lights and climb out of their tanks. Keepers often give them puzzles to solve, because a bored octopus is likely to find its own entertainment."],
qs: Q(`
Find it|What is the only hard part of an octopus?|its beak|its skull|its arms
Find it|Where are most of an octopus's nerve cells?|in its arms|in its head|in its hearts
Word meaning|'...copy the texture of their surroundings.' What does 'texture' mean?|how something feels or looks on its surface|how big something is|how warm something is
Work it out|Why do keepers give octopuses puzzles?|to keep them busy so they do not make mischief|to teach them to talk|to help them change colour
Author's choice|Why is 'The Great Escaper' a good title?|Octopuses can get through tiny gaps and out of tanks.|Octopuses can swim across whole oceans.|Octopuses are escaping from aquariums every day.`),
write:["Give two ways an octopus can protect itself. Write in full sentences.", "Any two of: squeezing through small gaps, changing colour or skin texture, squirting ink, shooting away by forcing out water."] },
{ id:"stink", title:"The Great Stink", kind:"History", text:[
"In the summer of 1858, London had a problem that nobody could ignore. The weather was unusually hot, and the River Thames, which ran through the middle of the city, had begun to smell dreadful.",
"The reason was simple. Much of the waste from the city's toilets, factories and slaughterhouses ended up in the river. As the water level fell in the heat, thick layers of filth were left baking on the banks. People held handkerchiefs over their noses. In the Houses of Parliament, which stand right beside the Thames, curtains were soaked in chemicals in an attempt to block the smell.",
"At that time, many people believed that diseases such as cholera were caused by bad air. A doctor called John Snow had argued that dirty water was the real culprit, but not everyone was convinced.",
"With the stench creeping into their own rooms, Members of Parliament acted with unusual speed. They gave an engineer, Joseph Bazalgette, the money to build a huge new system of sewers. His tunnels caught the waste before it reached the river in the city and carried it far downstream.",
"The work took many years. When it was finished, London was not only sweeter-smelling but much healthier too. Parts of Bazalgette's system are still in use today."],
qs: Q(`
Find it|In which year did the Great Stink happen?|1858|1666|1958
Word meaning|'...dirty water was the real culprit.' What does 'culprit' mean here?|the cause of the trouble|the best cure|the biggest river
Work it out|Why did Members of Parliament act so quickly?|The smell was affecting them in their own building.|The Queen ordered them to swim in the river.|They wanted to sell water.
Find it|What did Bazalgette build?|a system of sewers|a new bridge|a hospital
Sum it up|What was the main result of Bazalgette's work?|London became cleaner and healthier.|The Thames became deeper.|Summers became cooler.`),
write:["Why did the hot weather make the smell worse? Explain in your own words.", "The water level dropped in the heat, leaving waste on the banks where the sun baked it."] },
{ id:"relay", title:"The Last Leg", kind:"Story", text:[
"The baton was supposed to feel light. In Ella's sweaty hand, it felt like a brick.",
"She had not meant to be running the last leg. That was Jess's job. Jess was the fastest girl in the school, and she was currently sitting on the grass with an ice pack wrapped round her ankle, trying very hard to smile.",
"\"You'll be fine,\" Jess had said. Ella wished people would stop saying that.",
"Now the third runner was pounding towards her, red-faced, arm outstretched. Their team was second. Not far ahead, the girl in the yellow vest had already set off. Ella began to jog, reached back and felt the baton slap into her palm.",
"For the first few strides her legs seemed to belong to someone else. The crowd was one enormous roar. Then, somewhere in the middle of it, she picked out a single voice. \"Arms, Ella! Use your arms!\" It was Jess, who had hauled herself upright and was hopping along the edge of the track.",
"Ella drove her elbows back. The yellow vest grew bigger. It did not grow quite big enough.",
"She crossed the line a stride behind, bent double, and waited to be disappointed in herself. The feeling never came. Jess was still hopping towards her, waving both arms, and yelling as if they had won the Olympics."],
qs: Q(`
Work it out|Why was Ella running the last leg?|Jess had hurt her ankle.|Ella was the fastest runner.|Ella had asked to run it.
Author's choice|'It felt like a brick.' Why does the author write this?|to show how worried Ella was|to show the baton was made of clay|to show Ella was very strong
Word meaning|'Jess... had hauled herself upright.' What does 'hauled' suggest?|It took a lot of effort.|It happened very quickly.|She did it without noticing.
Find it|Where did Ella's team finish?|second|first|last
Sum it up|How did Ella feel at the very end?|not disappointed, even though they did not win|angry with Jess|sure she would never run again`),
write:["Do you think Jess was a good friend? Explain using two pieces of evidence.", "Yes: she encouraged Ella, tried to smile despite her injury, got up and hopped alongside shouting advice, and celebrated her."] },
{ id:"anning", title:"The Fossil Hunter", kind:"Biography", text:[
"Mary Anning was born in 1799 in Lyme Regis, a small town on the south coast of England. Her family was poor. To earn extra money, they collected curious shaped stones from the cliffs and sold them to visitors. These stones were fossils: the remains of creatures that had lived millions of years before.",
"Fossil hunting was dangerous work. The best finds appeared after winter storms, when parts of the cliff collapsed. Mary had to search quickly, before the sea swept everything away, while keeping watch for falling rock.",
"When she was about twelve, Mary uncovered the skeleton of a strange sea reptile whose skull her brother had found earlier. It was later named an ichthyosaur, meaning 'fish lizard'. In 1823 she found the first complete skeleton of a plesiosaur, an animal with a very long neck. It looked so odd that some experts at first doubted it was real.",
"Mary taught herself about rocks and anatomy, and learned so much that scientists travelled to Lyme Regis to talk with her. Yet because she was a woman, she was not allowed to join the Geological Society, and others often wrote about her discoveries without mentioning her name.",
"Today her work is celebrated, and some of her finds can be seen in the Natural History Museum in London."],
qs: Q(`
Find it|Why did Mary's family first collect fossils?|to earn money|to decorate their house|to help a school
Work it out|Why were winter storms useful to fossil hunters?|They broke up the cliffs and uncovered new fossils.|They made the sea warmer.|They kept other people at home so shops closed.
Word meaning|'...some experts at first doubted it was real.' What does 'doubted' mean?|were not sure|were delighted|forgot
Find it|What was unusual about the plesiosaur?|its very long neck|its wings|its three tails
Work it out|Why might Mary have felt she was treated unfairly?|Others wrote about her finds without naming her.|Nobody ever bought her fossils.|Scientists refused to visit her town.`),
write:["What qualities did Mary need to be a fossil hunter? Give two, with a reason for each.", "For example: bravery (falling rocks), speed (the sea), determination or curiosity (taught herself)."] },
{ id:"fox", title:"The Visitor in the Shed", kind:"Story", text:[
"Mia found the fox on Monday morning, curled behind the lawnmower. At first she took it for an old orange scarf. Then the scarf opened one amber eye.",
"She did not move. Neither did the fox. One of its front legs was stretched out awkwardly, and it was breathing in short, quick puffs.",
"Every part of her wanted to stroke it. Instead, she backed out, closed the door until only a narrow gap remained, and ran indoors.",
"\"Can we keep him?\" she asked, before she had even finished explaining.",
"Mum was already searching for the number of the wildlife rescue. \"He isn't ours to keep, love. He's frightened, and a frightened animal can bite.\"",
"The rescue worker, a cheerful man with enormous gloves, arrived within the hour. He gently lifted the fox into a crate lined with towels. \"Broken, but it should mend well,\" he said. \"You did the right thing, leaving him be.\"",
"Three weeks later, as the light was fading, the man returned. He set the crate down at the bottom of the garden and let Mia lift the latch. The fox stepped out, sniffed the air and trotted to the hedge. There it paused and looked back, for no longer than a blink.",
"Mia told herself that it meant nothing. She smiled about it all evening."],
qs: Q(`
Find it|What did Mia first think the fox was?|an old scarf|a cushion|a neighbour's cat
Word meaning|'...one amber eye.' What colour is amber?|a yellowish orange|bright blue|dark green
Work it out|Why did Mia's mum say they should not keep the fox?|It was a wild animal and might bite when frightened.|The shed was too tidy.|They already had a fox.
Author's choice|Why does the author write 'Then the scarf opened one amber eye'?|to surprise the reader as Mia was surprised|to show that scarves can see|to show the fox was asleep all week
Work it out|What does the last line tell you?|The fox's look mattered to Mia more than she admitted.|Mia was cross that the fox left.|Mia did not care about the fox.`),
write:["How did Mia show that she cared about the fox? Give two examples.", "She did not touch it, ran to get help, asked to keep him, helped release him and smiled about it afterwards."] }
],
2: [
{ id:"kite", title:"The Red Kite", kind:"Story", text:[
"Zac had a new red kite. He took it to the park with his dad. At first the wind was too soft, and the kite kept flopping on the grass.",
"\"Let's wait,\" said Dad.",
"Soon the trees began to sway. Zac ran as fast as he could. Up went the kite, higher and higher, until it looked as small as a stamp."],
qs: Q(`
Find it|What colour was the kite?|red|blue|green
Find it|Who went to the park with Zac?|his dad|his gran|his teacher
Work it out|Why did the kite flop at first?|There was not enough wind.|It was torn.|Zac sat on it.
Word meaning|'The trees began to sway.' What does 'sway' mean?|move from side to side|fall down|grow tall`),
write:["How do you think Zac felt when the kite went up? Why?", "Happy or excited, because he had waited and then the kite flew high."] },
{ id:"hedgehog", title:"Hedgehogs", kind:"Information", text:[
"A hedgehog is a small animal covered in sharp spines. When it is scared, it curls into a tight ball.",
"Hedgehogs sleep in the day and look for food at night. They eat beetles, worms and caterpillars.",
"In winter, food is hard to find. Hedgehogs make a nest of leaves and go into a long, deep sleep called hibernation."],
qs: Q(`
Find it|What does a hedgehog do when it is scared?|curls into a ball|climbs a tree|sings
Find it|Which of these do hedgehogs eat?|beetles|bananas|bread rolls
Word meaning|What is hibernation?|a long, deep sleep in winter|a kind of nest|a type of worm
Work it out|Why do hedgehogs hibernate?|There is not much food in winter.|They do not like leaves.|They are always scared.`),
write:["Write one thing you have learned about hedgehogs.", "Any fact from the text, written in a full sentence."] },
{ id:"cake", title:"Gran's Surprise", kind:"Story", text:[
"It was Gran's birthday, so Lily wanted to make a cake. She got out the flour, the eggs and the butter. Her big brother helped with the oven because it was very hot.",
"When the cake came out, it was flat in the middle. Lily's lip began to wobble. Then she had an idea. She filled the dip with strawberries.",
"\"What a clever cake!\" said Gran."],
qs: Q(`
Find it|Whose birthday was it?|Gran's|Lily's|her brother's
Work it out|Why did Lily's brother help with the oven?|It was very hot.|It was broken.|Lily was asleep.
Work it out|What does 'Lily's lip began to wobble' show?|She was nearly crying.|She was hungry.|She was laughing.
Find it|What did Lily put in the dip?|strawberries|sweets|candles`),
write:["Why was Lily's idea a good one?", "The strawberries filled the flat middle and made the cake look nice, and Gran liked it."] },
{ id:"moon", title:"Walking on the Moon", kind:"History", text:[
"In 1969, a man called Neil Armstrong became the first person to walk on the Moon. He wore a spacesuit so that he could breathe.",
"The Moon has no wind and no rain. This means that the footprints the astronauts left in the dust could stay there for millions of years."],
qs: Q(`
Find it|Who was the first person to walk on the Moon?|Neil Armstrong|Tim Peake|Guy Fawkes
Find it|Why did he wear a spacesuit?|so that he could breathe|to look smart|to stay dry in the rain
Work it out|Why might the footprints last so long?|There is no wind or rain to wash them away.|They are made of stone.|Someone looks after them.
Find it|In which year did this happen?|1969|1666|2019`),
write:["Would you like to walk on the Moon? Write why or why not.", "Any opinion with a reason, using 'because'."] }
]
};
// Dictation rows: word|a sentence that uses it.
const DICTATION = {
5: Q(`
accommodate|The hall can accommodate two hundred people.
accompany|Dad will accompany us to the station.
achieve|Practice helps you achieve your goals.
ancient|We explored the ancient castle.
apparent|It soon became apparent that we were lost.
appreciate|I appreciate your help.
attached|A label was attached to the bag.
average|The average age of the team is ten.
awkward|The box was an awkward shape.
bargain|The coat was a real bargain.
bruise|The fall left a purple bruise.
category|Put each book in the correct category.
committee|The committee meets on Tuesdays.
community|Our community planted new trees.
competition|She won the art competition.
conscience|His conscience told him to own up.
conscious|I was conscious of someone watching.
curiosity|Curiosity made her open the box.
definite|We need a definite answer.
desperate|The thirsty dog was desperate for water.
determined|He was determined to finish the race.
dictionary|Look it up in a dictionary.
disastrous|The picnic was disastrous because of the rain.
embarrass|Please do not embarrass me.
environment|We must protect the environment.
especially|I love fruit, especially mangoes.
exaggerate|Fishermen often exaggerate the size of their catch.
excellent|That was an excellent answer.
existence|Scientists discovered the existence of a new planet.
familiar|Her face looked familiar.
foreign|He is learning a foreign language.
frequently|The bus is frequently late.
government|The government made a new law.
guarantee|The shop gave a one year guarantee.
identity|The spy hid her identity.
immediately|Come here immediately.
individual|Each individual received a prize.
interrupt|It is rude to interrupt.
language|Spanish is a beautiful language.
leisure|The leisure centre has a pool.
lightning|Lightning flashed across the sky.
necessary|A helmet is necessary when you cycle.
neighbour|Our neighbour has a noisy parrot.
nuisance|The wasp was a real nuisance.
occupy|Puzzles occupy him for hours.
occur|Eclipses occur only now and then.
opportunity|This is a great opportunity.
parliament|The new law was passed by Parliament.
persuade|Can you persuade them to come?
privilege|It was a privilege to meet you.
profession|Nursing is a caring profession.
programme|My favourite programme starts at six.
recognise|I did not recognise you in that hat.
recommend|I recommend this book.
restaurant|We ate at a new restaurant.
rhythm|Clap along to the rhythm.
separate|Keep the two piles separate.
shoulder|He carried the bag on his shoulder.
signature|The letter needs your signature.
sincerely|She sincerely hoped he would win.
sufficient|We have sufficient food for the trip.
temperature|The temperature dropped overnight.
thorough|The vet gave the cat a thorough check.
twelfth|Her birthday is on the twelfth of May.
variety|The shop sells a variety of cheeses.
vegetable|A carrot is a vegetable.
vehicle|No vehicle may park here.`),
2: Q(`
because|I wore a coat because it was cold.
friend|My friend came to tea.
school|We walk to school.
people|Lots of people came to the fair.
water|The duck swims in the water.
again|Can we play that again?
every|I brush my teeth every night.
where|Where did you put my hat?
could|I wish I could fly.
should|You should wash your hands.
would|I would like an apple.
children|The children played outside.
beautiful|What a beautiful rainbow.
clothes|Put your clothes in the basket.
money|I saved my money.
sugar|Mum put sugar in the cake.
Christmas|We sing songs at Christmas.
behind|The cat hid behind the sofa.
climb|Monkeys climb trees.
father|My father made lunch.
half|I ate half of the pizza.
move|Please move your bag.
kind|It is kind to share.
told|Grandma told us a story.
pretty|She picked a pretty flower.
night|Owls hunt at night.
light|Turn on the light.
train|The train was late.
snow|We made a man out of snow.
bird|A bird sat on the wall.
jumped|The frog jumped into the pond.
running|He is running to the gate.
happiest|It was the happiest day.
babies|The babies are asleep.
wild|The wild horses ran across the field.
most|I liked this book the most.
only|There is only one biscuit left.
both|Hold the bowl with both hands.
old|We found an old coin.
cold|My hands are cold.
gold|The pirate found a bag of gold.
hold|Please hold my hand.
everybody|Everybody cheered at the end.
even|Two, four and six are even numbers.
great|We had a great day out.
break|Take care not to break the glass.
steak|Dad cooked a steak for tea.
after|We can play after lunch.
fast|A cheetah can run very fast.
last|I was the last one in the line.
past|We walked past the shop.
class|Our class went to the museum.
grass|The grass is wet this morning.
pass|Please pass me the salt.
plant|We will plant a seed.
path|Stay on the path.
bath|The dog needs a bath.
hour|We waited for an hour.
prove|Can you prove your answer?
improve|Practice will improve your writing.
sure|Are you sure you shut the gate?
eye|I have something in my eye.
door|Please shut the door.
floor|The toys are on the floor.
poor|The poor kitten was lost.
mind|Do you mind if I sit here?
child|The child waved at the bus.`)
};
// Years 3 and 4 statutory words, mixed into Year 5 rounds as revision.
const REVISION = { 5: Q(`
accident|He broke the cup by accident.
accidentally|I accidentally stepped on the sandcastle.
actual|The actual size is much bigger.
actually|It is actually quite easy.
address|Write your address on the envelope.
answer|Do you know the answer?
appear|Stars appear at night.
arrive|The train will arrive soon.
believe|I believe you are right.
bicycle|She rode her bicycle to the park.
breath|Take a deep breath.
breathe|Fish can breathe under water.
build|Let us build a den.
busy|The market was very busy.
business|My aunt runs her own business.
calendar|Mark the date on the calendar.
caught|He caught the ball with one hand.
centre|Stand in the centre of the room.
century|A century is one hundred years.
certain|I am certain I locked it.
circle|The children sat in a circle.
complete|Can you complete the puzzle?
consider|Please consider my idea.
continue|We will continue after lunch.
decide|You can decide which film to watch.
describe|Can you describe the thief?
different|Each snowflake is different.
difficult|The climb was difficult.
disappear|Watch the coin disappear.
early|We woke up early.
earth|The Earth travels round the Sun.
eight|A spider has eight legs.
eighth|August is the eighth month.
enough|Have you had enough to eat?
exercise|Swimming is good exercise.
experience|Camping was a new experience.
experiment|We did a science experiment.
extreme|The desert has extreme heat.
famous|She is a famous singer.
favourite|Blue is my favourite colour.
February|My cousin was born in February.
forward|Take one step forward.
fruit|An apple is a fruit.
grammar|Check your grammar and spelling.
group|Work in a group of four.
guard|A guard stood at the gate.
guide|The guide showed us round.
heard|I heard a strange noise.
heart|Your heart pumps blood.
height|Measure your height against the wall.
history|We study the Romans in history.
imagine|Imagine you could fly.
increase|The price will increase next week.
important|It is important to drink water.
interest|She has an interest in space.
island|We rowed out to the island.
knowledge|His knowledge of birds is amazing.
learn|I want to learn the piano.
length|Measure the length of the table.
library|Borrow a book from the library.
material|Wool is a warm material.
medicine|Take your medicine after food.
mention|Did he mention the party?
minute|Wait here for a minute.
natural|Honey is a natural food.
naughty|The naughty puppy chewed a shoe.
notice|Did you notice the new sign?
occasion|A wedding is a special occasion.
occasionally|We occasionally see deer here.
often|I often walk to school.
opposite|Hot is the opposite of cold.
ordinary|It began as an ordinary day.
particular|Is there a particular book you want?
peculiar|The soup had a peculiar smell.
perhaps|Perhaps it will snow tomorrow.
popular|Football is a popular sport.
position|Get into position for the race.
possess|Owls possess excellent hearing.
possession|The ring was her dearest possession.
possible|Is it possible to finish today?
potatoes|We planted potatoes in spring.
pressure|The tyre pressure is too low.
probably|We will probably be late.
promise|I promise to feed the fish.
purpose|What is the purpose of this lever?
quarter|Cut the pizza into a quarter each.
question|May I ask a question?
recent|Have you seen the recent news?
regular|Regular practice helps you improve.
reign|The queen had a long reign.
remember|Remember to bring your coat.
sentence|Start each sentence with a capital.
special|Today is a special day.
straight|Draw a straight line.
strange|A strange shadow crossed the wall.
strength|Lifting the box took all my strength.
suppose|I suppose you are right.
surprise|The party was a surprise.
therefore|It rained, therefore the match was off.
though|The cake was tasty, though a bit dry.
although|We went out although it was cold.
thought|I thought about it all night.
through|The train went through a tunnel.
various|The shop sells various hats.
weight|Check the weight of the parcel.
woman|The woman waved from the window.
women|Three women rowed the boat.`) };
// Writing challenges: [what to write, what to check].
const WRITING = {
5: [
["Write two sentences about a storm. Start one with a fronted adverbial, such as 'Without warning,'.", ["Capital letters and full stops", "A comma after the fronted adverbial", "One exciting verb"]],
["Describe a creature you have never seen before, in three sentences.", ["At least one relative clause (which, who or that)", "Two interesting adjectives", "Full stops in the right places"]],
["Write a short conversation between two friends who have found a map.", ["Speech marks around spoken words", "A new line for each speaker", "Punctuation inside the speech marks"]],
["Persuade a grown-up to take you somewhere, in three sentences.", ["A question to the reader", "A modal verb (could, might, should)", "A reason using 'because'"]],
["Write a sentence that uses brackets and another that uses a dash to add extra information.", ["Both brackets are there", "The dash adds something useful", "Each sentence still makes sense without the extra part"]],
["Explain how to score a point in your favourite sport.", ["Steps in the right order", "Time words (first, next, finally)", "Clear full sentences"]],
["Write the opening of a mystery story in three or four sentences.", ["A subordinate clause (when, although, as)", "Something that makes the reader wonder", "Commas used carefully"]]
],
2: [
["Write a sentence about your favourite animal using 'because'.", ["Capital letter", "Finger spaces", "Full stop"]],
["Write a question you would ask an astronaut.", ["Capital letter", "Question mark", "Finger spaces"]],
["Write two sentences about what you did today.", ["Verbs in the past tense", "Capital letters", "Full stops"]],
["Write a list of three things to pack for the beach in one sentence.", ["Commas between things", "'and' before the last one", "Full stop"]],
["Describe a dragon in one sentence with two describing words.", ["Two adjectives", "Capital letter", "Full stop or exclamation mark"]]
]
};
