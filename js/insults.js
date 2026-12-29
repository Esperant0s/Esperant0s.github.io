// Spots insults hidden in an apology ("sorry, idiot"), without catching people
// who are only being hard on themselves ("sorry, I was an idiot").
//
// It works in two steps:
//   1. unmask() turns dodges back into plain words: "1d10t", "i.d.i.o.t",
//      "i d i o t", "idiooot", "id*ot" and "idiots" all become "idiot".
//      Only whole words count, so "class" and "Scunthorpe" are fine.
//   2. isInsulting() looks at the words just before each insult to work out who
//      it's about. Slurs are refused no matter who they're about.

const words = (list) => list.trim().split(/\s+/);

// Slurs, written in ROT13 (every letter moved 13 places) so they aren't sitting
// here in plain sight. To read or add one, run it through any ROT13 converter.
const rot13 = (s) => s.replace(/[a-z]/g, (c) => String.fromCharCode(((c.charCodeAt(0) - 97 + 13) % 26) + 97));
const SLURS = words(
  rot13(`
    snttbg sntbg snt avttre avttn fnaqavttre xvxr fcvp puvax tbbx jrgonpx
    genaal qlxr ergneq ergneqrq yvogneq cnxv pbba enturnq gbjryurnq ornare
  `),
);

// Insults wherever they show up, unless you're saying them about yourself.
const INSULTS = words(`
  idiot idiotic moron moronic stupid dumb dumber dummy imbecile fool loser ugly
  hideous fatty fatso fatass lardass bitch bastard asshole arsehole ahole
  dumbass jackass dick dickhead prick cunt twat wanker tosser douche douchebag
  jerk dipshit shithead shitface shithole fucker motherfucker fuckface fuckhead
  fuckwit dumbfuck slut whore skank scum scumbag weirdo psycho pathetic
  worthless crybaby pussy cocksucker bellend knobhead perv pervert simp incel
  dork noob dweeb coward disgusting smelly stinky halfwit dimwit nitwit twit
  dunce buffoon butthead buttface cyclops
`);

// Everyday words that are only insults when aimed at the eye: "sorry, pig" and
// "you're trash", but not "sorry I took out the trash".
const SOFT = words(`
  fat ass arse pig cow rat snake trash garbage clown freak creep creepy gross
  weak lame useless hoe cock nerd crap
`);

// Swearing isn't an insult by itself ("I fucked up, I'm so sorry"), but it's
// unmasked too, so the phrases below can spot it.
const SWEARING = words("fuck fucking shit suck stink damn piss screw");

// Whole phrases aimed at the eye.
const PHRASES = new RegExp(
  "\\b(?:" +
    [
      "(?:fuck|screw|damn|piss on) (?:you|u|ya|off|yourself|urself|your|ur|eye)",
      "(?:fuck|screw|damn) (?:the|this|that) (?:\\w+ )?(?:eye|site|website|page)",
      "(?:you|u|the) (?:fuck|fucking|shit|damn)",
      "(?:sorry|apologies) (?:fuck|shit)$",
      "(?:you|u|eye|site|website) (?:\\w+ )?(?:suck|stink)",
      "fucking (?:eye|eyeball)",
      "piece of (?:shit|crap|trash|garbage)",
      "suck (?:my|it|a|on|deez)",
      "stfu|gtfo|kys|up yours|bite me|get lost|drop dead|piss off",
      "shut (?:the \\w+ )?up",
      "(?:kill|hang) (?:yourself|urself)",
      "(?:go to|burn in|rot in) hell",
      "go (?:and )?die",
      "eat (?:shit|crap|a dick)",
      "i (?:\\w+ )?hate (?:you|u|this|the)",
      "(?:your|ur) (?:\\w+ )?(?:stupidity|ugliness)",
    ].join("|") +
    ")\\b",
);

// How people disguise a letter. "*" stands in for any of them ("id*ot").
const LOOKS_LIKE = { a: "a4@", b: "b8", e: "e3", g: "g69", i: "i1!|", l: "l1|", o: "o0", s: "s5$", t: "t7+", u: "uv" };
const LOOKALIKES = { а: "a", е: "e", і: "i", о: "o", р: "p", с: "c", у: "y", х: "x" }; // Cyrillic

function disguised(word) {
  const letters = word.match(/(.)\1*/g).map((run) => ({ char: run[0], count: run.length }));
  // Repeats are fine ("stuuupid"), but a double letter needs at least two. Each
  // "*" stands for exactly one letter, which also keeps long rows of them fast.
  const compact = letters.map(({ char, count }, i) => {
    const same = `[${LOOKS_LIKE[char] || char}][._'-]*`;
    return `(?:${same}${i ? "|\\*" : ""}){${count}}(?:${same})*`;
  });
  if (word.endsWith("y")) compact.push("|" + compact.slice(0, -1).join("") + "ies");
  const spaced = [...word].map((char) => `${char}+`).join("[\\s._*-]+");
  const plural = /(?:[sz]|[cs]h)$/.test(word) ? "(?:e?[sz])?" : "[sz]?";
  const start = "(^|[^a-z0-9@$])"; // not a lookbehind: older Safari can't read those
  const end = "(?![a-z0-9@$*])";
  return new RegExp(`${start}((?:${compact.join("")})${plural}|${spaced})${end}`, "g");
}

