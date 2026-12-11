// 🎁 DAVE edits this file – these are the surprises in KAISLA's calendar.
//
// Each door can have:
//   title   – optional heading
//   message – optional text (use \n for a new line)
//   image   – optional photo; upload it to the images/kaisla folder and write e.g. "images/kaisla/day1.jpg"
//   quiz    – list of questions: { category, q, a, clues, accept } – the answer is hidden behind a
//             "Show answer" button; "clues" (optional) are revealed one at a time; "accept" (optional)
//             is a list of answers that the input box checks (no box if left out)
//   music   – the day's music question, one of:
//               { type: "missing", title, artist }                 – guess the title from a masked version
//               { type: "lyric", lyric, title, artist, album }     – guess the song from a lyric line
//               { type: "fact" | "special", q, a, clue, accept }   – plain question; "accept" (optional) is a
//                                                                    list of answers that the input box checks
//   flag    – the country for the day's flag-drawing game: { name, code } (code = 2-letter country code)
//   gift    – a wrapped gift card: { title, message, link, button } – the link button appears after unwrapping

window.ADVENT_CALENDARS = window.ADVENT_CALENDARS || {};
window.ADVENT_CALENDARS.kaisla = {
  name: "Kaisla",
  from: "Dave",
  decorations: "gingerbread", // gingerbread people, tonttu, candy canes … and a few secret peas

  doors: {
    1: {
      quiz: [{ category: "Friends", q: "Who ends up taking over Ugly Naked Guy's apartment?", a: "Ross",
        clues: ["It's one of the six friends.", "He needed a place after his divorce from Emily."],
        accept: ["Ross", "Ross Geller"] }],
      music: { type: "missing", title: "Rolling in the Deep", artist: "Adele" },
      flag: { name: "Japan", code: "jp" },
    },
    2: {
      quiz: [{
        category: "Harry Potter",
        q: "Decode the inscription on the Mirror of Erised: \"Erised stra ehru oyt ube cafru oyt on wohsi.\"",
        a: "\"I show not your face but your heart's desire\" (read backwards)",
        clues: ["\"Erised\" is \"desire\" spelled backwards.", "Read the whole sentence backwards, letter by letter – it starts with \"I show not…\""],
        accept: ["I show not your face but your heart's desire", "I show not your face but your hearts desire"],
      }],
      music: { type: "fact", q: "With which song did Måneskin win Eurovision 2021?", a: "Zitti e buoni", clue: "The title is Italian and starts with Z.", accept: ["Zitti e buoni"] },
      flag: { name: "France", code: "fr" },
    },
    3: {
      quiz: [{ category: "Geography", q: "Which country is completely surrounded by South Africa?", a: "Lesotho",
        clues: ["It's a mountain kingdom – its lowest point is higher than any other country's.", "Its capital is Maseru, and its name starts with L."],
        accept: ["Lesotho"] }],
      music: { type: "lyric", lyric: "Tomorrow I will come back, leader of the whole pack", title: "Throne", artist: "Bring Me the Horizon", album: "Album \"That's the Spirit\" (2015)" },
      flag: { name: "Sweden", code: "se" },
    },
    4: {
      quiz: [{ category: "Friends", q: "Chandler's job involves the WENUS. What does WENUS stand for?", a: "Weekly Estimated Net Usage Systems",
        clues: ["It's boring data-processing jargon – it's about how much is used each week.", "W = Weekly, E = Estimated."],
        accept: ["Weekly Estimated Net Usage Systems", "Weekly Estimated Net Usage System"] }],
      music: { type: "special", q: "BEHM is a stage name taken from her own name. What's her real first name?", a: "Rita (Rita Marketta Behm)", clue: "Four letters, starts with R.", accept: ["Rita"] },
      flag: { name: "Italy", code: "it" },
    },
    5: {
      quiz: [{ category: "Harry Potter", q: "Give Dumbledore's full name – all five parts.", a: "Albus Percival Wulfric Brian Dumbledore",
        clues: ["You know the first and the last: Albus … Dumbledore.", "The three middle names start with P, W and B – and the B one is surprisingly ordinary."],
        accept: ["Albus Percival Wulfric Brian Dumbledore"] }],
      music: { type: "missing", title: "Can You Feel My Heart", artist: "Bring Me the Horizon" },
      flag: { name: "Germany", code: "de" },
    },
    6: {
      quiz: [{ category: "Geography", q: "What is the southernmost capital city of a sovereign country in the world?", a: "Wellington, New Zealand",
        clues: ["It's in Oceania.", "It shares its name with a famous duke – and a beef dish."],
        accept: ["Wellington", "Wellington New Zealand"] }],
      music: { type: "fact", q: "In 2013, Haloo Helsinki! became the first Finnish artist to do what on the Finnish radio chart?", a: "Have four singles in a row reach number one", clue: "It has to do with the top spot – more than once." },
      flag: { name: "Canada", code: "ca" },
    },
    7: {
      quiz: [{ category: "Harry Potter", q: "What is the number of Harry's vault at Gringotts?", a: "687",
        clues: ["It's a three-digit number.", "It starts with 6 and ends with 7."],
        accept: ["687", "Vault 687"] }],
      music: { type: "special", q: "Which song is this? 🔥🌧️", a: "Set Fire to the Rain", clue: "It's by Adele.", accept: ["Set Fire to the Rain"] },
      flag: { name: "Greece", code: "gr" },
    },
    8: {
      quiz: [{ category: "Friends", q: "What is Rachel's actual favourite movie – and which one does she pretend it is?", a: "Weekend at Bernie's; she claims Dangerous Liaisons",
        clues: ["Her real favourite is a 1989 comedy where two guys carry their dead boss around.", "The one she pretends to love is a period drama with Glenn Close and John Malkovich."] }],
      music: { type: "lyric", lyric: "Because I'm the devil who's searching for redemption", title: "I Wanna Be Your Slave", artist: "Måneskin", album: "Album \"Teatro d'ira – Vol. I\" (2021)" },
      flag: { name: "Switzerland", code: "ch" },
    },
    9: {
      quiz: [{ category: "Geography", q: "Which country has the longest coastline in the world?", a: "Canada",
        clues: ["It's in the Americas.", "Its coast touches three oceans: the Atlantic, the Pacific and the Arctic."],
        accept: ["Canada"] }],
      music: { type: "missing", title: "Trip Switch", artist: "Nothing But Thieves" },
      flag: { name: "Chile", code: "cl" },
    },
    10: {
      quiz: [{ category: "Harry Potter", q: "What breed of dog is Ron's Patronus?", a: "Jack Russell terrier",
        clues: ["It's a small, very energetic terrier.", "Its first name is shared with a certain Captain Sparrow."],
        accept: ["Jack Russell terrier", "Jack Russell", "Jack Russel terrier", "Jack Russel"] }],
      music: { type: "fact", q: "Bring Me the Horizon's name comes from a line in a famous movie. Which movie, and who says it?", a: "Pirates of the Caribbean – Captain Jack Sparrow", clue: "Think pirates." },
      flag: { name: "Ireland", code: "ie" },
    },
    11: {
      quiz: [{ category: "Friends", q: "What's the name of Joey's agent?", a: "Estelle Leonard",
        clues: ["She's an older, chain-smoking woman with a raspy voice.", "Her first name starts with E."],
        accept: ["Estelle Leonard", "Estelle"] }],
      music: { type: "lyric", lyric: "Ja sun käsi liikkuu kuin siipi kolibrilla", title: "Reiviluola", artist: "Haloo Helsinki!", album: "Single from 2021" },
      flag: { name: "Brazil", code: "br" },
    },
    12: {
      quiz: [{ category: "Harry Potter", q: "What was the password to Gryffindor Tower on Harry's very first night at Hogwarts?", a: "Caput Draconis",
        clues: ["It's Latin.", "It means \"dragon's head\"."],
        accept: ["Caput Draconis"] }],
      music: { type: "missing", title: "Sata vuotta", artist: "BEHM" },
      flag: { name: "Denmark", code: "dk" },
    },
    13: {
      quiz: [{ category: "Geography", q: "Which river flows through Vienna, Budapest and Belgrade?\n(a) Rhine  (b) Danube  (c) Elbe", a: "(b) The Danube",
        clues: ["It's the second-longest river in Europe.", "Johann Strauss wrote a famous waltz about it – \"The Blue …\""],
        accept: ["Danube", "b", "b Danube", "b the Danube", "Danube river"] }],
      music: { type: "special", q: "\"Måneskin\" is a Danish word. What does it mean – and why is a band from Rome named in Danish?", a: "Moonlight – bassist Victoria De Angelis has Danish roots", clue: "Look up at night." },
      flag: { name: "Netherlands", code: "nl" },
    },
    14: {
      quiz: [{ category: "Friends", q: "Monica's apartment number changes during the series. From what to what?", a: "From 5 to 20",
        clues: ["The first number is a single digit.", "The new number is exactly four times the old one."],
        accept: ["5 to 20", "from 5 to 20", "5 and 20", "5 20"] }],
      music: { type: "fact", q: "Which English seaside town is Nothing But Thieves from?", a: "Southend-on-Sea (Essex)", clue: "It's in Essex, and it's literally at the end of something." },
      flag: { name: "Austria", code: "at" },
    },
    15: {
      quiz: [{ category: "Harry Potter", q: "The shredded skin of which snake goes into Polyjuice Potion?", a: "Boomslang",
        clues: ["It's a venomous African tree snake.", "Its name is Afrikaans for \"tree snake\" and starts with B."],
        accept: ["Boomslang"] }],
      music: { type: "missing", title: "Jos mun pokka pettää", artist: "Haloo Helsinki!" },
      flag: { name: "Belgium", code: "be" },
    },
    16: {
      quiz: [{ category: "Geography", q: "Counting its overseas territories, which country has the most time zones?", a: "France",
        clues: ["It's a European country – and it's neither Russia nor the UK.", "Its overseas territories include Tahiti and Réunion."],
        accept: ["France"] }],
      music: { type: "lyric", lyric: "Regrets and mistakes, they're memories made", title: "Someone Like You", artist: "Adele", album: "Album \"21\" (2011)" },
      flag: { name: "Ukraine", code: "ua" },
    },
    17: {
      quiz: [{ category: "Friends", q: "Which fake names do Phoebe and Joey use when they don't want to be themselves?", a: "Regina Phalange (Phoebe) and Ken Adams (Joey)",
        clues: ["Phoebe's alias sounds royal and has a finger bone as its surname.", "Joey's alias shares a first name with Barbie's boyfriend."],
        accept: ["Regina Phalange and Ken Adams", "Ken Adams and Regina Phalange"] }],
      music: { type: "special", q: "Bring Me the Horizon's 2019 album \"amo\" is a word in which language, and what does it mean?", a: "Portuguese – \"I love\"", clue: "Oli Sykes's wife is Brazilian." },
      flag: { name: "Turkey", code: "tr" },
    },
    18: {
      quiz: [{ category: "Harry Potter", q: "What was the name of the Half-Blood Prince's mother?", a: "Eileen Prince",
        clues: ["Her maiden name is where the \"Prince\" nickname comes from.", "Her first name starts with E."],
        accept: ["Eileen Prince", "Eileen", "Eileen Snape"] }],
      music: { type: "fact", q: "Before going solo, BEHM was one half of a duo. What was it called?", a: "Behm & Ellis", clue: "Her own name plus the other singer's." },
      flag: { name: "India", code: "in" },
    },
    19: {
      quiz: [{ category: "Geography", q: "Two countries are tied for the most neighbouring countries (14 each). Which ones?", a: "China and Russia",
        clues: ["Both are huge countries in Asia.", "One of them is the largest country in the world."],
        accept: ["China and Russia", "Russia and China"] }],
      music: { type: "missing", title: "Beggin'", artist: "Måneskin" },
      flag: { name: "South Korea", code: "kr" },
    },
    20: {
      quiz: [{ category: "Friends", q: "According to Ross, what is \"unagi\"?", a: "A state of total awareness (it actually means freshwater eel)",
        clues: ["Ross picked it up in his karate class.", "He thinks it helps you sense danger at all times."],
        accept: ["A state of total awareness", "State of total awareness", "Total awareness"] }],
      music: { type: "special", q: "In 2015 Nothing But Thieves postponed their own tour to support a huge British band on tour. Which one?", a: "Muse (Drones tour)", clue: "Their album then was called \"Drones\".", accept: ["Muse"] },
      flag: { name: "Jamaica", code: "jm" },
    },
    21: {
      quiz: [{ category: "Harry Potter", q: "Name the three wizarding coins, from most to least valuable.", a: "Galleon, Sickle, Knut",
        clues: ["The gold one is worth the most, the bronze one the least.", "17 Sickles make a Galleon."],
        accept: ["Galleon Sickle Knut", "Galleons Sickles Knuts"] }],
      music: { type: "lyric", lyric: "Kun ei tunnu jaloissani maa", title: "Hei rakas", artist: "BEHM", album: "Her breakthrough hit (2019)" },
      flag: { name: "United Kingdom", code: "gb" },
    },
    22: {
      quiz: [{ category: "Geography", q: "What is the capital of Australia?", a: "Canberra (not Sydney!)",
        clues: ["It's not the biggest city.", "It was purpose-built as a compromise between Sydney and Melbourne."],
        accept: ["Canberra"] }],
      music: { type: "fact", q: "Adele's albums are called 19, 21, 25 and 30. What do the numbers stand for?", a: "Her age around the time she made each album", clue: "Think about birthdays." },
      flag: { name: "Australia", code: "au" },
    },
    23: {
      quiz: [{ category: "Friends", q: "What is Chandler's middle name?", a: "Muriel",
        clues: ["It's usually a woman's name.", "It starts with M."],
        accept: ["Muriel"] }],
      music: { type: "special", q: "Elli Haloo uses a stage name. What is her real name?", a: "Elisa Tiilikainen", clue: "First name starts with E, surname with T." },
      flag: { name: "United States", code: "us" },
    },
    24: {
      title: "Christmas finale 🎄",
      quiz: [
        { category: "Harry Potter", q: "What colour was the jumper Mrs Weasley knitted for Harry on his first Christmas at Hogwarts?", a: "Emerald green",
          clues: ["Ron always gets maroon – Harry's is different.", "It matches Harry's eyes."],
          accept: ["Emerald green", "Emerald", "Green"] },
        { category: "Friends", q: "What costume does Ross wear to teach Ben about Hanukkah?", a: "The Holiday Armadillo",
          clues: ["All the Santa costumes were sold out.", "It's an animal with a hard, armoured shell."],
          accept: ["Holiday Armadillo", "Armadillo"] },
        { category: "Geography", q: "Which country gives London its Trafalgar Square Christmas tree every year?", a: "Norway",
          clues: ["It's a thank-you for Britain's help during World War II.", "The tree comes from the forests around Oslo."],
          accept: ["Norway"] },
      ],
      music: { type: "lyric", lyric: "So I hit my head up against the wall", title: "Amsterdam", artist: "Nothing But Thieves", album: "Album \"Broken Machine\" (2017)" },
      flag: { name: "Norway", code: "no" },
      gift: {
        title: "One more surprise…",
        message: "Merry Christmas, Pea! ❤️\nHere's a little something extra from me.",
        // 👇 Paste the gifted Patreon membership link between the quotes
        link: "https://www.patreon.com/hagridshuette/redeem/f/6A7195E625",
        button: "Claim your gift",
      },
    },
  },
};
