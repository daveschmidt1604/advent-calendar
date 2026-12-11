// 🎁 KAISLA edits this file – these are the surprises in DAVE's calendar.
//
// Each door can have:
//   title   – optional heading
//   message – optional text (use \n for a new line)
//   image   – optional photo; upload it to the images/dave folder and write e.g. "images/dave/day1.jpg"
//   quizzes – list of quizzes, each with a "type":
//     { type: "flag-hunt", country, code, answers, bonus }
//         – find other countries' flags hidden in a flag (code = 2-letter country code for the picture)
//     { type: "emoji-song", emoji, title, artist, accept }
//         – guess the song from emojis; the hint shows the artist
//     { type: "before-after", clues: [clue1, clue2], answer, link, accept }
//         – both answers joined by their shared word ("link"); the hint shows the link's length
//     { type: "who-am-i", label, clues, answer, image, accept }
//         – clues revealed one by one, 4/3/2/1 points; "image" (optional) becomes the last clue as a
//           silhouette and is shown in full afterwards
//     { type: "name-them-all", q, answers, bonus, aliases }
//         – type answers one at a time; common alternative country names are accepted automatically
//     { type: "volcano-country", name, country, image, fact }
//         – guess the volcano's country from the photo; the name and fun fact are revealed afterwards
//   "accept" (optional) lists extra accepted answers. Answers are fuzzy matched (case, accents,
//   punctuation, spaces, "the" and small typos are ignored).

const POKEMON_ART = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/";
const COMMONS = "https://upload.wikimedia.org/wikipedia/commons/thumb/";

function pokemon(answer, number, clues) {
  return { type: "who-am-i", label: "Who's that Pokémon?", answer, clues, image: POKEMON_ART + number + ".png" };
}

