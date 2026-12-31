// Shared question bank. Spelling rows: right|wrong|wrong. Other rows: question|right|wrong|wrong.
const BANK_ALL = (() => {
  const rows = s => s.trim().split("\n").map(r => r.trim().split("|").map(x => x.replace(/\\n/g, "\n")));
  const spell = s => rows(s).map(r => ["Which word is spelt correctly?", ...r]);
  const q = s => rows(s);
  const Y2 = { spell: [
  spell(`
said|sed|siad
they|thay|tehy
here|hier|heer
there|ther|theer
where|wher|whear
come|coom|coem
some|sume|soem
love|luv|lofe
once|wonce|oncs
school|skool|schol
friend|frend|freind
house|howse|huose
today|todey|tooday
push|poosh|pussh
pull|pul|puhl
full|ful|fule
door|dor|doar
floor|flor|floar
poor|porr|pooer
find|fynd|finde
kind|kinde|kynd
mind|minde|mynd
behind|behinde|beehind
child|childe|chiled
wild|wilde|wyld
climb|climm|clim
most|moast|moste
both|boath|bothe
told|toled|toald
gold|goled|goald
hold|hoald|holde
every|evry|everey
everybody|evrybody|everyboddy
break|braek|braik
steak|staik|steek
pretty|pritty|prettey
after|afta|aftar
fast|farst|faste
last|larst|laste
path|parth|pathe
bath|barth|bahth
plant|plarnt|plante
pass|pahs|pas
grass|grarse|gras
class|clarss|clas
father|fathar|fathur
could|cood|coud
would|woud|wuld
should|shud|shold
who|hoo|whou
whole|wohle|wholl
any|enny|anie
many|meny|manny
clothes|cloes|clothse
busy|bizzy|busey
people|peple|poeple
water|warter|watr
again|agen|agian
half|haff|harf
money|munny|mony
move|moov|mouve
prove|proov|prouve
improve|improov|impruve
sure|shure|surr
sugar|shugar|sugur
eye|eey|eyy
parents|parants|perents
Christmas|Chrismas|Christmass
hour|houre|howr
even|eaven|evan
only|onley|oanly
old|oald|oled
cold|colde|coald
rain|rane|rayn
train|trane|trayn
night|nigth|nigt
light|lihgt|ligt
right|rihgt|rigt
boat|bote|boet
snow|snoe|snou
tree|trea|tre
moon|mewn|mone
book|buk|bouk
star|starr|stah
bird|burd|berd
girl|gurl|girrl
`)].flat(),
  english: q(String.raw`
One box, two...|boxes|boxs|boxies
One fox, two...|foxes|foxs|foxies
One dish, two...|dishes|dishs|dishies
One bus, two...|buses|buss|busies
One baby, two...|babies|babys|babyes
One lady, two...|ladies|ladys|ladyes
One story, two...|stories|storys|storyes
One man, two...|men|mans|mens
One child, two...|children|childs|childrens
One mouse, two...|mice|mouses|mices
One foot, two...|feet|foots|feets
One tooth, two...|teeth|tooths|teeths
One sheep, two...|sheep|sheeps|sheepes
Today I jump. Yesterday I...|jumped|jumpt|jumping
Today I swim. Yesterday I...|swam|swimmed|swimming
Today I run. Yesterday I...|ran|runned|running
Today I eat. Yesterday I...|ate|eated|eating
Today I go. Yesterday I...|went|goed|going
Today I see. Yesterday I...|saw|seed|seeing
Today I make. Yesterday I...|made|maked|making
Today I come. Yesterday I...|came|comed|coming
Today I sing. Yesterday I...|sang|singed|singing
Today I fly. Yesterday I...|flew|flied|flying
hop + ing makes...|hopping|hoping|hopeing
sit + ing makes...|sitting|siting|sitteing
hike + ing makes...|hiking|hikeing|hikking
smile + ed makes...|smiled|smileed|smilled
stop + ed makes...|stopped|stoped|stopd
cry + ed makes...|cried|cryed|cryd
happy + er makes...|happier|happyer|happer
big + est makes...|biggest|bigest|biggist
nice + est makes...|nicest|niceest|niccest
hope + ful makes...|hopeful|hopful|hopefull
care + less makes...|careless|carless|carelless
sad + ness makes...|sadness|saddness|sadnes
enjoy + ment makes...|enjoyment|enjoiment|enjoyement
slow + ly makes...|slowly|slowley|slowily
un + happy means...|not happy|very happy|happy again
un + tie means...|undo a knot|tie tighter|tie twice
What is the opposite of 'hot'?|cold|warm|sunny
What is the opposite of 'full'?|empty|heavy|round
What is the opposite of 'early'?|late|soon|quick
What is the opposite of 'open'?|closed|wide|door
What is the opposite of 'wet'?|dry|damp|rainy
What is the opposite of 'heavy'?|light|large|thick
What is the opposite of 'rough'?|smooth|bumpy|hard
What is the opposite of 'noisy'?|quiet|loud|busy
Which word means nearly the same as 'big'?|large|tiny|thin
Which word means nearly the same as 'happy'?|glad|cross|tired
Which word means nearly the same as 'quick'?|fast|slow|late
Which word means nearly the same as 'begin'?|start|end|stop
Which word means nearly the same as 'shout'?|yell|whisper|listen
Which word is a noun?|table|sing|softly
Which word is a noun?|kitten|jumped|shiny
Which word is a verb?|climb|ladder|tall
Which word is a verb?|whisper|purple|window
Which word is an adjective?|sparkly|skip|pencil
Which word is an adjective?|enormous|giggle|carpet
Which word is an adverb?|quietly|quiet|queen
Which word is an adverb?|bravely|brave|bravery
Which is a command?|Close the gate.|The gate is closed.|Is the gate closed?
Which is a question?|Where is my hat|My hat is red|Put on your hat
Which sentence is a statement?|The bus is late.|Is the bus late?|Catch the bus!
Which needs a capital letter?|tuesday|chair|jumping
Which needs a capital letter?|france|river|pencil
Which needs a capital letter?|oliver|doctor|garden
Choose the word.\nI have ___ apple.|an|a|and
Choose the word.\nWe saw ___ rainbow.|a|an|at
Choose the word.\nYou can have milk ___ juice.|or|because|if
Choose the word.\nI will play ___ I have finished.|when|but|or
Choose the word.\nThe dog is small ___ it is brave.|but|or|if
Choose the word.\n___ you are cold, put on a coat.|If|But|And
Choose the word.\nPut your shoes over ___.|there|their|they're
Choose the word.\nThe children found ___ coats.|their|there|they're
Choose the word.\nI want ___ go home.|to|too|two
Choose the word.\nThe girl has ___ cats.|two|to|too
Which is short for 'it is'?|it's|its'|i'ts
Which is short for 'we are'?|we're|were'|w'ere
Which is short for 'cannot'?|can't|ca'nt|cant'
Which means the hat belongs to Sam?|Sam's hat|Sams hat|Sams' hat
`),
  explore: q(String.raw`
Which season comes after winter?|spring|autumn|summer
Which season has falling leaves?|autumn|spring|summer
How many days are in a week?|7|5|10
How many months are in a year?|12|10|7
Which month comes after March?|April|May|February
Which is the capital city of England?|London|Paris|Cardiff
Which is the capital city of Scotland?|Edinburgh|Glasgow|London
Which is the capital city of Wales?|Cardiff|Swansea|Belfast
How many countries make up the United Kingdom?|4|2|7
Which is an ocean?|the Pacific|Africa|the Nile
How many oceans are usually counted on Earth?|5|2|20
Which way does a compass needle point?|north|up|home
On a map, what is opposite to east?|west|north|south
Which of these is a continent?|Asia|Spain|London
Where do polar bears live?|the Arctic|the Antarctic|a desert
Which of these is man-made?|a bridge|a hill|a river
Which of these is natural?|a mountain|a house|a road
Which animal is a mammal?|a dog|a frog|a trout
Which animal is a bird?|a robin|a bat|a bee
Which animal is a fish?|a salmon|a dolphin|a seal
Which animal is an insect?|a ladybird|a spider|a snail
How many legs does an insect have?|6|8|4
How many legs does a spider have?|8|6|10
What does a tadpole grow into?|a frog|a fish|a bird
What does a caterpillar turn into?|a butterfly|a spider|a worm
What is a baby sheep called?|a lamb|a calf|a cub
What is a baby cow called?|a calf|a foal|a kid
What is a baby horse called?|a foal|a piglet|a joey
What is a baby kangaroo called?|a joey|a cub|a kit
An animal that eats only meat is a...|carnivore|herbivore|omnivore
An animal that eats plants and meat is an...|omnivore|herbivore|insect
Which part of a plant takes in water?|the roots|the petals|the fruit
Which part of a plant holds it up?|the stem|the seed|the flower
What do seeds grow into?|new plants|stones|insects
Which sense do you use your ears for?|hearing|tasting|seeing
How many senses do we usually talk about?|5|2|10
What helps keep your teeth healthy?|brushing twice a day|eating lots of sweets|never drinking water
What should you do before eating?|wash your hands|run a mile|go to sleep
Which material is bendy?|rubber|glass|stone
Which material comes from trees?|wood|glass|metal
Which material is usually magnetic?|iron|plastic|paper
What happens to ice when it gets warm?|it melts|it freezes|it grows
What happens to water in a freezer?|it freezes|it boils|it burns
What gives Earth light in the daytime?|the Sun|a street lamp|the stars at night
Who was the first person to walk on the Moon?|Neil Armstrong|Guy Fawkes|Samuel Pepys
Florence Nightingale is famous for...|nursing|sailing|painting
Mary Seacole is remembered for...|caring for soldiers|flying planes|inventing the car
What do we remember on 5 November?|the Gunpowder Plot|the Moon landing|the Great Fire
A long time ago, people wrote with...|quills|tablets|keyboards
Which would a Victorian child not have had?|a smartphone|a slate|a wooden toy
Which tells the time?|a clock|a ruler|a scale
Which measures how long something is?|a ruler|a clock|a thermometer
Which measures how hot something is?|a thermometer|a ruler|a jug
If someone online upsets you, you should...|tell a grown-up you trust|keep it secret|send your address
Which animal is nocturnal?|an owl|a cow|a butterfly
Which animal carries its home on its back?|a snail|a worm|a frog
Which bird cannot fly?|an ostrich|a pigeon|a swallow
Where does a fish get its oxygen?|from water, using gills|from sand|from its tail
What do bees make?|honey|milk|wool
Which animal gives us wool?|a sheep|a hen|a pig
Which animal lays the eggs we usually eat?|a hen|a cat|a horse
What is a group of lions called?|a pride|a school|a flock
What is a group of fish called?|a shoal|a herd|a pack
Which is the tallest animal?|a giraffe|an elephant|a horse
Which is the largest animal on Earth?|a blue whale|an elephant|a shark
Which of these is a root we eat?|a carrot|a banana|a pea
Which of these is a fruit with a stone inside?|a plum|a potato|a lettuce
In which season do many lambs arrive?|spring|autumn|winter
What falls from clouds when it is very cold?|snow|sand|leaves
What do you see in the sky after sun and rain together?|a rainbow|a comet|an eclipse
Which shape has 3 sides?|a triangle|a square|a circle
How many sides does a hexagon have?|6|5|8
How many faces does a cube have?|6|4|8
How many seconds are in one minute?|60|100|30
How many hours are in one day?|24|12|60
How many pence make one pound?|100|10|1000
How many centimetres make one metre?|100|10|1000
Which day comes after Friday?|Saturday|Thursday|Sunday
Which month is Christmas in?|December|November|January
Which is the first month of the year?|January|December|April
Which is a primary colour in paint?|red|green|orange
Who helps you if there is a fire?|a firefighter|a baker|a dentist
Who looks after your teeth?|a dentist|a vet|a pilot
Who looks after poorly animals?|a vet|a chef|a postie
What do you use to see very far away things?|a telescope|a spoon|a stethoscope
Which keeps you dry in the rain?|an umbrella|a sock|a sieve
Which travels on rails?|a train|a yacht|a helicopter
Which would float in water?|a cork|a coin|a key
Which would sink in water?|a stone|a feather|a beach ball
Which material would be best for a raincoat?|plastic|paper|wool
Which material is soft and warm?|fleece|steel|brick
What shape is a football?|a sphere|a cube|a cylinder
What do astronauts wear to walk in space?|a spacesuit|a swimsuit|a raincoat
What takes astronauts into space?|a rocket|a submarine|a tractor
Which planet do we live on?|Earth|Mars|the Moon
Is the Sun a star or a planet?|a star|a planet|a cloud
When can we usually see the stars best?|on a clear night|at lunchtime|on a cloudy day
What does the Moon travel around?|the Earth|a lamp post|a cloud
What do we use to look closely at planets?|a telescope|a magnet|a sieve
Which is bigger?|the Sun|the Earth|the Moon
What is the place where astronauts live and work in orbit?|a space station|a lighthouse|a windmill
How does the Sun help plants on Earth?|it gives light and warmth|it gives them soil|it waters them
`) };

  const Y5 = { spell: [
  spell(`
accompany|accompeny|acompany
according|acording|accordding
achieve|acheive|achive
aggressive|agressive|aggresive
amateur|amature|amatur
ancient|anchient|anceint
apparent|apparant|aparent
appreciate|apreciate|appreiciate
attached|atached|attatched
average|averige|avarage
awkward|akward|awkard
bargain|bargin|bargian
bruise|bruize|bruse
category|catagory|categorie
cemetery|cemetary|semetery
committee|commitee|comittee
communicate|comunicate|communacate
competition|competion|compitition
controversy|contraversy|controversey
convenience|convienience|conveniance
correspond|corespond|correspand
criticise|critisise|critisice
curiosity|curiousity|curiosety
desperate|desparate|despirate
determined|determind|deturmined
develop|develope|devlop
dictionary|dictionery|dictionry
disastrous|disasterous|disasterus
equipment|equiptment|equipmant
especially|expecially|especialy
exaggerate|exagerate|exaggurate
excellent|excelent|exellent
existence|existance|exsistence
explanation|explaination|explenation
familiar|familier|familar
foreign|foriegn|forein
forty|fourty|forthy
frequently|frequantly|frequentley
guarantee|garantee|guarentee
hindrance|hinderance|hindrence
identity|identidy|idenity
individual|individule|indivdual
interfere|interfear|interfer
interrupt|interupt|interrrupt
leisure|liesure|leasure
lightning|lightnin|litning
neighbour|neigbour|nieghbor
nuisance|nusiance|nuisence
occupy|ocupy|occuppy
occur|ocur|occurr
opportunity|oportunity|opportunaty
persuade|perswade|pursuade
physical|phisical|physicle
prejudice|predjudice|prejudise
profession|proffession|profesion
programme|programe|progamme
pronunciation|pronounciation|pronuntiation
recognise|reconise|recogniss
relevant|relevent|revelant
restaurant|restarant|restraunt
rhyme|ryme|rhime
sacrifice|sacrafice|sacrifise
secretary|secratary|secretery
shoulder|sholder|shouldar
signature|signiture|signatur
sincerely|sincerly|sinserely
soldier|soldeir|soldger
stomach|stomack|stumach
suggest|sugest|sugguest
symbol|symble|simbol
system|sistem|systum
thorough|thurough|thorrow
twelfth|twelth|twelvth
variety|varity|vareity
vegetable|vegetible|vegtable
vehicle|vehical|veicle
although|althogh|allthough
through|thrugh|throught
thought|thort|thougt
enough|enuff|enogh
ceiling|cieling|seiling
receive|recieve|receve
deceive|decieve|deseive
believe|beleive|belive
weight|wieght|wayt
height|hight|heigth
knowledge|knowlege|nowledge
character|charactor|caracter
chorus|corus|chorrus
machine|mashine|machien
science|sience|scince
scissors|sissors|scisors
solemn|solem|solemm
doubt|dout|doubte
`)].flat(),
  english: q(String.raw`
Which word is a subordinating conjunction?|although|and|but
Which word is a coordinating conjunction?|so|because|when
Which word is a preposition?|beneath|bravely|bright
Which word is a preposition?|between|because|beauty
Which word is a pronoun?|they|there|then
Which word is a possessive pronoun?|theirs|they|them
Which word is an abstract noun?|courage|castle|camel
Which word is a proper noun?|Saturday|weekend|holiday
Which word is a collective noun?|flock|feather|fly
Which verb is in 'The dog barked loudly'?|barked|dog|loudly
What is the subject in 'The chef tasted the soup'?|the chef|the soup|tasted
Which is a main clause?|The sun set.|When the sun set|Because of the sunset
Which is a subordinate clause?|while we waited|we waited|we will wait
Which sentence is in the present perfect?|I have eaten.|I eat.|I was eating.
Which sentence is in the past progressive?|She was singing.|She sang.|She has sung.
Which sentence is in the future?|We will travel.|We travelled.|We have travelled.
Which is Standard English?|We were late.|We was late.|We be late.
Which is Standard English?|I did my homework.|I done my homework.|I doned my homework.
Choose the correct word.\nYou should ___ told me.|have|of|off
Choose the correct word.\nShe is taller ___ me.|than|then|that
Choose the correct word.\nDon't ___ your gloves.|lose|loose|loss
Choose the correct word.\nMay I ___ your pen?|borrow|lend|borrowed
Choose the correct word.\nThe ___ of the school spoke.|principal|principle|princeple
Choose the correct word.\nThat was kind ___.|advice|advise|advize
Choose the correct word.\nPlease ___ me what to do.|advise|advice|advize
Choose the correct word.\nThe bride walked up the ___.|aisle|isle|ile
Choose the correct word.\nWe crossed the bridge ___ lunch.|after|afta|aftor
Choose the correct word.\nThe sign said no entry, so we were not ___.|allowed|aloud|alowed
Choose the correct word.\nHe read the poem ___.|aloud|allowed|alloud
Choose the correct word.\nThe cake needs more ___.|flour|flower|flowr
Choose the correct word.\nThe horse pulled on the ___.|reins|rains|reigns
Which shows that the toys belong to more than one dog?|the dogs' toys|the dog's toys|the dogs toys
Which shows one girl owns the bike?|the girl's bike|the girls' bike|the girls bike
Which sentence needs a question mark?|Have you seen the map|I wonder where the map is|Look at the map
Which punctuation goes around spoken words?|inverted commas|brackets|hyphens
Which is punctuated correctly?|"Stop!" shouted Max.|"Stop! shouted Max."|Stop! "shouted Max."
Where does the comma go?|After the storm, the sky cleared.|After, the storm the sky cleared.|After the storm the, sky cleared.
What does the prefix 'sub' mean in 'submarine'?|under|over|again
What does the prefix 'tele' mean in 'telephone'?|far|near|small
What does the prefix 'anti' mean in 'antifreeze'?|against|before|with
What does the prefix 'inter' mean in 'international'?|between|inside|without
What does the prefix 'auto' mean in 'autograph'?|self|other|large
What does the prefix 'mis' mean in 'misbehave'?|badly|twice|very
Which prefix makes 'possible' mean the opposite?|im|un|dis
Which prefix makes 'legal' mean the opposite?|il|in|un
Which prefix makes 'regular' mean the opposite?|ir|in|dis
Which suffix turns 'danger' into an adjective?|ous|ness|ment
Which suffix turns 'agree' into a noun?|ment|ly|ous
Which is a synonym for 'brave'?|courageous|cautious|curious
Which is a synonym for 'tired'?|weary|wary|eager
Which is a synonym for 'begin'?|commence|conclude|continue
Which is a synonym for 'difficult'?|challenging|charming|simple
Which is an antonym of 'expand'?|shrink|stretch|extend
Which is an antonym of 'victory'?|defeat|triumph|prize
Which is an antonym of 'visible'?|hidden|clear|bright
'The wind howled' is an example of...|personification|a simile|a question
'As quick as a flash' is an example of...|a simile|a metaphor|a rhyme
'The classroom was a zoo' is an example of...|a metaphor|a simile|onomatopoeia
Which is onomatopoeia?|crash|quickly|yellow
Which is alliteration?|silly snakes slither|the cat sat down|a big red bus
Which is an adverb of frequency?|often|quickly|outside
Which is an adverbial of time?|later that day|under the table|with great care
Which is an adverbial of place?|behind the shed|after a while|very gently
`),
  explore: q(String.raw`
Which planet is known as the Red Planet?|Mars|Venus|Jupiter
Which planet has the most obvious rings?|Saturn|Mercury|Mars
How many planets are in our solar system?|8|9|12
Which planet is farthest from the Sun?|Neptune|Saturn|Mars
The Sun, Earth and Moon are roughly what shape?|spheres|discs|cubes
Who suggested that the planets go round the Sun?|Copernicus|Darwin|Shakespeare
Roughly how long does Earth take to spin once?|24 hours|24 days|one year
A pulley makes it easier to...|lift things|see things|heat things
Gears are used to...|pass on turning motion|filter water|measure heat
Which surface would give the most friction?|sandpaper|ice|polished glass
Which object has the most air resistance?|an open parachute|a dart|a marble
Which scientist is linked with the idea of gravity?|Isaac Newton|Louis Braille|Florence Nightingale
Which material is an electrical conductor?|copper|rubber|wood
Which of these will dissolve in water?|salt|sand|a pebble
Which is an irreversible change?|frying an egg|freezing water|melting butter
Which process turns steam back into water?|condensation|evaporation|melting
At what temperature does pure water freeze?|0°C|10°C|100°C
At what temperature does pure water boil at sea level?|100°C|50°C|0°C
Which animal is an amphibian?|a newt|a lizard|a crocodile
Which animal is a reptile?|a snake|a toad|a salamander
Which of these is an invertebrate?|a worm|a frog|a sparrow
Which part of a flower makes pollen?|the anther|the sepal|the root
Which organs help you breathe?|the lungs|the kidneys|the liver
What carries blood back towards the heart?|veins|arteries|nerves
What protects your brain?|the skull|the ribs|the spine
Which food group helps build muscles?|protein|sugar|salt
Which river is usually called the longest in the world?|the Nile|the Thames|the Seine
Which is the largest ocean?|the Pacific|the Atlantic|the Indian
Which is the largest continent?|Asia|Europe|Australia
Which is the smallest continent?|Australia|Africa|South America
The imaginary line around the middle of Earth is the...|Equator|Prime Meridian|Arctic Circle
Which imaginary line runs through Greenwich?|the Prime Meridian|the Equator|the Tropic of Cancer
Lines that run east to west round the globe are lines of...|latitude|longitude|altitude
Which is the capital of France?|Paris|Lyon|Madrid
Which is the capital of Italy?|Rome|Venice|Athens
Which is the capital of Spain?|Madrid|Barcelona|Lisbon
Which is the capital of Northern Ireland?|Belfast|Dublin|Derry
Which mountain is the highest in England?|Scafell Pike|Ben Nevis|Snowdon
What comes out of a volcano and flows down it?|lava|magnetite|sleet
Molten rock underground is called...|magma|lava flow|sediment
A very dry area with little rain is a...|desert|marsh|rainforest
The Amazon rainforest is mostly in which country?|Brazil|India|Kenya
Which ancient people built pyramids at Giza?|the Egyptians|the Romans|the Vikings
Which people built Hadrian's Wall?|the Romans|the Normans|the Tudors
Which country did the ancient Olympic Games come from?|Greece|Egypt|China
How many wives did Henry VIII have?|6|2|8
Which queen came to the throne in 1837?|Victoria|Elizabeth I|Anne
In which year did the Great Fire of London happen?|1666|1066|1966
In which years was the Second World War?|1939 to 1945|1914 to 1918|1966 to 1970
Which playwright wrote Romeo and Juliet?|Shakespeare|Dickens|Roald Dahl
Which instrument has 88 keys on a full-size model?|the piano|the flute|the violin
Which colours mix to make green?|blue and yellow|red and blue|red and white
In computing, a list of instructions is an...|algorithm|avatar|icon
Fixing mistakes in a program is called...|debugging|downloading|deleting
A strong password should be...|long and hard to guess|your first name|the word password
What is the name of our galaxy?|the Milky Way|Andromeda|the Plough
What orbits a planet?|a moon|a star|a galaxy
Why does the Moon seem to shine?|it reflects sunlight|it makes its own light|it is on fire
What causes the seasons?|the tilt of Earth's axis|clouds moving|the Moon's shadow
Who was the first person in space?|Yuri Gagarin|Neil Armstrong|Tim Peake
In which year did people first walk on the Moon?|1969|1945|1999
Friction between your hands makes them...|warmer|colder|lighter
Weight is measured in newtons; mass is measured in...|kilograms|litres|metres
A magnet will attract...|a steel paper clip|a plastic ruler|a wooden spoon
Two north poles of magnets will...|repel|attract|melt
Which makes a circuit complete?|an unbroken loop of conductors|a gap in the wire|no power source
What does a switch do in a circuit?|opens or closes it|makes electricity|stores water
Sound travels as...|vibrations|rays of light|drops
The Sun's light takes about how long to reach us?|8 minutes|8 seconds|8 days
Which gas do plants take in to make food?|carbon dioxide|helium|hydrogen only
Plants make their own food by...|photosynthesis|digestion|evaporation
The green pigment in leaves is...|chlorophyll|keratin|calcium
In a food chain, the producer is usually...|a green plant|a hawk|a mushroom
Animals with backbones are called...|vertebrates|invertebrates|molluscs
How many chambers does a human heart have?|4|2|6
Which teeth are mainly for grinding food?|molars|incisors|canines
Where does most digestion of food finish?|the small intestine|the mouth|the lungs
Which Roman city was buried by Mount Vesuvius?|Pompeii|Athens|Carthage
Which Tudor queen was Henry VIII's daughter?|Elizabeth I|Victoria|Boudicca
Who led a revolt against the Romans in Britain?|Boudicca|Cleopatra|Matilda
Which king put his seal to Magna Carta in 1215?|John|Harold|Charles I
The ancient Egyptians wrote using...|hieroglyphs|runes|emojis
Which river runs through ancient Egypt?|the Nile|the Amazon|the Danube
Which river runs through London?|the Thames|the Severn|the Mersey
Which sea lies between Britain and Norway?|the North Sea|the Irish Sea|the Black Sea
In which continent is Peru?|South America|Africa|Asia
Which is the largest hot desert?|the Sahara|the Gobi|the Kalahari
A place where fresh and salt water mix near a river's end is an...|estuary|oasis|iceberg
Wearing away of rock by water or wind is...|erosion|condensation|germination
Rain, snow and hail are types of...|precipitation|evaporation|pollination
A contour line on a map joins places of the same...|height|temperature|name
On a map, a key explains...|what the symbols mean|who drew it|how old you are
Which Italian artist painted the Mona Lisa?|Leonardo da Vinci|Vincent van Gogh|Claude Monet
Who invented a raised-dot system for reading by touch?|Louis Braille|Samuel Morse|Alexander Bell
Who is linked with the theory of evolution by natural selection?|Charles Darwin|Isaac Newton|Galileo
Which scientist pioneered research on radioactivity?|Marie Curie|Ada Lovelace|Mary Anning
Mary Anning is famous for finding...|fossils|planets|vaccines
Ada Lovelace is remembered for early work on...|computer programming|flying machines|medicine
A repeated set of instructions in code is a...|loop|bug|pixel
A device that connects your home to the internet is a...|router|printer|monitor
Information that could identify you online should be...|kept private|posted widely|sent to strangers
`) };
  return { 2:Y2, 5:Y5 };
})();
// The questions for this player's year.
const POOL = BANK_ALL[PLAYER.year === 5 ? 5 : 2];
// Picks n questions, never-seen ones first and then the ones seen longest ago.
function fresh(list, n, id = q => q[0] + "|" + q[1]) {
  const seen = Store.get("seen", []), when = new Map(seen.map((k, i) => [k, i]));
  const order = list.map(q => [when.has(id(q)) ? when.get(id(q)) : -1, Math.random(), q]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const out = [], used = new Set();
  for (const [, , q] of order) { if (out.length >= n) break; if (!used.has(id(q))) { used.add(id(q)); out.push(q); } }
  remember(out.map(id));
  return out;
}
function remember(ids) { Store.set("seen", [...Store.get("seen", []).filter(k => !ids.includes(k)), ...ids].slice(-2000)); }
