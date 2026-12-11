(function () {
  const calendars = window.ADVENT_CALENDARS || {};

  const picker = document.getElementById("picker");
  const pickerButtons = document.getElementById("picker-buttons");
  const calendarSection = document.getElementById("calendar");
  const grid = document.getElementById("door-grid");
  const dialog = document.getElementById("door-dialog");
  const dialogFrom = document.getElementById("dialog-from");
  const dialogTitle = document.getElementById("door-dialog-title");
  const contentTitle = document.getElementById("door-content-title");
  const body = document.getElementById("door-body");

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  const CATEGORIES = {
    "harry potter": { icon: "⚡", cls: "cat-hp" },
    friends: { icon: "☕", cls: "cat-friends" },
    geography: { icon: "🌍", cls: "cat-geo" },
  };

  function quizItem(item) {
    const style = CATEGORIES[(item.category || "").toLowerCase()] || { icon: "❓", cls: "" };
    const wrap = el("div", "quiz-item " + style.cls);
    if (item.category) {
      const badge = el("p", "category-badge");
      badge.append(el("span", "category-icon", style.icon), el("span", "", item.category));
      wrap.appendChild(badge);
    }
    wrap.appendChild(el("p", "quiz-question", item.q));
    const clues = item.clues || (item.clue ? [item.clue] : []);
    answerControls(wrap, { clues, accept: item.accept || [], answerText: item.a });
    return wrap;
  }

  // ---------- Music quiz ----------
  const VOWELS = "aeiouäöåàáâãèéêëìíîïòóôõùúûüæø";

  // How many letters of a word are shown at the start, spread evenly from first to last letter:
  // 1–3 letters → 1 (first), 4–5 → 2 (first + last), 6–8 → 3, 9+ → 4.
  function startHintPositions(length) {
    const count = length <= 3 ? 1 : length <= 5 ? 2 : length <= 8 ? 3 : 4;
    const positions = new Set([0]);
    for (let j = 1; j < count; j += 1) positions.add(Math.round((j * (length - 1)) / (count - 1)));
    return positions;
  }

  // mode "start": a few letters of each word (more for longer words);
  // mode "consonants": the start letters plus every consonant.
  // Spaces, apostrophes and other punctuation always stay visible.
  function maskTitle(title, mode) {
    return title
      .normalize("NFC")
      .split(/(\s+)/)
      .map((token) => {
        const chars = Array.from(token);
        const letterCount = chars.filter((ch) => /\p{L}/u.test(ch)).length;
        const shown = startHintPositions(letterCount);
        let letterIndex = -1;
        return chars
          .map((ch) => {
            if (!/\p{L}/u.test(ch)) return ch;
            letterIndex += 1;
            if (shown.has(letterIndex)) return ch;
            if (mode === "consonants" && !VOWELS.includes(ch.toLowerCase())) return ch;
            return "_";
          })
          .join("");
      })
      .join("");
  }

  function normalizeAnswer(text) {
    return text
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, "")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/^the /, "");
  }

  const MUSIC_TYPES = {
    missing: "Missing letters",
    lyric: "Lyric line",
    fact: "Music fact",
    special: "Special",
  };

  function musicQuiz(m) {
    const wrap = el("div", "quiz-item music-item cat-music");
    const badge = el("p", "category-badge");
    badge.append(el("span", "category-icon", "🎵"), el("span", "", "Music quiz"));
    wrap.append(badge, el("p", "music-type", MUSIC_TYPES[m.type] || ""));

    let clues = [];
    let accept = m.accept || [];
    let answerText = m.a;

    if (m.type === "missing") {
      wrap.append(el("p", "quiz-question", "Guess the song title:"), el("p", "masked-title", maskTitle(m.title, "start")));
      clues = [maskTitle(m.title, "consonants"), "Artist: " + m.artist];
      accept = [m.title, ...accept];
      answerText = m.title + " – " + m.artist;
    } else if (m.type === "lyric") {
      wrap.append(el("p", "quiz-question", "Which song is this line from?"), el("blockquote", "lyric-line", "“" + m.lyric + "”"));
      clues = ["Artist: " + m.artist, m.album, "Title: " + maskTitle(m.title, "start")];
      accept = [m.title, ...accept];
      answerText = m.title + " – " + m.artist;
    } else {
      wrap.appendChild(el("p", "quiz-question", m.q));
      if (m.clue) clues = [m.clue];
    }

    answerControls(wrap, { clues, accept, answerText });
    return wrap;
  }

  // Shared by trivia and music questions: an answer box (only when "accept" answers are given),
  // clues revealed one at a time, and a "Show answer" button.
  function answerControls(wrap, { clues, accept, answerText }) {
    const clueList = el("ol", "clue-list");
    clueList.hidden = true;
    wrap.appendChild(clueList);

    const answer = el("p", "quiz-answer", answerText);
    answer.hidden = true;

    // Answer input – only for questions with a clear-cut answer that can be checked.
    if (accept.length) {
      const form = el("form", "answer-form");
      const input = el("input", "answer-input");
      input.type = "text";
      input.placeholder = "Your answer…";
      input.autocomplete = "off";
      input.spellcheck = false;
      input.setAttribute("autocapitalize", "off");
      input.setAttribute("enterkeyhint", "done");
      input.setAttribute("aria-label", "Your answer");
      const check = el("button", "secondary-button", "Check");
      check.type = "submit";
      const feedback = el("p", "answer-feedback");
      feedback.setAttribute("role", "status");
      const accepted = accept.map(normalizeAnswer);

      form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!input.value.trim()) return;
        if (accepted.includes(normalizeAnswer(input.value))) {
          feedback.textContent = "🎉 Yes! That's right!";
          feedback.className = "answer-feedback is-correct";
          answer.hidden = false;
          showButton.hidden = true;
        } else {
          feedback.textContent = "Not quite – try a clue?";
          feedback.className = "answer-feedback is-wrong";
        }
      });

      const row = el("div", "answer-row");
      row.append(input, check);
      form.append(row, feedback);
      wrap.appendChild(form);
    } else {
      wrap.appendChild(el("p", "music-hint", "Say your answer out loud, then check it below."));
    }

    const actions = el("div", "music-actions");
    let used = 0;
    if (clues.length) {
      const clueButton = el("button", "secondary-button clue-button");
      clueButton.type = "button";
      const updateClueButton = () => {
        const left = clues.length - used;
        clueButton.textContent = left ? "💡 Clue (" + left + " left)" : "No clues left";
        clueButton.disabled = !left;
      };
      updateClueButton();
      clueButton.addEventListener("click", () => {
        if (used >= clues.length) return;
        const item = el("li", "", clues[used]);
        if (clues[used].includes("_")) item.classList.add("masked-clue");
        clueList.appendChild(item);
        clueList.hidden = false;
        used += 1;
        updateClueButton();
      });
      actions.appendChild(clueButton);
    }

    const showButton = el("button", "secondary-button", "Show answer");
    showButton.type = "button";
    showButton.addEventListener("click", () => {
      answer.hidden = false;
      showButton.hidden = true;
    });
    actions.appendChild(showButton);

    wrap.append(actions, answer);
  }

  // ---------- Quiz formats (door.quizzes) ----------
  // Fuzzy matching: ignores case, accents, punctuation, spaces and the word "the",
  // and allows a small typo in longer answers.
  function compact(text) {
    return String(text)
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/ß/g, "ss")
      .replace(/&/g, " and ")
      .replace(/\bthe\b/g, " ")
      .replace(/[^\p{L}\p{N}]/gu, "");
  }

  // Typos: a missing, extra or wrong letter, or two swapped letters, each count as one.
  function editDistance(a, b) {
    let before = [];
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i += 1) {
      const cur = [i];
      for (let j = 1; j <= b.length; j += 1) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cur[j] = Math.min(cur[j], before[j - 2] + 1);
      }
      before = prev;
      prev = cur;
    }
    return prev[b.length];
  }

  function typoAllowance(length) {
    return length <= 4 ? 0 : length <= 8 ? 1 : length <= 15 ? 2 : 3;
  }

  // options: list of alias lists. Returns the index of the matching option, or -1.
  function matchOption(input, options) {
    const typed = compact(input);
    if (!typed) return -1;
    const exact = options.findIndex((aliases) => aliases.some((a) => compact(a) === typed));
    if (exact !== -1) return exact;
    if (KNOWN_COUNTRIES.has(typed)) return -1;
    let best = -1;
    let bestDistance = Infinity;
    let tie = false;
    options.forEach((aliases, index) => {
      for (const alias of aliases) {
        const target = compact(alias);
        const distance = editDistance(typed, target);
        if (distance > typoAllowance(target.length)) continue;
        if (distance < bestDistance) {
          best = index;
          bestDistance = distance;
          tie = false;
        } else if (distance === bestDistance && index !== best) {
          tie = true;
        }
      }
    });
    return tie ? -1 : best;
  }

  const COUNTRY_ALIASES = {
    "Czech Republic": ["Czechia"],
    "Vatican City": ["Vatican", "Holy See"],
    "Holy See": ["Vatican City", "Vatican"],
    "Ivory Coast": ["Côte d'Ivoire", "Cote d Ivoire"],
    "DR Congo": ["Democratic Republic of the Congo", "DRC", "Congo-Kinshasa", "Zaire"],
    "Republic of the Congo": ["Congo", "Republic of Congo", "Congo-Brazzaville"],
    "North Korea": ["DPRK"],
    "Micronesia": ["Federated States of Micronesia"],
    "Myanmar": ["Burma"],
    "North Macedonia": ["Macedonia"],
    "Netherlands": ["Holland"],
    "USA": ["United States", "United States of America", "US", "America"],
    "São Tomé and Príncipe": ["Sao Tome", "São Tomé"],
    "Russia": ["Russian Federation"],
    "Iraq": ["Irak"],
    "Papua New Guinea": ["PNG"],
    "Kyrgyzstan": ["Kirgizstan", "Kyrgyz Republic"],
    "Belarus": ["Byelorussia"],
    "El Salvador": ["Salvador"],
    "New Zealand": ["Aotearoa"],
  };

  // Real country names: typing one exactly is never "corrected" into a different answer
  // (so "Ireland" doesn't count as "Iceland", or "Slovenia" as "Slovakia").
  const KNOWN_COUNTRIES = new Set(
    ("Afghanistan|Albania|Algeria|Andorra|Angola|Antigua and Barbuda|Argentina|Armenia|Australia|Austria|Azerbaijan|" +
      "Bahamas|Bahrain|Bangladesh|Barbados|Belarus|Belgium|Belize|Benin|Bhutan|Bolivia|Bosnia and Herzegovina|Bosnia|" +
      "Botswana|Brazil|Brunei|Bulgaria|Burkina Faso|Burundi|Cambodia|Cameroon|Canada|Cape Verde|Central African Republic|" +
      "Chad|Chile|China|Colombia|Comoros|Congo|Costa Rica|Croatia|Cuba|Cyprus|Czech Republic|Czechia|Denmark|Djibouti|" +
      "Dominica|Dominican Republic|DR Congo|Ecuador|Egypt|El Salvador|Equatorial Guinea|Eritrea|Estonia|Eswatini|" +
      "Swaziland|Ethiopia|Fiji|Finland|France|Gabon|Gambia|Georgia|Germany|Ghana|Greece|Grenada|Guatemala|Guinea|" +
      "Guinea-Bissau|Guyana|Haiti|Honduras|Hungary|Iceland|India|Indonesia|Iran|Iraq|Ireland|Israel|Italy|Ivory Coast|" +
      "Jamaica|Japan|Jordan|Kazakhstan|Kenya|Kiribati|Kosovo|Kuwait|Kyrgyzstan|Laos|Latvia|Lebanon|Lesotho|Liberia|" +
      "Libya|Liechtenstein|Lithuania|Luxembourg|Madagascar|Malawi|Malaysia|Maldives|Mali|Malta|Marshall Islands|" +
      "Mauritania|Mauritius|Mexico|Micronesia|Moldova|Monaco|Mongolia|Montenegro|Morocco|Mozambique|Myanmar|Namibia|" +
      "Nauru|Nepal|Netherlands|New Zealand|Nicaragua|Niger|Nigeria|North Korea|North Macedonia|Norway|Oman|Pakistan|" +
      "Palau|Palestine|Panama|Papua New Guinea|Paraguay|Peru|Philippines|Poland|Portugal|Qatar|Romania|Russia|Rwanda|" +
      "Saint Kitts and Nevis|Saint Lucia|Saint Vincent and the Grenadines|Samoa|San Marino|Sao Tome and Principe|" +
      "Saudi Arabia|Senegal|Serbia|Seychelles|Sierra Leone|Singapore|Slovakia|Slovenia|Solomon Islands|Somalia|" +
      "South Africa|South Korea|Korea|South Sudan|Spain|Sri Lanka|Sudan|Suriname|Sweden|Switzerland|Syria|Taiwan|" +
      "Tajikistan|Tanzania|Thailand|Timor-Leste|East Timor|Togo|Tonga|Trinidad and Tobago|Tunisia|Turkey|Turkiye|" +
      "Turkmenistan|Tuvalu|Uganda|Ukraine|United Arab Emirates|UAE|United Kingdom|UK|England|Scotland|Wales|USA|" +
      "United States|Uruguay|Uzbekistan|Vanuatu|Vatican City|Venezuela|Vietnam|Yemen|Zambia|Zimbabwe|Greenland|" +
      "Faroe Islands|Aland|Puerto Rico|Hong Kong")
      .split("|")
      .map(compact),
  );

  // Mini flags for flag-hunt finds (flagcdn.com codes).
  const FLAG_CODES = {
    Andorra: "ad", Argentina: "ar", Austria: "at", Bolivia: "bo", Canada: "ca", Chad: "td", "Costa Rica": "cr",
    Croatia: "hr", Ecuador: "ec", Egypt: "eg", "El Salvador": "sv", Ethiopia: "et", France: "fr", Germany: "de",
    Ghana: "gh", Guatemala: "gt", Haiti: "ht", Honduras: "hn", Hungary: "hu", Indonesia: "id", Iraq: "iq",
    Latvia: "lv", Lebanon: "lb", Liechtenstein: "li", Luxembourg: "lu", Malta: "mt", Moldova: "md", Monaco: "mc",
    Netherlands: "nl", Nicaragua: "ni", "North Korea": "kp", Paraguay: "py", Peru: "pe", Poland: "pl",
    Romania: "ro", Russia: "ru", Serbia: "rs", "Sierra Leone": "sl", Singapore: "sg", Slovakia: "sk",
    Slovenia: "si", Syria: "sy", Tajikistan: "tj", Thailand: "th", Ukraine: "ua", Venezuela: "ve", Yemen: "ye",
  };

  const QUIZ_STYLES = {
    "flag-hunt": { icon: "🏳️", label: "Flag hunt", cls: "cat-flaghunt" },
    "emoji-song": { icon: "🎵", label: "Emoji song", cls: "cat-music" },
    "before-after": { icon: "🔗", label: "Before & After", cls: "cat-beforeafter" },
    "who-am-i": { icon: "❓", label: "Who am I?", cls: "cat-whoami" },
    "name-them-all": { icon: "🌍", label: "Name them all", cls: "cat-nameall" },
    "volcano-country": { icon: "🌋", label: "Volcano", cls: "cat-volcano" },
  };

  function quizStore(key) {
    return {
      load() {
        try {
          return JSON.parse(localStorage.getItem(key)) || {};
        } catch {
          return {};
        }
      },
      save(state) {
        try {
          localStorage.setItem(key, JSON.stringify(state));
        } catch {
          // Storage unavailable – progress just isn't kept.
        }
      },
    };
  }

  function pointsText(points) {
    return points === 1 ? "1 point" : points + " points";
  }

  function quizCard(item) {
    const style = QUIZ_STYLES[item.type];
    const wrap = el("div", "quiz-item " + style.cls);
    const badge = el("p", "category-badge");
    badge.append(el("span", "category-icon", style.icon), el("span", "", item.label || style.label));
    wrap.appendChild(badge);
    return wrap;
  }

  // One answer, checked with fuzzy matching. Clues are revealed one at a time and each costs a point.
  function singleAnswerGame(wrap, store, opts) {
    const state = Object.assign({ shown: opts.startShown || 0 }, store.load());
    const clues = opts.clues || [];

    const clueList = el("ol", "clue-list");
    const showClue = (clue) => {
      const li = el("li");
      if (clue.silhouette) {
        li.className = "clue-image";
        const img = el("img", "silhouette");
        img.src = clue.silhouette;
        img.alt = "Silhouette";
        li.appendChild(img);
      } else {
        li.textContent = clue;
        if (clue.includes("_")) li.classList.add("masked-clue");
      }
      clueList.appendChild(li);
      clueList.hidden = false;
    };
    clueList.hidden = true;
    clues.slice(0, state.shown).forEach(showClue);

    const form = el("form", "answer-form");
    const input = el("input", "answer-input");
    input.type = "text";
    input.placeholder = opts.placeholder || "Your answer…";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.setAttribute("autocapitalize", "off");
    input.setAttribute("enterkeyhint", "done");
    input.setAttribute("aria-label", "Your answer");
    const check = el("button", "secondary-button", "Check");
    check.type = "submit";
    const row = el("div", "answer-row");
    row.append(input, check);
    const feedback = el("p", "answer-feedback");
    feedback.setAttribute("role", "status");
    form.append(row, feedback);

    const worth = el("p", "quiz-worth");
    const actions = el("div", "music-actions");
    const clueButton = el("button", "secondary-button clue-button");
    clueButton.type = "button";
    const showButton = el("button", "secondary-button", "Show answer");
    showButton.type = "button";
    if (clues.length > (opts.startShown || 0)) actions.appendChild(clueButton);
    actions.appendChild(showButton);

    const reveal = el("div", "quiz-reveal");
    reveal.hidden = true;

    const currentPoints = () => opts.maxPoints - (state.shown - (opts.startShown || 0));
    const refresh = () => {
      const left = clues.length - state.shown;
      clueButton.textContent = left ? (opts.clueLabel || "💡 Clue") + " (−1 point)" : "No clues left";
      clueButton.disabled = !left;
      worth.textContent = "Worth " + pointsText(currentPoints()) + " right now";
    };

    const finish = () => {
      form.hidden = true;
      actions.hidden = true;
      worth.hidden = true;
      reveal.replaceChildren();
      opts.onReveal(reveal);
      const result = state.solved
        ? el("p", "quiz-result is-correct", "🎉 Correct! +" + pointsText(state.points))
        : el("p", "quiz-result", "No points this time");
      reveal.prepend(result);
      reveal.hidden = false;
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!input.value.trim()) return;
      if (matchOption(input.value, [opts.accept]) === 0) {
        state.solved = true;
        state.points = currentPoints();
        store.save(state);
        finish();
      } else {
        feedback.textContent = clues.length > state.shown ? "Not quite – try again, or take a clue?" : "Not quite – try again!";
        feedback.className = "answer-feedback is-wrong";
      }
    });

    clueButton.addEventListener("click", () => {
      if (state.shown >= clues.length) return;
      showClue(clues[state.shown]);
      state.shown += 1;
      store.save(state);
      refresh();
    });

    showButton.addEventListener("click", () => {
      state.revealed = true;
      state.points = 0;
      store.save(state);
      finish();
    });

    wrap.append(clueList, form, worth, actions, reveal);
    refresh();
    if (state.solved || state.revealed) finish();
  }

  // Many answers, typed one at a time. Each found answer lights up its slot.
  function listGame(wrap, store, opts) {
    const state = Object.assign({ found: [] }, store.load());
    const required = opts.answers;
    const bonus = opts.bonus || [];
    const all = [...required, ...bonus];
    const aliasLists = all.map((name) => [name, ...(COUNTRY_ALIASES[name] || []), ...((opts.aliases || {})[name] || [])]);

    const count = el("p", "list-count");
    const slots = el("ol", "list-slots");
    const slotEls = all.map((name, index) => {
      const slot = el("li", "list-slot" + (index >= required.length ? " is-bonus" : ""));
      slots.appendChild(slot);
      return slot;
    });

    const fillSlot = (index, missed) => {
      const name = all[index];
      const slot = slotEls[index];
      slot.replaceChildren();
      slot.classList.add(missed ? "is-missed" : "is-found");
      if (opts.flags && FLAG_CODES[name]) {
        const img = el("img", "mini-flag");
        img.src = "https://flagcdn.com/w80/" + FLAG_CODES[name] + ".png";
        img.alt = "";
        slot.appendChild(img);
      }
      slot.appendChild(el("span", "", name));
    };

    const emptySlot = (index) => {
      slotEls[index].replaceChildren(el("span", "slot-mark", index >= required.length ? "⭐ bonus" : String(index + 1)));
    };

    const form = el("form", "answer-form");
    const input = el("input", "answer-input");
    input.type = "text";
    input.placeholder = "Type a country…";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.setAttribute("autocapitalize", "off");
    input.setAttribute("enterkeyhint", "send");
    input.setAttribute("aria-label", "Your answer");
    const add = el("button", "secondary-button", "Add");
    add.type = "submit";
    const row = el("div", "answer-row");
    row.append(input, add);
    const feedback = el("p", "answer-feedback");
    feedback.setAttribute("role", "status");
    form.append(row, feedback);

    const actions = el("div", "music-actions");
    const giveUp = el("button", "secondary-button", "Give up");
    giveUp.type = "button";
    actions.appendChild(giveUp);
    const result = el("p", "quiz-result");
    result.hidden = true;

    const foundIndexes = () => state.found.map((name) => all.indexOf(name)).filter((i) => i !== -1);
    const score = () => foundIndexes().reduce((sum, i) => sum + (i >= required.length ? 2 : 1), 0);

    const refresh = () => {
      const found = foundIndexes();
      const requiredFound = found.filter((i) => i < required.length).length;
      const bonusFound = found.length - requiredFound;
      count.textContent =
        requiredFound + " / " + required.length + " found" +
        (bonus.length ? " · ⭐ " + bonusFound + " / " + bonus.length + " bonus" : "");
      const complete = found.length === all.length;
      if (complete || state.gaveUp) {
        form.hidden = true;
        actions.hidden = true;
        all.forEach((_, i) => {
          if (!found.includes(i)) fillSlot(i, true);
        });
        result.textContent = (complete ? "🎉 You found them all! +" : "Final score: +") + pointsText(score());
        result.className = "quiz-result" + (complete ? " is-correct" : "");
        result.hidden = false;
      }
    };

    all.forEach((_, i) => (state.found.includes(all[i]) ? fillSlot(i) : emptySlot(i)));

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!input.value.trim()) return;
      const index = matchOption(input.value, aliasLists);
      if (index === -1) {
        feedback.textContent = "“" + input.value.trim() + "” isn’t one of them";
        feedback.className = "answer-feedback is-wrong";
      } else if (state.found.includes(all[index])) {
        feedback.textContent = all[index] + " is already found";
        feedback.className = "answer-feedback";
      } else {
        state.found.push(all[index]);
        state.points = score();
        store.save(state);
        fillSlot(index);
        slotEls[index].classList.add("just-found");
        feedback.textContent = index >= required.length ? "⭐ Bonus: " + all[index] + "! +2 points" : "✅ " + all[index] + "!";
        feedback.className = "answer-feedback is-correct";
        input.value = "";
        refresh();
      }
      input.select();
    });

    giveUp.addEventListener("click", () => {
      state.gaveUp = true;
      state.points = score();
      store.save(state);
      refresh();
    });

    wrap.append(count, slots, form, actions, result);
    refresh();
  }

  function quizFormat(item, key) {
    const wrap = quizCard(item);
    const store = quizStore(key);

    if (item.type === "flag-hunt") {
      wrap.appendChild(el("p", "quiz-question", "Which flags are hiding in the flag of " + item.country + "?"));
      const flag = el("img", "hunt-flag");
      flag.src = "https://flagcdn.com/w640/" + item.code + ".png";
      flag.alt = "Flag of " + item.country;
      const rules = el("details", "quiz-rules");
      rules.append(
        el("summary", "", "How it works"),
        el("p", "", "Cut any rectangle out of this flag. If its stripes or cross match another country’s flag, that flag is hiding here. Emblems, stars and coats of arms don’t count, and neither do stripe widths or exact shades, but the orientation must match (horizontal stays horizontal)."),
      );
      wrap.append(flag, rules);
      listGame(wrap, store, { answers: item.answers, bonus: item.bonus, aliases: item.aliases, flags: true });
    } else if (item.type === "name-them-all") {
      wrap.appendChild(el("p", "quiz-question", item.q));
      listGame(wrap, store, { answers: item.answers, bonus: item.bonus, aliases: item.aliases });
    } else if (item.type === "emoji-song") {
      wrap.append(el("p", "quiz-question", "Which song is this?"), el("p", "emoji-clue", item.emoji));
      singleAnswerGame(wrap, store, {
        accept: [item.title, ...(item.accept || [])],
        maxPoints: 2,
        clues: ["Artist: " + item.artist],
        clueLabel: "💡 Show artist",
        placeholder: "Song title…",
        onReveal: (box) => box.appendChild(el("p", "quiz-answer", item.title + " – " + item.artist)),
      });
    } else if (item.type === "before-after") {
      const list = el("ol", "before-after-clues");
      item.clues.forEach((clue) => list.appendChild(el("li", "", clue)));
      wrap.append(el("p", "quiz-question", "Join the two answers by their shared word."), list);
      const link = Array.from(item.link).map((ch) => (/\p{L}/u.test(ch) ? "_" : ch)).join(" ");
      singleAnswerGame(wrap, store, {
        accept: [item.answer, ...(item.accept || [])],
        maxPoints: 2,
        clues: ["Linking word: " + link + " (" + item.link.length + " letters)"],
        clueLabel: "💡 Link length",
        onReveal: (box) => box.appendChild(el("p", "quiz-answer", item.answer.toUpperCase())),
      });
    } else if (item.type === "who-am-i") {
      singleAnswerGame(wrap, store, {
        accept: [item.answer, ...(item.accept || [])],
        maxPoints: 4,
        startShown: 1,
        clues: item.image ? [...item.clues, { silhouette: item.image }] : item.clues,
        clueLabel: "🔎 Next clue",
        onReveal: (box) => {
          if (item.image) {
            const img = el("img", "reveal-image");
            img.src = item.image;
            img.alt = item.answer;
            box.appendChild(img);
          }
          box.appendChild(el("p", "quiz-answer", item.answer));
        },
      });
    } else if (item.type === "volcano-country") {
      const photo = el("img", "volcano-photo");
      photo.src = item.image;
      photo.alt = "A mystery volcano";
      wrap.append(el("p", "quiz-question", "Which country is this volcano in?"), photo);
      singleAnswerGame(wrap, store, {
        accept: [item.country, ...(COUNTRY_ALIASES[item.country] || []), ...(item.accept || [])],
        maxPoints: 2,
        placeholder: "Country…",
        onReveal: (box) => {
          box.appendChild(el("p", "quiz-answer", item.name + " – " + item.country));
          if (item.fact) box.appendChild(el("p", "fun-fact", "🔥 " + item.fact));
        },
      });
    }
    return wrap;
  }

  function giftCard(gift) {
    const card = el("div", "gift-card");
    const box = el("div", "gift-box", "🎁");
    const intro = el("p", "gift-intro", gift.title || "One more surprise…");
    const unwrap = el("button", "gift-unwrap", "Tap to unwrap");
    unwrap.type = "button";

    const inside = el("div", "gift-inside");
    inside.hidden = true;
    if (gift.message) inside.appendChild(el("p", "gift-message", gift.message));
    if (gift.link) {
      const link = el("a", "gift-link", gift.button || "Open your gift");
      link.href = gift.link;
      link.target = "_blank";
      link.rel = "noopener";
      inside.appendChild(link);
    } else {
      inside.appendChild(el("p", "gift-pending", "Your gift link is on its way ✨"));
    }

    unwrap.addEventListener("click", () => {
      card.classList.add("is-unwrapped");
      unwrap.hidden = true;
      inside.hidden = false;
    });

    card.append(box, intro, unwrap, inside);
    return card;
  }

  const order = Array.from({ length: 24 }, (_, i) => i + 1);

  for (const [id, cal] of Object.entries(calendars)) {
    const link = document.createElement("a");
    link.className = "picker-button";
    link.href = "#" + id;
    link.innerHTML = '<span class="picker-name"></span><span class="picker-from"></span>';
    link.querySelector(".picker-name").textContent = cal.name + "’s calendar";
    link.querySelector(".picker-from").textContent = "from " + cal.from;
    pickerButtons.appendChild(link);
  }
  if (window.decoratePicker) window.decoratePicker(picker);

  function storageKey(id) {
    return "advent-opened-" + id;
  }

  function loadOpened(id) {
    try {
      return new Set(JSON.parse(localStorage.getItem(storageKey(id))) || []);
    } catch {
      return new Set();
    }
  }

  function saveOpened(id, opened) {
    try {
      localStorage.setItem(storageKey(id), JSON.stringify([...opened]));
    } catch {
      // Storage unavailable (e.g. private browsing) – doors just won't stay marked.
    }
  }

  function showDoor(id, cal, day) {
    const door = cal.doors[day] || {};
    dialogFrom.textContent = "From " + cal.from;
    dialogTitle.textContent = "December " + day;
    const quiz = door.quiz || [];
    contentTitle.textContent = door.title || "";
    contentTitle.hidden = !door.title;

    body.replaceChildren();
    if (door.image) {
      const img = el("img", "door-image");
      img.src = door.image;
      img.alt = "";
      body.appendChild(img);
    }
    if (door.message) body.appendChild(el("p", "door-dialog-message", door.message));
    for (const item of quiz) body.appendChild(quizItem(item));
    (door.quizzes || []).forEach((item, index) => {
      body.appendChild(quizFormat(item, "advent-quiz-" + id + "-" + day + "-" + index));
    });
    if (door.music) body.appendChild(musicQuiz(door.music));
    if (door.flag) {
      const params = new URLSearchParams({ name: door.flag.name, code: door.flag.code, back: location.hash });
      const link = el("a", "flag-link", "🎨 Today’s flag challenge →");
      link.href = "./flag.html?" + params;
      body.appendChild(link);
    }
    if (door.gift) body.appendChild(giftCard(door.gift));
    dialog.showModal();
    dialog.querySelector(".dialog-card").scrollTop = 0;
  }

  function renderCalendar(id) {
    const cal = calendars[id];
    const opened = loadOpened(id);
    calendarSection.dataset.calendar = id;
    document.getElementById("made-by").textContent = "Made by " + cal.from + " for";
    document.getElementById("made-for").textContent = cal.name;
    document.title = cal.name + "’s Advent Calendar";
    grid.replaceChildren();

    for (const day of order) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "door-button";
      button.dataset.state = opened.has(day) ? "opened" : "closed";
      button.setAttribute("aria-label", "Door " + day);
      button.innerHTML = '<span class="door-number">' + day + "</span>";

      button.addEventListener("click", () => {
        if (opened.has(day)) {
          showDoor(id, cal, day);
          return;
        }
        opened.add(day);
        saveOpened(id, opened);
        button.classList.add("is-opening");
        setTimeout(() => {
          button.classList.remove("is-opening");
          button.dataset.state = "opened";
          showDoor(id, cal, day);
        }, 450);
      });

      grid.appendChild(button);
    }
    calendarSection.querySelectorAll(".deco-floor, .deco-scene").forEach((node) => node.remove());
    calendarSection.toggleAttribute("data-decorated", Boolean(cal.decorations));
    if (cal.decorations && window.decorateCalendar) window.decorateCalendar(grid, cal.decorations);
  }

  function route() {
    const id = location.hash.slice(1).toLowerCase();
    if (calendars[id]) {
      renderCalendar(id);
      picker.hidden = true;
      calendarSection.hidden = false;
    } else {
      document.title = "Our Advent Calendar";
      calendarSection.hidden = true;
      picker.hidden = false;
    }
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", route);
  route();

  document.getElementById("close-door-dialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
