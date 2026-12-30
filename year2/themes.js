// To add a theme, copy an entry.
const THEMES = [
 {
  "id": "island",
  "name": "🏝️ Explorer Island",
  "seasonal": false,
  "bg": "#10305c",
  "land": "#2b8a5b",
  "places": [
   [
    "Number Volcano",
    "🌋"
   ],
   [
    "Word Cove",
    "🐚"
   ],
   [
    "Story Woods",
    "🌳"
   ],
   [
    "Lookout Point",
    "🔭"
   ]
  ],
  "parts": [
   "🚀",
   "🛰️",
   "👨‍🚀",
   "🪐"
  ],
  "goal": "Finish all four places to launch the rocket.",
  "finale": "3, 2, 1... blast off!"
 },
 {
  "id": "forest",
  "name": "🌲 Forest Adventure",
  "seasonal": false,
  "bg": "#12301f",
  "land": "#4d7c32",
  "places": [
   [
    "Acorn Hollow",
    "🌰"
   ],
   [
    "Whisper Glade",
    "🍄"
   ],
   [
    "Owl's Library",
    "🦉"
   ],
   [
    "River Crossing",
    "🛶"
   ]
  ],
  "parts": [
   "🪵",
   "🪜",
   "🏠",
   "🏮"
  ],
  "goal": "Finish all four places to build the treehouse.",
  "finale": "Your treehouse is built!"
 },
 {
 "id": "sky",
 "name": "✈️ Sky Explorers",
 "seasonal": false,
 "bg": "#123a6b",
 "land": "#5a8fc4",
 "places": [
  [
   "Control Tower",
   "🗼"
  ],
  [
   "Cloud Library",
   "☁️"
  ],
  [
   "Map Room",
   "🗺️"
  ],
  [
   "Hangar",
   "🔧"
  ]
 ],
 "parts": [
  "🛞",
  "🪽",
  "⚙️",
  "✈️"
 ],
 "goal": "Finish all four places to build your plane.",
 "finale": "Chocks away! Your plane takes off!"
},
 {
 "id": "london",
 "name": "🏰 Old London 1666",
 "seasonal": false,
 "bg": "#3a1f14",
 "land": "#8a5a2b",
 "places": [
  [
   "Pudding Lane",
   "🥧"
  ],
  [
   "River Thames",
   "🛶"
  ],
  [
   "Diary Desk",
   "📜"
  ],
  [
   "St Paul's",
   "⛪"
  ]
 ],
 "parts": [
  "🧱",
  "🪜",
  "🏠",
  "🔔"
 ],
 "goal": "Finish all four places to rebuild the street.",
 "finale": "The street is rebuilt, in stone this time!"
},
 {
  "id": "newyear",
  "name": "🎆 New Year Party",
  "seasonal": true,
  "bg": "#1b1038",
  "land": "#5b3a8c",
  "places": [
   [
    "Countdown Clock",
    "🕛"
   ],
   [
    "Balloon Hall",
    "🎈"
   ],
   [
    "Wish Tree",
    "🎋"
   ],
   [
    "Party Table",
    "🥳"
   ]
  ],
  "parts": [
   "🎇",
   "🎆",
   "✨",
   "🎉"
  ],
  "goal": "Finish all four to start the firework show.",
  "finale": "Happy New Year! What a show!"
 },
 {
  "id": "easter",
  "name": "🐣 Easter Egg Hunt",
  "seasonal": true,
  "bg": "#2a5d78",
  "land": "#7cab4a",
  "places": [
   [
    "Daffodil Field",
    "🌼"
   ],
   [
    "Bunny Burrow",
    "🐇"
   ],
   [
    "Chick Coop",
    "🐥"
   ],
   [
    "Blossom Tree",
    "🌸"
   ]
  ],
  "parts": [
   "🥚",
   "🧺",
   "🐣",
   "🍫"
  ],
  "goal": "Finish all four to fill your basket.",
  "finale": "Your basket is full of eggs!"
 },
 {
  "id": "summer",
  "name": "🏖️ Summer Holiday",
  "seasonal": true,
  "bg": "#0b6e99",
  "land": "#c99a45",
  "places": [
   [
    "Sandcastle Bay",
    "🏰"
   ],
   [
    "Rock Pools",
    "🦀"
   ],
   [
    "Ice Cream Hut",
    "🍦"
   ],
   [
    "Lighthouse",
    "⛵"
   ]
  ],
  "parts": [
   "🪣",
   "⛱️",
   "🏄",
   "🍉"
  ],
  "goal": "Finish all four for the perfect beach day.",
  "finale": "Best beach day ever!"
 },
 {
  "id": "autumn",
  "name": "🍂 Autumn Harvest",
  "seasonal": true,
  "bg": "#4a2c12",
  "land": "#a35a1f",
  "places": [
   [
    "Apple Orchard",
    "🍎"
   ],
   [
    "Leaf Pile",
    "🍁"
   ],
   [
    "Conker Lane",
    "🌰"
   ],
   [
    "Harvest Barn",
    "🌽"
   ]
  ],
  "parts": [
   "🛒",
   "🎃",
   "🥧",
   "🍏"
  ],
  "goal": "Finish all four to load the harvest cart.",
  "finale": "What a bumper harvest!"
 },
 {
  "id": "halloween",
  "name": "🎃 Halloween Night",
  "seasonal": true,
  "bg": "#1d1030",
  "land": "#6b3f7a",
  "places": [
   [
    "Pumpkin Patch",
    "🎃"
   ],
   [
    "Friendly Ghost House",
    "👻"
   ],
   [
    "Potion Lab",
    "🧪"
   ],
   [
    "Bat Cave",
    "🦇"
   ]
  ],
  "parts": [
   "🧹",
   "🎩",
   "🐈‍⬛",
   "🌕"
  ],
  "goal": "Finish all four for a moonlit broom ride.",
  "finale": "Whoosh! Off you fly!"
 },
 {
  "id": "christmas",
  "name": "🎄 Christmas Eve",
  "seasonal": true,
  "bg": "#101a3c",
  "land": "#2f6e55",
  "places": [
   [
    "Present Workshop",
    "🎁"
   ],
   [
    "Stocking Cottage",
    "🧦"
   ],
   [
    "Christmas Tree Wood",
    "🎄"
   ],
   [
    "Snowman Hill",
    "⛄"
   ]
  ],
  "parts": [
   "🛷",
   "🦌",
   "🎅",
   "🌟"
  ],
  "goal": "Finish all four to send off the sleigh.",
  "finale": "Ho ho ho! The sleigh is away!"
 },
 {"id":"football","name":"⚽ Football Cup","seasonal":false,"bg":"#0d3b1e","land":"#2e8b3a","places":[["Penalty Spot","🥅"],["Changing Room","👕"],["Commentary Box","🎙️"],["Trophy Cabinet","🗄️"]],"parts":["👟","👕","⚽","🏆"],"goal":"Finish all four places to lift the cup.","finale":"GOAL! You've won the cup!"},
 {"id":"space","name":"🚀 Space Mission","seasonal":false,"bg":"#0b0b2e","land":"#3b3b7a","places":[["Launch Pad","🚀"],["Star Library","🌟"],["Moon Base","🌕"],["Planet Lab","🪐"]],"parts":["🛰️","👨‍🚀","🛸","🚀"],"goal":"Finish all four places to launch the mission.","finale":"3, 2, 1… lift off!"}
];
// Picks a theme to suit today's date; players can change it.
function seasonNow() {
  const d = new Date(), m = d.getMonth()+1, day = d.getDate();
  if ((m===12 && day>=27) || (m===1 && day<=10)) return "newyear";
  if (m===12) return "christmas";
  if (m===3 || m===4) return "easter";
  if (m===7 || m===8) return "summer";
  if (m===10 && day>=15) return "halloween";
  if (m===9 || m===10 || m===11) return "autumn";
  return "island";
}
