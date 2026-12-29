// Spots someone calling the eye a name it doesn't know: "sorry doodoohead",
// "sorry, you walnut", "you're a teapot, sorry".
//
// No list of names could ever keep up, so this works the other way round. It
// finds the spots where a name would go and only lets through the words below.
// If a normal apology is refused by mistake, add its missing word to FITTING or MISHAPS.
//
// It never says why, because the word may be harmless: "sorry, I'm gay" is fine,
// but the eye won't be called gay, or anything else, by way of an apology.

const set = (list) => new Set(list.trim().split(/\s+/));

// What the eye answers to, and what you may say it is or how it feels.
const FITTING = set(`
  eye eyes eyeball one watcher overlord lord master boss chief captain king queen god goddess
  ruler majesty highness excellency holiness honor honour grace esper sauron sir madam ma'am maam
  mister mr miss mrs ms friend friends buddy pal mate dude bro bruh man fam homie guy guys folks
  y'all yall father mother brother sister everyone everybody all world dear darling love
  sweetheart mom mum dad champ amigo comrade gang homies habibi honey hun babe sweetie

  great mighty almighty powerful wise seeing holy sacred magnificent majestic glorious beautiful
  pretty lovely gorgeous stunning handsome cute cool nice good best better kind sweet amazing
  awesome wonderful perfect fantastic incredible brilliant smart clever special important scary
  fierce fiery bright shiny big giant little poor old tiny precious favorite favourite fair just
  merciful patient fun funny most more much orange golden burning flaming loving

  angry mad upset sad hurt hurts sore annoyed cross furious grumpy unhappy disappointed tired busy
  lonely red dry watery bloodshot open closed awake asleep alone okay ok fine right correct here
  there back

  so very really truly deeply sincerely honestly genuinely terribly awfully extremely incredibly
  seriously totally completely absolutely wholeheartedly profoundly eternally forever ever always
  profusely humblest humbler unreservedly truthfully clearly obviously maybe perhaps finally too
  again later earlier last first next long though tho bout fr frfr rn asap many few several plenty
  lots lot loads heaps ton tons now today yesterday tonight already once twice times time hundred
  thousand million billion infinitely super mega x dearly humbly only still kinda also probably please
  pls plz oh o ah uh um hmm well hey hi hello yo yes yeah yep no alright oops whoops oopsie
  whoopsie whoopsies woops ouch aw aww awww ay eh er erm ahh ohh oof argh ugh wait hold sheesh
  heavens jesus omg damn dang shit fuck crap gosh wow yikes thanks thank bye goodbye peace promise
  swear truce mercy forgiveness pardon apology apologies sorry sry regret respect geez jeez wallah
  listen badly entirely deal pinky soon
`);

// Fine on their own ("sorry, bad reflexes"), but not as something the eye is
// ("sorry, you're a mistake", "sorry awful eye").
const MISHAPS = set(`
  bad chance mistake mistakes accident accidents misclick button click clicks finger fingers
  butterfingers hand hands mouse trackpad cursor reflex reflexes habit joke jokes idea move choice
  hard harsh feelings feeling offense offence harm foul worries problem trouble inconvenience mess
  misunderstanding aim timing night morning evening week hour lesson warning reason excuse excuses
  boredom panic stupidity nerves poke pokes poking tap taps touch touches press mousepad keyboard
  thumb thumbs lag laggy name word words heart soul life work job try start side part way thing
  things stuff case luck curious bored drunk sleepy scared afraid nervous ashamed embarrassed
  guilty new lost stressed confused sick hungry excited happy grateful thankful serious legit
  actual such own whole entire curiosity site website page wrong lapse judgement judgment error
  errors fault slip temper day terrible horrible awful silly careless thoughtless reckless foolish
  clumsy honest total complete huge sincere deepest heartfelt humble sincerest biggest full real
  true
`);

const KNOWN = new Set([...FITTING, ...MISHAPS]);

// A name can't be followed by one of these: "mistakes were made", "people make...".
const VERBS = set(`
  is was were are am isn't wasn't aren't weren't happen happens happened make makes made do does did
  didn't don't doesn't got get gets have has had haven't hasn't went go goes gone going came come
  take took lost slipped felt feel feels thought think know knew see saw should shouldn't would
  wouldn't could couldn't can can't cannot will won't must might may forgot forget meant mean hit
  broke let lets let's need needs want wants deserved learned learnt became become accept offer owe
  beg hope forgive calm chill relax stop win won hail heal deserve didnt dont wont cant shouldnt
  wouldnt couldnt gave give said say keep kept never tried try look looks seem
`);

// Ordinary words that end the spot where a name would go.
const SMALL = set(`
  i i'm im i've ive i'll ill i'd me my mine myself we we're we've we'll us our you you're you've you'll
  youre your yours ur u ya yourself it it's its he she they them his her their this that that's thats
  these those the a an some any every each for about to from of in on at with by as if when while
  because cuz cause and but or then than after before until without like not what how why who where
  which out up down off over be been being something anything everything nothing
`);

const doing = (word) => (/ing$/.test(word) && !/([^l]ling|^d?ding|^(?:boring|annoying|king|ring|thing))$/.test(word)) || /[^ey]ed$/.test(word);
const isVerb = (word) => VERBS.has(word) || doing(word);
const isPlain = (word) => KNOWN.has(word) || isVerb(word) || SMALL.has(word);

// The words from `start` up to the first one that couldn't be part of a name.
function nameAt(words, start) {
  let end = start;
  while (end < words.length && (KNOWN.has(words[end]) || !isPlain(words[end]))) end++;
  return { name: words.slice(start, end), next: words[end] };
}

const EYE_IS = /^(?:you're|youre|ur)$/;
const EYE = /^(?:you|u|ya|eye|site|website|page)$/;
const IS = /^(?:are|r|is|were|look|looks|seem|smell|smells|sound|be|being)$/;
const PADDING = set("so very really a an the such kinda still just too all always probably totally actually literally kind of sort bit little like");

export function callsEyeNames(text, apology) {
  const said = text.toLowerCase().replace(/[‘’]/g, "'").replace(/[-_]/g, " ");

  for (const part of said.split(/[.,!?;:()\n"]+/)) {
    // "sorry doodoohead", "doodoohead, sorry", "sorry you doodoohead"
    for (const piece of part.split(apology)) {
      const words = piece.match(/[a-z']+/g) || [];
      const start = /^(?:you|u|ya|your|the)$/.test(words[0]) ? 1 : 0;
      const { name, next } = nameAt(words, start);
      const allowed = start || name.includes("eye") ? FITTING : KNOWN;
      const isName = !next || !(next === "me" || isVerb(next)); // "stupid me" is fine
      if (isName && name.some((w) => !allowed.has(w))) return true;
      // "I won't do it again doodoohead"
      if (/^(?:again|anymore)$/.test(words.at(-2)) && !isPlain(words.at(-1))) return true;
    }

    // "you're a doodoohead", "the eye is a doodoohead"
    const words = part.match(/[a-z']+/g) || [];
    for (const [i, word] of words.entries()) {
      let at = EYE_IS.test(word) ? i + 1 : EYE.test(word) && IS.test(words[i + 1]) ? i + 2 : 0;
      if (!at || /\b(?:said|saying|called|calling|thought)\b/.test(words.slice(0, i).join(" "))) continue; // "I said you were ugly"
      while (PADDING.has(words[at])) at++;
      const { name } = nameAt(words, at);
      if (words[at] === "mean") return true; // here it isn't the verb
      if (name.some((w) => !FITTING.has(w))) return true;
    }
  }
  return false;
}
