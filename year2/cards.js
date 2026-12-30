// Just-for-fun creature cards. Stats are made up: [Speed, Strength, Cuteness, Magic, Brains], then pet name, snack and special move.
const STAT_NAMES = ["⚡ Speed","💪 Strength","💖 Cuteness","✨ Magic","🧠 Brains"];
const CARDS = {
 "Buzzy bee":[72,15,70,40,66,"Bizz","honey on toast","The Waggle Dance"], "Lucky ladybird":[35,12,78,90,45,"Dot","strawberry crumbs","Seven-Spot Wish"],
 "Jumpy frog":[68,30,60,35,50,"Pip","lily pad pancakes","Mega Leap"], "Nutty squirrel":[84,28,82,20,76,"Hazel","acorn crunch","Where Did I Put It?"],
 "Sleepy hedgehog":[18,34,92,30,55,"Bramble","blackberries","Snuggle Ball"], "Wiggly octopus":[55,62,58,45,96,"Inky","shell pasta","Eight-Arm Tidy Up"],
 "Snappy crab":[44,70,40,15,48,"Pinch","seaweed crisps","Sideways Sprint"], "Steady turtle":[12,66,68,50,80,"Sheldon","lettuce wraps","Slow and Sure"],
 "Puddle duck":[46,25,76,20,42,"Splish","peas","Puddle Cannonball"], "Bouncy bunny":[88,22,95,35,52,"Clover","carrot cake","Triple Binky"],
 "Clever fox":[82,45,74,48,93,"Rusty","cheese sandwiches","Sneaky Shortcut"], "Waddle penguin":[30,40,90,25,62,"Waddles","fish fingers","Belly Slide"],
 "Tall giraffe":[60,72,66,18,64,"Stretch","leaf salad","Over-the-Top Peek"], "Gentle elephant":[40,97,72,42,91,"Ellie","buns","Trunk Shower"],
 "Hoppy kangaroo":[86,75,65,12,54,"Joey","trail mix","Pocket Surprise"], "Splashy dolphin":[90,58,80,55,95,"Echo","sardine snacks","Sunset Flip"],
 "Chatty parrot":[58,20,70,38,85,"Mango","fruit salad","Copycat Echo"], "Speedy snail":[99,8,64,70,40,"Turbo","cucumber","Turbo Trail"],
 "Smiley croc":[52,88,36,22,57,"Grinner","sausage rolls","Big Toothy Grin"], "Snoozy sloth":[4,48,88,60,58,"Dozy","hibiscus tea","Power Nap"],
 "Big whale":[50,98,62,65,88,"Bubbles","krill soup","Ocean Song"], "Galloping pony":[89,68,84,34,60,"Biscuit","apples","Rainbow Gallop"],
 "Pink flamingo":[48,24,75,44,46,"Rosie","prawn cocktail","One-Leg Balance"], "Munchy panda":[20,76,94,28,55,"Bao","bamboo sticks","Roly Poly"],
 "Cuddly koala":[16,35,98,32,50,"Kiki","eucalyptus leaves","Tree Hug"], "Stripy zebra":[85,64,68,26,61,"Zigzag","crunchy oats","Stripe Dazzle"],
 "Desert camel":[54,82,48,30,67,"Sandy","date squares","Endless Trek"], "Night bat":[78,26,59,66,72,"Echo-Boo","mango slices","Upside-Down Snooze"],
 "Jewel peacock":[52,38,88,86,70,"Sapphire","ruby berries","Sparkle Fan"], "Silver shark":[95,90,45,40,74,"Flash","tuna melts","Torpedo Dash"],
 "Sky eagle":[97,78,55,52,82,"Captain","mountain jerky","Loop the Loop"], "Golden tiger":[92,93,79,58,73,"Blaze","golden pancakes","Thunder Roar"],
 "Moon owl":[64,42,82,92,99,"Luna","moon biscuits","Midnight Wisdom"], "Frost seal":[56,50,96,80,63,"Flurry","ice lollies","Snowflake Spin"],
 "Fire dragon":[94,99,70,97,84,"Ember","toasted marshmallows","Rainbow Flame"], "Star unicorn":[91,74,99,100,90,"Stella","stardust sprinkles","Wish Gallop"],
 "Mighty T-rex":[76,100,66,54,48,"Rocky","enormous burgers","Earth-Shaking Stomp"]
};