const DISGUISES = [...SLURS, ...INSULTS, ...SOFT, ...SWEARING].map((word) => [word, disguised(word)]);
const INNOCENT = new Set(["looser"]);

function unmask(text) {
  let said = text
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f\u00ad\u200b-\u200f\u2060\ufeff]/g, "") // accents and invisible characters
    .replace(/[а-я\u0456]/g, (c) => LOOKALIKES[c] || c);
  for (const [word, pattern] of DISGUISES) {
    said = said.replace(pattern, (all, start, match) => {
      if (INNOCENT.has(match) || !/[a-z]/.test(match)) return all;
      // Keep the end of the sentence: "idiot." is a word and a full stop.
      return start + word + (/[._'-]$/.test(match) ? "." : "");
    });
  }
  return said;
}

const set = (list) => new Set(words(list));
const YOU = set("you u ya your ur yours you're youre you've eye eyeball eye's site website page");
const ME = set("i i'm im i've i'd i'll me my mine myself we we're us our");
const LINKS = set("am was is are were be been being feel feeling felt look looked looking sound act acted acting got");
const ARTICLES = set("a an the some such");
const FILLER = set("so really very too quite pretty just such complete completely total totally absolute absolutely utter big huge little bit fucking damn as like of");
// "I called you an idiot" is owning up to it, not saying it again.
const OWNING_UP = set("call called calling said saying told telling thought thinking made making");
const MISHAP = /^(?:me|(?:of|on) (?:me|my|us)|mistakes?|jokes?|moves?|ideas?|decisions?|choices?|comments?|behaviou?r)\b/;

// Is this insult aimed at the eye? `before` and `after` are the words around it
// in the same part of the sentence.
function aimedAtEye(insult, before, after) {
  const next = after[0];
  if (/^(?:as|like|than)$/.test(next) && YOU.has(after[1])) return true; // "dumb like you"
  if (MISHAP.test(after.join(" "))) return false; // "stupid mistake", "stupid of me"

  if (before.some((w) => OWNING_UP.has(w)) && !YOU.has(next)) return false;
  if (YOU.has(next)) return true; // "stupid eye"

  // Skip back over words that don't say who it's about.
  let i = before.length - 1;
  let joined = false;
  while (i >= 0 && (FILLER.has(before[i]) || /^(?:and|or)$/.test(before[i]) || KNOWN.has(before[i]))) {
    if (/^(?:and|or)$/.test(before[i])) joined = true;
    i--;
  }
  const lead = before[i];
  const about = before.filter((w) => YOU.has(w) || ME.has(w)).pop();
  const aboutEye = YOU.has(about);

  if (aboutEye && /\b(?:not|never|\w+n't)\b/.test(before.slice(before.lastIndexOf(about)).join(" "))) return false; // "you're not ugly"
  if (YOU.has(lead)) return true;
  if (ME.has(lead)) return false;
  if (LINKS.has(lead)) return aboutEye || before[i - 1] === "this";
  if (joined) return aboutEye;
  if (ARTICLES.has(lead)) return aboutEye || /^(?:to|at|what)$/.test(before[i - 1]);
  if (/^(?:that's|thats|it's|its|how|something|anything|being)$/.test(lead)) return false;
  if (/^(?:for|about|with|that|this|those|these)$/.test(lead) && next) return false; // "for stupid jokes"
  if (SOFT_SET.has(insult)) return !lead;
  return true; // just thrown in: "sorry idiot", "forgive me, idiot"
}

const SLUR_SET = new Set(SLURS);
const SOFT_SET = new Set(SOFT);
const KNOWN = new Set([...INSULTS, ...SOFT]);

// `apology` is the pattern for apology phrases, from apology.js.
export function isInsulting(text, apology) {
  if (text.includes("🖕")) return true;
  const said = unmask(text);

  // The apology itself and punctuation split it into parts, so the "I'm" in
  // "I'm sorry, idiot" doesn't make the idiot you.
  for (const part of said.split(/[.,!?;:()\n]+/)) {
    const phrase = part.replace(/[^a-z' ]+/g, " ").replace(/\s+/g, " ").trim();
    const hit = phrase.match(PHRASES);
    if (hit && !phrase.slice(0, hit.index).split(" ").some((w) => OWNING_UP.has(w))) return true;

    for (const piece of phrase.split(apology)) {
      const spoken = piece.match(/[a-z']+/g) || [];
      for (const [i, word] of spoken.entries()) {
        if (SLUR_SET.has(word)) return true;
        if (KNOWN.has(word) && aimedAtEye(word, spoken.slice(0, i), spoken.slice(i + 1))) return true;
      }
    }
  }
  return false;
}