window.ADVENT_CALENDARS = window.ADVENT_CALENDARS || {};
window.ADVENT_CALENDARS.dave = {
  name: "Dave",
  from: "Kaisla",
  decorations: "cats", // cats, presents and stars around the doors

  doors: {
    1: {
      quizzes: [
        { type: "emoji-song", emoji: "🤢🐶", title: "Filthy Dog", artist: "Joost" },
        { type: "flag-hunt", country: "Iceland", code: "is",
          answers: ["Netherlands", "Luxembourg", "Croatia", "Paraguay", "France", "Costa Rica", "North Korea", "Malta", "Poland", "Indonesia", "Monaco", "Singapore"] },
        pokemon("Lucario", 448, [
          "I'm a Fighting and Steel type from Generation 4 (Sinnoh).",
          "I can sense and read the aura of every living thing.",
          "I evolve from Riolu when it's very friendly during the day.",
        ]),
      ],
    },
    2: {
      quizzes: [
        { type: "volcano-country", name: "Mount Fuji", country: "Japan",
          image: COMMONS + "f/f8/View_of_Mount_Fuji_from_%C5%8Cwakudani_20211202.jpg/960px-View_of_Mount_Fuji_from_%C5%8Cwakudani_20211202.jpg",
          fact: "At 3,776 m it's the country's highest mountain. It last erupted in 1707." },
        { type: "name-them-all", q: "Name all countries that border Finland by land.", answers: ["Sweden", "Norway", "Russia"] },
        { type: "before-after", clues: ["Chemistry teacher turned villain in Breaking Bad", "Volcanic island in the Bay of Plenty, also called Whakaari"],
          answer: "Walter White Island", link: "White" },
      ],
    },
    3: {
      quizzes: [
        { type: "flag-hunt", country: "Colombia", code: "co", answers: ["Ecuador", "Venezuela", "Haiti", "Liechtenstein"] },
        pokemon("Bulbasaur", 1, [
          "I'm a Grass and Poison type from Kanto.",
          "I'm number 001 in the National Pokédex.",
          "The seed on my back grows into a flower when I evolve into Ivysaur and then Venusaur.",
        ]),
        { type: "name-them-all", q: "Name all countries that start with H.", answers: ["Haiti", "Honduras", "Hungary"], bonus: ["Holy See"] },
      ],
    },
    4: {
      quizzes: [
        { type: "volcano-country", name: "Mount Etna", country: "Italy",
          image: COMMONS + "3/39/Mt_Etna_and_Catania1.jpg/960px-Mt_Etna_and_Catania1.jpg",
          fact: "It's one of the most active volcanoes on Earth. Locals on Sicily call it 'Mongibello'." },
        { type: "before-after", clues: ["The world's largest lizard", "Pink cactus fruit with black seeds"],
          answer: "Komodo Dragon Fruit", link: "Dragon" },
        { type: "emoji-song", emoji: "💃👑", title: "Dancing Queen", artist: "ABBA" },
      ],
    },
    5: {
      quizzes: [
        { type: "name-them-all", q: "Name all five Nordic countries.", answers: ["Denmark", "Finland", "Iceland", "Norway", "Sweden"] },
        pokemon("Magikarp", 129, [
          "I'm a pure Water type from Kanto, and I'm famously useless in battle.",
          "At first, the only move I know is Splash.",
          "A shady salesman sells me for 500 Pokédollars, and I evolve into the mighty Gyarados at level 20.",
        ]),
        { type: "before-after", clues: ["Jessie and James's villainous gang", "Football with rocket-powered cars"],
          answer: "Team Rocket League", link: "Rocket" },
      ],
    },
    6: {
      quizzes: [
        { type: "flag-hunt", country: "Russia", code: "ru", answers: ["Slovakia", "Slovenia", "Haiti", "Liechtenstein"] },
        { type: "emoji-song", emoji: "🎆", title: "Firework", artist: "Katy Perry" },
        { type: "volcano-country", name: "Mount Taranaki", country: "New Zealand",
          image: COMMONS + "b/b7/Mt_Taranaki.JPG/960px-Mt_Taranaki.JPG",
          fact: "It stood in for Mount Fuji in the film The Last Samurai, and in 2025 it was legally recognised as a person." },
      ],
    },
    7: {
      quizzes: [
        { type: "before-after", clues: ["Rovio's Finnish slingshot game (2009)", "Billie Eilish hit from 2024"],
          answer: "Angry Birds of a Feather", link: "Birds" },
        { type: "flag-hunt", country: "Uruguay", code: "uy", answers: ["Argentina", "Honduras", "Nicaragua", "El Salvador"] },
        { type: "name-them-all", q: "Name all countries with 'Guinea' in their name.",
          answers: ["Guinea", "Guinea-Bissau", "Equatorial Guinea", "Papua New Guinea"] },
      ],
    },
    8: {
      quizzes: [
        pokemon("Snorlax", 143, [
          "I'm a Normal type from Kanto, and I weigh 460 kg.",
          "All I do is eat and sleep, and I'm not bothered even if a few kilos of mouldy food end up in my stomach.",
          "I block the road, and you need a Poké Flute to wake me up.",
        ]),
        { type: "emoji-song", emoji: "👋⭐🍄", title: "Hei Supermario", artist: "Samuell", accept: ["Hei Super Mario"] },
        { type: "volcano-country", name: "Kilimanjaro", country: "Tanzania",
          image: COMMONS + "6/6c/Kilimanjaro_from_Amboseli.jpg/960px-Kilimanjaro_from_Amboseli.jpg",
          fact: "At 5,895 m it's Africa's highest mountain and the tallest free-standing mountain in the world." },
      ],
    },
    9: {
      quizzes: [
        { type: "name-them-all", q: "Name all countries ending in '-stan'.",
          answers: ["Afghanistan", "Kazakhstan", "Kyrgyzstan", "Pakistan", "Tajikistan", "Turkmenistan", "Uzbekistan"] },
        { type: "before-after", clues: ["Ice-cream dessert served in a long boat-shaped dish", "Hazelight's 2025 co-op game about two writers"],
          answer: "Banana Split Fiction", link: "Split" },
        { type: "emoji-song", emoji: "⚽👨👨", title: "Fussballmänner", artist: "Ikkimel", accept: ["Fußballmänner", "Fussballmaenner"] },
      ],
    },
    10: {
      quizzes: [
        { type: "flag-hunt", country: "Zimbabwe", code: "zw", answers: ["Germany", "Bolivia", "Ghana", "Ethiopia"] },
        pokemon("Rayquaza", 384, [
          "I'm a legendary Dragon and Flying type from Generation 3 (Hoenn).",
          "I live high up in the ozone layer and feed on meteoroids.",
          "I came down from the sky to calm Groudon and Kyogre, and I'm the mascot of Pokémon Emerald.",
        ]),
        { type: "volcano-country", name: "Teide", country: "Spain",
          image: COMMONS + "a/a5/Roque_Cinchado_und_Teide.jpg/960px-Roque_Cinchado_und_Teide.jpg",
          fact: "It's on Tenerife, and at 3,715 m it's the country's highest peak. Measured from the ocean floor, it's about 7,500 m tall." },
      ],
    },
    11: {
      quizzes: [
        { type: "before-after", clues: ["Fine powder blown out of an erupting volcano", "Pokémon trainer from Pallet Town"],
          answer: "Volcanic Ash Ketchum", link: "Ash" },
        { type: "volcano-country", name: "Mount Rainier", country: "USA",
          image: COMMONS + "f/f9/Rainier20200906.jpg/960px-Rainier20200906.jpg",
          fact: "It's the most glaciated peak in the contiguous United States, and it can be seen from Seattle on a clear day." },
        { type: "flag-hunt", country: "Sudan", code: "sd",
          answers: ["Yemen", "Egypt", "Syria", "Iraq", "Indonesia", "Monaco", "Singapore"] },
      ],
    },
    12: {
      quizzes: [
        { type: "name-them-all", q: "Name all countries that start with I.",
          answers: ["Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy"], bonus: ["Ivory Coast"] },
        pokemon("Eevee", 133, [
          "I'm a small Normal type from Kanto.",
          "My genes are so unstable that I can evolve into eight different Pokémon.",
          "Water, Thunder and Fire Stones turn me into Vaporeon, Jolteon and Flareon.",
        ]),
        { type: "emoji-song", emoji: "🧍🔙", title: "Stand Back", artist: "Jukka Poika" },
      ],
    },
    13: {
      quizzes: [
        { type: "before-after", clues: ["Wyoming national park on top of a supervolcano", "Ancient stone circle in England"],
          answer: "Yellowstonehenge", link: "Stone" },
        { type: "volcano-country", name: "Mayon", country: "Philippines",
          image: COMMONS + "0/0f/Mount_Mayon_Cagsawa_field_view_close-up_%28Busay%2C_Daraga%2C_Albay%3B_04-21-2023%29.jpg/960px-Mount_Mayon_Cagsawa_field_view_close-up_%28Busay%2C_Daraga%2C_Albay%3B_04-21-2023%29.jpg",
          fact: "It's famous for its almost perfectly symmetrical cone, and it's the most active volcano in its country." },
        pokemon("Piplup", 393, [
          "I'm a Water type and one of the starters of Generation 4 (Sinnoh).",
          "I'm very proud, and I often refuse food from my trainer.",
          "I'm a small penguin who evolves into Prinplup and then Empoleon.",
        ]),
      ],
    },
    14: {
      quizzes: [
        { type: "flag-hunt", country: "Åland", code: "ax", answers: ["Ukraine", "Romania", "Chad", "Andorra", "Moldova"] },
        { type: "emoji-song", emoji: "🏖️🌪️", title: "Sandstorm", artist: "Darude (Finland!)" },
        { type: "name-them-all", q: "Name all countries that border Germany.",
          answers: ["Denmark", "Poland", "Czech Republic", "Austria", "Switzerland", "France", "Luxembourg", "Belgium", "Netherlands"] },
      ],
    },
    15: {
      quizzes: [
        { type: "volcano-country", name: "Popocatépetl", country: "Mexico",
          image: COMMONS + "a/a5/Mexico-Popocatepetl.jpg/960px-Mexico-Popocatepetl.jpg",
          fact: "Its name means 'Smoking Mountain' in Nahuatl, and it stands only about 70 km from the capital." },
        { type: "emoji-song", emoji: "😈🧍", title: "Bad Guy", artist: "Billie Eilish" },
        { type: "before-after", clues: ["Mobile game for catching Pokémon in the real world", "Pet Shop Boys hit from 1993"],
          answer: "Pokémon Go West", link: "Go" },
      ],
    },
    16: {
      quizzes: [
        { type: "name-them-all", q: "Name all countries that start with N.",
          answers: ["Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Korea", "North Macedonia", "Norway"] },
        { type: "flag-hunt", country: "South Africa", code: "za",
          answers: ["Hungary", "Tajikistan", "Sierra Leone", "Indonesia", "Monaco", "Singapore"] },
        pokemon("Charizard", 6, [
          "I'm a Fire and Flying type from Kanto. I look like a dragon, but I'm not a Dragon type.",
          "I fly around the sky looking for strong opponents, and my breath is hot enough to melt boulders.",
          "I'm the final evolution of Charmander, and Ash's one famously disobeyed him.",
        ]),
      ],
    },
    17: {
      quizzes: [
        { type: "flag-hunt", country: "Greece", code: "gr",
          answers: ["Argentina", "Honduras", "Nicaragua", "El Salvador", "Guatemala"] },
        { type: "before-after", clues: ["Guns N' Roses hit from 1987", "Block-building game with creepers"],
          answer: "Sweet Child O' Minecraft", link: "Mine", accept: ["Sweet Child of Minecraft"] },
        { type: "volcano-country", name: "Cotopaxi", country: "Ecuador",
          image: COMMONS + "2/20/Cotopaxi_volcano_2008-06-27T1322.jpg/960px-Cotopaxi_volcano_2008-06-27T1322.jpg",
          fact: "At 5,897 m it's one of the highest active volcanoes in the world, and it has a glacier even though it's close to the equator." },
      ],
    },
    18: {
      quizzes: [
        pokemon("Mewtwo", 150, [
          "I'm a legendary Psychic type from Kanto.",
          "Scientists created me by gene splicing in a lab on Cinnabar Island.",
          "I'm a clone of a Mythical Pokémon, and I starred in the very first Pokémon movie.",
        ]),
        { type: "emoji-song", emoji: "🟣🌧️", title: "Purple Rain", artist: "Prince" },
        { type: "name-them-all", q: "Name all countries in South America.",
          answers: ["Argentina", "Bolivia", "Brazil", "Chile", "Colombia", "Ecuador", "Guyana", "Paraguay", "Peru", "Suriname", "Uruguay", "Venezuela"] },
      ],
    },
    19: {
      quizzes: [
        { type: "flag-hunt", country: "Denmark", code: "dk",
          answers: ["Austria", "Lebanon", "Peru", "Canada", "Malta", "Poland", "Indonesia", "Monaco", "Singapore"], bonus: ["Latvia"] },
        { type: "name-them-all", q: "Name all landlocked countries in Europe.",
          answers: ["Andorra", "Austria", "Belarus", "Czech Republic", "Hungary", "Liechtenstein", "Luxembourg", "Moldova", "North Macedonia", "San Marino", "Serbia", "Slovakia", "Switzerland", "Vatican City"],
          bonus: ["Kosovo"] },
        { type: "volcano-country", name: "Mount Bromo", country: "Indonesia",
          image: COMMONS + "8/8e/Bromo-Semeru-Batok-Widodaren.jpg/960px-Bromo-Semeru-Batok-Widodaren.jpg",
          fact: "During the yearly Yadnya Kasada festival, the local Tengger people throw offerings of food and flowers into its smoking crater." },
      ],
    },
    20: {
      quizzes: [
        { type: "before-after", clues: ["Natural pool heated by volcanic heat", "Crispy fried roll from Asian cuisine"],
          answer: "Hot Spring Roll", link: "Spring" },
        { type: "emoji-song", emoji: "🐄❗", title: "MOOO!", artist: "Doja Cat", accept: ["Moo"] },
        pokemon("Ditto", 132, [
          "I'm a pure Normal type from Kanto.",
          "I can rearrange my cells to copy anything I see.",
          "I'm a purple blob who transforms into other Pokémon, and I can breed with almost all of them.",
        ]),
      ],
    },
    21: {
      quizzes: [
        { type: "name-them-all", q: "Name all countries whose land the equator crosses.",
          answers: ["Ecuador", "Colombia", "Brazil", "São Tomé and Príncipe", "Gabon", "Republic of the Congo", "DR Congo", "Uganda", "Kenya", "Somalia", "Indonesia"],
          bonus: ["Maldives", "Kiribati"] },
        { type: "volcano-country", name: "Villarrica", country: "Chile",
          image: COMMONS + "6/61/Puc%C3%B3n%2C_2019_%2801%29%2C_Volc%C3%A1n_Villarrica.jpg/960px-Puc%C3%B3n%2C_2019_%2801%29%2C_Volc%C3%A1n_Villarrica.jpg",
          fact: "It's one of the few volcanoes in the world with a lava lake in its crater, and tourists climb it from the town of Pucón." },
        pokemon("Dratini", 147, [
          "I'm a pure Dragon type from Kanto.",
          "For a long time people thought I was only a myth, and I shed my skin as I grow.",
          "I'm a small blue sea serpent who evolves into Dragonair and then Dragonite.",
        ]),
      ],
    },
    22: {
      quizzes: [
        { type: "emoji-song", emoji: "🧊🧊👶", title: "Ice Ice Baby", artist: "Vanilla Ice" },
        { type: "before-after", clues: ["Australian actress who played Barbie in 2023", "Ex-Take That singer of 'Angels'"],
          answer: "Margot Robbie Williams", link: "Robbie" },
        { type: "flag-hunt", country: "the Faroe Islands", code: "fo",
          answers: ["Russia", "Slovakia", "Slovenia", "Serbia", "Haiti", "Liechtenstein"] },
      ],
    },
    23: {
      quizzes: [
        { type: "name-them-all", q: "Name all countries that start with M.",
          answers: ["Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar"] },
        { type: "volcano-country", name: "Fagradalsfjall", country: "Iceland",
          image: COMMONS + "0/09/Fagradalsfjall_volcanic_eruption_-_2021.jpg/960px-Fagradalsfjall_volcanic_eruption_-_2021.jpg",
          fact: "Its 2021 eruption was the first on the Reykjanes peninsula in about 800 years, and thousands of people hiked out to watch the lava." },
        pokemon("Lapras", 131, [
          "I'm a Water and Ice type from Kanto.",
          "I love to ferry people across the sea on my back, and I sing beautifully.",
          "An employee of Silph Co. gives me to you as a gift.",
        ]),
      ],
    },
    24: {
      title: "Merry Christmas!",
      quizzes: [
        { type: "before-after", clues: ["Kiwi corner-shop chain with a cheeky grocer mascot", "√, the opposite of squaring a number"],
          answer: "Four Square Root", link: "Square" },
        { type: "emoji-song", emoji: "⛄", title: "Snowman", artist: "Sia" },
        { type: "flag-hunt", country: "Norway", code: "no",
          answers: ["Netherlands", "Luxembourg", "Croatia", "Paraguay", "France", "Thailand", "Malta", "Poland", "Indonesia", "Monaco", "Singapore"] },
      ],
    },
  },
};
