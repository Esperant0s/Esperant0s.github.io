// Everything you'd want to edit lives here. Pages with nothing in them show a
// short "nothing here yet" note until you add entries.

export const site = {
  name: "Esper",
  tagline: "Hi, I'm Esper. I love making things that are unique and always watching.",
  // Add an address here to show it on the Contact page along with a message form.
  email: "",
};

// Page addresses, in menu order. Order matters: it decides which way pages
// slide when you move between them. Menu labels are these, capitalized.
export const nav = ["about", "projects", "blog", "photos", "contact"];

export const about = {
  intro:
    "Hello there, my name is Esper. I'm a software developer working remotely from around the globe. " +
    "I'm interested in web and game development, art, AI, and a whole list of other topics. " +
    "I love making things that are unique and cool looking.",
  // Also listed on the Contact page.
  links: [
    { label: "GitHub", href: "https://github.com/Esperant0s" },
    { label: "Instagram", href: "https://www.instagram.com/esperant0s/" },
    { label: "Discord", href: "https://discord.com/users/325884996311318538" },
    { label: "X/Twitter", href: "https://x.com/Esperant0s" },
  ],
  // The "Tech" section; it's hidden if this list is empty.
  tech: [
    { label: "Languages", items: ["JavaScript", "TypeScript", "Python", "HTML", "CSS"] },
    { label: "Frameworks", items: ["Svelte", "React"] },
    { label: "Tools", items: ["VS Code", "Figma", "Claude Code"] },
  ],
  stack: ["HTML", "CSS", "Vanilla JS"],
  fonts: ["Monocraft"],
};

// Each project gets a card and its own page. Example entry:
// {
//   slug: "my-project",                       // its address: /projects/my-project
//   oldSlugs: ["old-name"],                   // optional: earlier addresses that still open it
//   title: "My Project",
//   description: "What it does, in one line.",
//   image: "/images/my-project.png",          // card picture; 16:9 works best; omit for a plain glow
//   imageAlt: "The main screen",             // optional: describes `image` in link previews if it is not the first slide
//   images: [                                 // its page's slideshow; leave out to just show `image`
//     { src: "/images/my-project.png", alt: "The main screen" },
//     { src: "/images/my-project-2.png", alt: "The settings screen" },
//   ],
//   body: "<p>Longer write-up for its own page.</p>",
//   links: [                                  // shown next to the title
//     { label: "Site", href: "https://my-project.example" },
//     { label: "GitHub", href: "https://github.com/..." },
//   ],
// },
export const projects = [
  {
    slug: "nova-player",
    title: "Nova Player",
    description: "A Netflix-style IPTV player for Samsung smart TVs.",
    image: "/images/nova-player.jpg",
    // Taken in December 2026, after the redesign (top bar, full-screen Home, episode list), with the demo library.
    images: [
      { src: "/images/nova-player.jpg", alt: "Nova's home screen: a picture from Tears of Steel fills the screen, with its name and plot above a row of recently added movies" },
      { src: "/images/nova-player-details.jpg", alt: "A series page with play, My List and star rating buttons above a list of the season's episodes with pictures and descriptions" },
      { src: "/images/nova-player-live.jpg", alt: "The Live TV guide: channel groups, a channel list, and what's on now and next" },
      { src: "/images/nova-player-search.jpg", alt: "Search, with an on-screen keyboard beside rows of recently added movies and series" },
    ],
    body: `
      <p>Nova Player is an IPTV app I built for my Samsung TV. I wanted something that feels like a
      streaming service instead of a spreadsheet of channels, so it's designed to be used from the couch
      with nothing but the TV remote.</p>

      <h2>What it does</h2>
      <p>You sign in with an Xtream Codes account or an M3U playlist from your IPTV provider, and Nova turns
      it into a library you'd actually want to browse. The picture of whatever you're looking at fills the
      screen, with one row of titles at a time underneath. Home stays short on purpose: Continue Watching,
      My List, a few suggestions, what's new, and the categories you watch most. There's also a demo library,
      so you can try it without an account.</p>
      <ul>
        <li><strong>Movies and series</strong> with resume, a next-episode countdown, and menus for audio,
        subtitles, quality, speed and picture fit. It remembers your language choices. A series page lists
        the season's episodes with their pictures, lengths and descriptions.</li>
        <li><strong>Suggestions</strong> based on what you watch and how you rate it, from 1 to 5 stars on the
        remote's number keys. Your history and ratings never leave the TV.</li>
        <li><strong>Live TV</strong> with a guide showing what's on now and next, instant channel zapping,
        typing a channel number, jumping back to the previous channel, and favourites. If a stream fails
        because every connection on your account is in use, it tells you so.</li>
        <li><strong>Region filters</strong> that sort a huge catalogue into Arabic, Western, Turkish, Korean,
        Japanese, Anime, Kids, Sports and more, using category names, cast names and movie info.</li>
        <li><strong>Instant search</strong> with an on-screen keyboard in English and Arabic. It doesn't mind
        missing accents, spaces or punctuation, so "spiderman" finds "Spider-Man".</li>
        <li><strong>An idle screen</strong>: after a few minutes without a key press, a slideshow of titles
        you're watching, My List and Top Picks takes over, with background art and plot. OK opens the title
        on screen, and any other key takes you back.</li>
      </ul>

      <h2>Skipping without the wait</h2>
      <p>Skipping used to take seconds, because every jump made the TV ask the provider for the video all over
      again. So I wrote a small server for a computer that's always on at home, like a spare laptop.
      It downloads the movie ahead of you and the TV plays from that copy, so a jump into a part it already has
      is close to instant.</p>
      <p>Jumping past the download was harder. Samsung's player freezes the whole app while it waits for
      data, so Nova asks the server to fetch the first seconds at the new spot before the TV goes there. It also
      gets a head start while you're still reading a title's page, and if the computer is off, everything plays
      straight from the provider like before.</p>

      <h2>How it's built</h2>
      <p>It's plain HTML, CSS and JavaScript packaged as a Tizen web app, with no framework. The library is
      cached on the TV, so the app opens instantly and refreshes in the background, and only the cards on
      screen are drawn, so a 50,000-title catalogue scrolls as smoothly as a small one. On the TV it plays
      through Samsung's built-in video player, which handles live streams, HLS and MKV with hardware
      decoding. The home server is Node.js with no dependencies. On a computer the app runs in the browser, with
      a small local server that gets around CORS for testing.</p>
    `,
    links: [{ label: "GitHub", href: "https://github.com/Esperant0s/nova-player" }],
  },
  {
    slug: "uriel",
    oldSlugs: ["mural"], // its address before the rename: /projects/mural still opens it
    title: "Uriel",
    description: "A music player for computers and phones that streams, downloads and keeps a local library.",
    image: "/images/uriel.jpg",
    // Taken with 1.7.5 (labelled sidebar, docked Now playing, five phone tabs), on a demo profile.
    images: [
      { src: "/images/uriel.jpg", alt: "Uriel's home screen: a sidebar on the left, a row of trending songs in the middle, and Now playing with Up next on the right" },
      { src: "/images/uriel-lyrics.jpg", alt: "The Now playing panel beside the home screen, with the cover and the current lyric line" },
      { src: "/images/uriel-karaoke.jpg", alt: "Fullscreen karaoke: album art and controls on the left, synced lyrics on the right" },
      { src: "/images/uriel-audio.jpg", alt: "The Audio panel on its Equalizer tab, with a ten-band curve dialled in" },
      { src: "/images/uriel-phone.jpg", alt: "Uriel on a phone: the home screen, Now playing with synced lyrics, and On repeat with play counts" },
      { src: "/images/uriel-phone-search.jpg", alt: "Uriel on a phone: SoundCloud search results for Chappell Roan, and the Up next queue" },
    ],
    body: `
      <p>Uriel is a music player for Windows, macOS, Linux, Android and iPhone. It streams from YouTube,
      YouTube Music and SoundCloud, downloads songs to play offline, and keeps your own music in one library.
      You don't need an account or a subscription.</p>
      <p>It's my fork of <a href="https://github.com/cloverscripts/riff-muriel">Muriel</a> by cloverscripts,
      which is based on <a href="https://github.com/rootscripts/riff">Riff</a> by rootscripts. I started out
      fixing bugs and adding features for myself. Once it had changed enough, I gave it its own name so it
      installs next to Muriel instead of replacing it. It was called Mural for its first few releases.</p>

      <h2>What it does</h2>
      <ul>
        <li><strong>Streaming and downloads</strong> from YouTube, YouTube Music and SoundCloud, with song
        radio, a "My Wave" mix, gapless playback and crossfade between songs.</li>
        <li><strong>Playlist imports</strong> from Spotify, Apple Music and YouTube Music that pick the real
        song over karaoke, cover and lyrics-video uploads, and stay synced with where they came from.</li>
        <li><strong>Lyrics</strong>: synced lyrics from the web, LRC files, word-by-word timing, translations
        and a fullscreen karaoke view.</li>
        <li><strong>Audio tools</strong>: an equalizer with presets, live speed control, reverb, and a small
        editor for trimming and exporting clips.</li>
        <li><strong>Sync</strong> between your own devices for playlists, favorites, history and themes. They
        talk to each other directly, so there's no account and no server holding your data.</li>
      </ul>

      <h2>What I added</h2>
      <h3>Listening</h3>
      <ul>
        <li><strong>Smart shuffle.</strong> It looks at the genres in your queue and mixes in new songs in the
        same proportions, about one every three or four. They're marked, they never get saved to your
        playlists, and one you keep skipping stops coming back.</li>
        <li><strong>Songs that start faster and fail less.</strong> Uriel keeps track of which source is
        working and tries them in order, so when YouTube blocks a connection, the song starts from another
        source in a couple of seconds. A stream that dies mid-song picks up again.</li>
        <li><strong>A native player on Android.</strong> Songs play through Android's own media player
        instead of a web page, so music keeps going with the screen off, and the lock screen, notification
        and earbud buttons all work. A tap on your earbuds starts the last song even when Uriel is
        closed.</li>
        <li><strong>Better offline.</strong> A small arrow marks every song that plays without internet.
        Downloads come as Original, M4A, MP3 or FLAC, with the album, track, year and cover written into the
        file.</li>
      </ul>
      <h3>Your library</h3>
      <ul>
        <li><strong>Music already on your device.</strong> On a computer it finds songs in your Music and
        Downloads folders and plays them where they are, without copying them. On Android it reads the
        phone's music library, and on iPhone it reads Uriel's folder in the Files app.</li>
        <li><strong>Playlist clean-up.</strong> Each playlist counts which songs you keep skipping, and you
        can go through them and remove the ones you're tired of. Nothing goes unless you say so.</li>
        <li><strong>Room to grow.</strong> Playlists, favorites and history moved to storage without the old
        5 MB limit, each playlist is saved on its own, and a failed load can no longer wipe them.</li>
        <li><strong>Easier to undo.</strong> Removing a song shows an Undo button instead of asking first, and
        Back goes through every page you came from, at the place you left it.</li>
      </ul>
      <h3>The look</h3>
      <ul>
        <li><strong>A theme maker.</strong> Pick a ready-made theme or build your own, with colours, corners,
        font, glass and background, a live preview, and a check that the text stays readable. The background
        can glow in each song's cover colours without leaving your theme's.</li>
        <li><strong>A new layout on computers.</strong> There's a sidebar with your playlists, a player bar
        along the bottom, and on wide windows Now playing stays docked on the right with Up next under
        it.</li>
        <li><strong>Phone gestures.</strong> Swipe the mini player to skip, swipe a song to play it next,
        and flick the player away to close it.</li>
      </ul>
      <h3>Under the hood</h3>
      <ul>
        <li><strong>Signed updates.</strong> On computers and Android, Uriel downloads new versions itself and
        only installs one that matches GitHub's checksum and carries my signature, which I make on my own
        computer.</li>
        <li><strong>Bug fixes.</strong> I reviewed the whole codebase twice and fixed more than 40 bugs in
        playback, downloads, sync, track matching and the local server, and I keep fixing the ones people
        report.</li>
        <li><strong>Moving over from Muriel.</strong> On first start, Uriel copies your Muriel playlists,
        settings and songs and leaves Muriel's own files as they are.</li>
      </ul>

      <h2>How it's built</h2>
      <p>The desktop app runs on Electron and the phone apps use Capacitor, and they share one JavaScript
      interface. The code is split into desktop, phone and shared folders. The phone layer is written in
      TypeScript, and Android's player is native Kotlin on Media3. On computers, yt-dlp and ffmpeg handle
      streams and downloads and install themselves the first time you open the app. Uriel's own code in the
      desktop app went from 46 MB to under 8 MB once I dropped the extra copies of libraries it was carrying.
      Builds are made by GitHub Actions and published on the Releases page.</p>
    `,
    links: [
      { label: "Site", href: "https://esperant0s.github.io/Uriel/" },
      { label: "GitHub", href: "https://github.com/Esperant0s/Uriel" },
      { label: "Download", href: "https://github.com/Esperant0s/Uriel/releases/latest" },
    ],
  },
  {
    slug: "initiative",
    title: "Initiative",
    description: "A shared scheduler that helps your group find a time when everyone can play.",
    image: "/images/initiative.jpg",
    images: [
      { src: "/images/initiative.jpg", alt: "Initiative's front page in dark mode: Find a time that works for the whole group" },
      { src: "/images/initiative-group.jpg", alt: "A group's week as a heatmap that gets brighter the more people are free, under a list of the best times" },
      { src: "/images/initiative-poll.jpg", alt: "A date poll for a D&D session with three proposed times; Saturday is leading with four yes votes" },
    ],
    body: `
      <p>The hardest boss in any D&amp;D campaign is the calendar. I made Initiative for my own group, so we
      could stop asking "when is everyone free?" and just look. It works for game nights, book clubs, trips or
      anything else you plan with friends, and it's free.</p>

      <h2>What it does</h2>
      <p>You make a group and send your friends its invite link. Everyone paints the hours they're usually
      free, once, and the group page shows where those hours overlap.</p>
      <ul>
        <li><strong>A heatmap of the week</strong> that gets greener the more people are free. Tap a square to
        see who can make it. The best times are listed for you, and if no time works for everyone, you get the
        closest ones.</li>
        <li><strong>Time zones, handled.</strong> Everyone sees every time in their own zone, on a 12 or
        24-hour clock.</li>
        <li><strong>Date polls.</strong> Propose a few times and let everyone answer Yes, If needed or No. A
        poll can have a deadline, and the winning time becomes a session in one click.</li>
        <li><strong>Sessions</strong> with RSVPs and notes. They can repeat every week or every few weeks, and
        you can skip one week or change the whole series.</li>
        <li><strong>Reminders</strong> by email and in your group's Discord channel, which also hears about new
        polls and sessions.</li>
        <li><strong>Your calendar, both ways.</strong> Link a Google, Apple or Outlook calendar and its events
        count as busy. Only the start and end times are stored, never what the event is. Your sessions also
        come with a private feed that you can add to your own calendar.</li>
        <li><strong>Days away</strong>, for when your usual week doesn't apply.</li>
      </ul>
      <p>You can also install it on your phone like an app.</p>

      <h2>How it's built</h2>
      <p>It's a Next.js app in TypeScript with Supabase for accounts and the database, and it's built to run
      entirely on free plans. Vercel's free plan only runs scheduled jobs once a day, which is no use for
      reminders, so the database's own scheduler calls the site every ten minutes instead.</p>
      <p>The tricky part was time. "Tuesdays from 7" has to stay at 7 when the clocks change, and the
      clocks don't change on the same day everywhere. So weekly hours are kept in each person's own time zone
      and only turned into real moments for the week you're looking at.</p>
    `,
    links: [
      { label: "Site", href: "https://initiative-kappa.vercel.app" },
      { label: "GitHub", href: "https://github.com/Esperant0s/Initiative" },
    ],
  },
  {
    slug: "ocelli",
    title: "Ocelli",
    description: "A file organizer for Linux that sorts your files and finds them again by tag.",
    image: "/images/ocelli.jpg",
    // Taken with 0.3.0, on made-up sample files.
    images: [
      { src: "/images/ocelli.jpg", alt: "Ocelli's suggestions: a choice between Suggest and wait, Tag by itself and Off, and a list of files with a reason under each suggested tag" },
      { src: "/images/ocelli-library.jpg", alt: "Ocelli's library: a search that finds five lecture files, with their tags drawn as small colored eyes" },
    ],
    body: `
      <p>Ocelli sorts your files and folders by rules you set, and lets you tag them so you can find them again.
      Every tag is a small eye. It's named after the simple eyes that insects have next to their big ones, and
      the three in its corner follow your mouse.</p>
      <p>It's my fork of <a href="https://github.com/hsr88/mouzi">Mouzi</a> by Krystian Welcel, which does the
      sorting. The tags and the search are ported from
      <a href="https://github.com/TagStudioDev/TagStudio">TagStudio</a>. I wanted both halves in one app and
      couldn't find one on Linux. The <a href="/blog/it-has-seen-your-downloads-folder">blog post</a> tells the
      whole story.</p>

      <h2>What it does</h2>
      <ul>
        <li><strong>Rules</strong> that move, rename or tag files by type, name, size, age or tag. They work on
        whole folders too.</li>
        <li><strong>A preview first.</strong> The review queue shows what would go where, and every move can be
        undone.</li>
        <li><strong>Your own folders.</strong> Pictures, documents, music and videos go to the folders you
        already have. If another folder is full of similar files, it offers that one.</li>
        <li><strong>Tags on files and folders</strong>, with nicknames, colors and parents. Searching for a
        parent finds everything below it.</li>
        <li><strong>One search box</strong> for names, tags, types and places, with and, or and not.</li>
      </ul>

      <h2>What's different from Mouzi and TagStudio</h2>
      <ul>
        <li><strong>Tags live on the files.</strong> The name of a tag is written onto the file itself, so it
        survives moves and renames, and programs like Dolphin can read it. A plain copy or a zip leaves it
        behind.</li>
        <li><strong>It suggests tags.</strong> Ocelli looks at names, folders, the words in documents and the
        dates of photos, and learns from every yes and no. It can wait for your answer or tag by itself, and it
        always says why. There's no AI model in it, and nothing leaves your computer.</li>
        <li><strong>It looks like this site.</strong> Same font, same menu, same 13 themes.</li>
      </ul>

      <h2>How it's built</h2>
      <p>It's a Tauri app: the window is React and TypeScript, and everything that touches files is Rust. Tags
      are kept in the extended attributes that Linux file systems already have, with a copy in a small SQLite
      database that makes searching fast and puts a tag back when another program drops it.</p>
      <p>It's built for Ubuntu 24.04 and systems based on it, like Zorin OS 18. It's still very new, so look at the
      preview before you let it loose on files you care about. Because of TagStudio's license, Ocelli is open
      source under the GPL.</p>
    `,
    links: [
      { label: "GitHub", href: "https://github.com/Esperant0s/Ocelli" },
      { label: "Download", href: "https://github.com/Esperant0s/Ocelli/releases/latest" },
    ],
  },
];

// Each post gets a row on the Blog page and its own page, newest first. Example entry:
// {
//   slug: "my-post",                          // its address: /blog/my-post
//   title: "My Post",
//   date: "2026-10-26",
//   kind: "note",                             // icon: "code", "note" or "web"
//   description: "One-line summary.",
//   body: `<p>The post, in plain HTML.</p>`,
// },
// In a body, <pre><code> makes a code block. Write its lines without indenting
// them, and type &lt; for <, &amp; for &, and a backslash before any ` or ${.
// <figure><img src="/images/..." alt="..."><figcaption> makes a captioned picture.
export const posts = [
  {
    slug: "it-has-seen-your-downloads-folder",
    title: "It has seen your Downloads folder",
    date: "2027-01-01",
    kind: "code",
    description: "Ocelli sorts files and folders, finds them again by tag, and has more eyes than it needs.",
    body: `
      <p>I wanted a program that sorts my files and folders and lets me tag them, so I can find things again.
      Now there is one. It's called Ocelli, it runs on Linux, and every tag in it is a small eye. Here's how
      it got that way, including the part where it was teal.</p>

      <h2>Sorting or tags, pick one</h2>
      <p>The plan was to look online first and maybe fork something. About a dozen apps got checked. Some sort
      files by rules but don't know what a tag is. Some have great tags but won't sort anything for you. None
      of them did both well on Linux.</p>
      <p>So Ocelli is two of them in one. The sorting comes from
      <a href="https://github.com/hsr88/mouzi">Mouzi</a> by Krystian Welcel, which already had the rules, the
      history and the undo button. The tags come from
      <a href="https://github.com/TagStudioDev/TagStudio">TagStudio</a>, which had the best ones. Its tags can
      have nicknames, colors and parents, so if Networks sits under Uni, looking for Uni finds both. Ocelli
      wouldn't exist without either of them.</p>

      <h2>The tags live on the files</h2>
      <p>Ocelli writes each tag onto the file itself, in a small hidden label that Linux keeps with it. You can
      read it without Ocelli:</p>
      <pre><code>$ getfattr --only-values -n user.xdg.tags "Packing list.txt"
travel</code></pre>
      <p>Rename the file or move it somewhere else, and the tag goes along. Other programs can use the same
      tags too, like Dolphin, KDE's file manager.</p>
      <p>Mouzi had a bug that mattered here. Moving a file to another drive lost those hidden labels, so
      sorting your files could have wiped their tags. That's fixed in Ocelli.</p>
      <p>Some programs also drop the label when they save a file, because they quietly swap in a new one. So
      Ocelli keeps a spare copy of every tag and puts it back.</p>
      <p>It has one weak spot. A plain copy or a zip leaves the tags behind, and only the original keeps
      them.</p>

      <p>Only the name goes on the file, though. Nicknames, parents and colors stay in Ocelli's own database.</p>
      <p>Finding things is one search box. <code>#travel</code> looks at tags only, <code>-invoice</code>
      leaves the invoices out, and <code>path:Uni</code> looks in one place.</p>
      <figure>
        <img src="/images/ocelli-search.jpg" width="779" height="414" alt="Ocelli's search with five lecture files, most of them tagged Uni and Networks, each tag drawn as a small colored eye" />
        <figcaption>Sample files. Nobody's real ones are this tidy.</figcaption>
      </figure>

      <h2>It has opinions</h2>
      <p>Tagging a whole folder by hand is nobody's idea of fun, so Ocelli guesses. It looks at names, folders,
      the words inside documents and the dates of photos, and compares them with what you've tagged before. It
      also tells you why, and it learns from every yes and every no.</p>
      <p>You decide how bold it gets. It can suggest a tag and wait, or tag by itself when it's sure, and you
      can undo that too.</p>
      <p>There's no AI model in there, just a lot of counting, and nothing leaves your computer. On a set of
      made-up sample files, with five examples for each tag, 87 of 100 suggestions were right. For the ones
      it's sure enough to add by itself, it was 98 of 100.</p>
      <figure>
        <img src="/images/ocelli-suggestions.jpg" width="1180" height="648" alt="The Suggestions page: a choice between Suggest and wait, Tag by itself and Off, and a list of files with a reason under each suggested tag" />
        <figcaption>Every guess comes with a reason. One of the eyes blinked for the photo.</figcaption>
      </figure>

      <h2>It asks before it touches anything</h2>
      <p>You write the rules. They go by type, name, size, age or tag, and they can move things, rename them or
      tag them. They work on whole folders too. A program that moves your stuff around needs manners,
      though:</p>
      <ul>
        <li><strong>It shows you first.</strong> Downloads starts in a review queue. You see what would go
        where, and nothing moves until you say so.</li>
        <li><strong>It can take it back.</strong> Every move is in the history, with an undo.</li>
        <li><strong>It leaves code alone.</strong> A code project counts as one thing, so it never gets pulled
        apart.</li>
      </ul>

      <h2>About that Downloads folder</h2>
      <p>When I first ran Ocelli on my own laptop, it sorted my Downloads into neat new folders, all of them
      inside Downloads. It made one for pictures while my real Pictures folder sat right there.</p>
      <p>That's just how the default rules worked. Now pictures, documents, music and videos go to the folders
      that already exist. If some other folder is full of similar files, it offers that one first. It even
      offers to move the things its old version put in the wrong place.</p>

      <h2>It used to be teal</h2>
      <p>Its first name was Tidytag, and it was light and teal. That didn't last the evening. I wanted a name
      that fits with everything else I make: Esper, eyes, watching.</p>
      <p>Ocelli are the small, simple eyes that many insects have next to their big ones. It's also the word for
      eye-shaped spots, like the ones on a butterfly's wings. That's pretty much what a tag is, a little spot
      that makes something easy to see. So every tag became an eye in its own color.</p>
      <p>Then it got the look of this site: the same font, the same menu with the slashes, and all 13 themes.
      The three eyes in the corner follow your mouse. Of course they do.</p>

      <h2>What it won't do</h2>
      <p>It only runs on Linux, and GNOME's file manager doesn't show the tags. It's also very new, so look at
      the preview before you let it loose on files you care about. If you want to try it, it's
      <a href="https://github.com/Esperant0s/Ocelli">on GitHub</a>.</p>

      <p>Anyway, that makes four eyes of mine that follow your cursor, counting
      <a href="/blog/my-website-has-a-temper">the one on my home page</a>. I'm starting to see a pattern.</p>
    `,
  },
  {
    slug: "my-website-has-a-temper",
    title: "My website has a temper",
    date: "2026-12-30",
    kind: "code",
    description: "How the eye works, and how it decides if you're really sorry.",
    body: `
      <p>There's an eye on my <a href="/">home page</a>. It watches your cursor, it likes being petted, and
      if you poke it too many times it locks you out of the whole site until you say sorry. Here's how it
      works, including the part where it spent its first two months accepting insults as apologies.</p>

      <h2>It watches</h2>
      <p>The eye isn't a picture. It's drawn by code, spikes and all. The iris follows your cursor, but it
      never jumps straight there. On every frame it covers 12% of the distance that's left, so it glides
      and slows down as it arrives:</p>
      <pre><code>look.x += (tx - look.x) * 0.12;
look.y += (ty - look.y) * 0.12;</code></pre>
      <p>It blinks every 6 to 12 seconds, and about one blink in ten is a double. Put your cursor right on
      it and it stops blinking. It holds your gaze instead.</p>

      <h2>It likes being petted</h2>
      <p>Stroke your cursor back and forth across the eye. After a few quick changes of direction the pupil
      goes big and round, like a happy cat's, and little hearts float up. On a keyboard, the left and right
      arrow keys count as petting too.</p>
      <figure>
        <img src="/images/eye-happy.jpg" alt="The eye being petted: a big round pupil and brightly glowing spikes" />
        <figcaption>A happy eye.</figcaption>
      </figure>
      <p>Petting also clears your record. The eye forgets your recent clicks and drops its scowl.</p>

      <h2>It has a limit</h2>
      <p>Click it once and it scowls at you for a couple of seconds, bloodshot veins included. Click it seven
      times in three seconds and a ball of light gathers in the pupil, a laser fills your screen, and
      you're locked out for five minutes. The time is saved in your browser, so reloading doesn't help, and
      every page on the site turns into the same angry eye.</p>
      <p>The laser has been there from the start. The first version of this site is from October 26, and the
      laser went in at 11 that night.</p>

      <h2>Saying sorry</h2>
      <p>You can wait out the five minutes, or you can apologize. There's no AI reading your message, just a
      short list of rules:</p>
      <ul>
        <li><strong>Say an actual apology.</strong> "Sorry", "my bad" and "forgive me" all work.</li>
        <li><strong>Don't take it back.</strong> "Sorry not sorry" and "sorry lol" don't count.</li>
        <li><strong>Use real words.</strong> Mashing the keyboard gets you "The eye can't make sense of
        that."</li>
        <li><strong>Make it about you.</strong> "Sorry the weather was bad today" gets you "Whose apology is
        that? Say it like you mean it."</li>
      </ul>
      <p>The first version was too strict. It turned down "I won't do it again, sorry" because it saw "won't"
      close to "sorry" and decided you were taking it back. It also thought crying emoji were gibberish. Both
      were fixed two days later.</p>

      <h2>Then it was too nice</h2>
      <p>This week I caught the opposite problem. The rules checked that you said sorry, but not what you said
      after it. So you could type "sorry, idiot" and get this:</p>
      <blockquote><p>The eye accepts your apology.</p></blockquote>
      <p>My first fix was a list of insults. A plain list would be unfair, though, because people are hard on
      themselves when they apologize. "I'm sorry, I was an idiot" is a perfectly good apology. So the eye
      reads the words around an insult to work out who it's about. If it's about you, fine. If it's about the
      eye, you stay outside.</p>
      <figure>
        <img src="/images/eye-lockout.jpg" alt="The lockout page: a scowling eye above the words You have angered the eye, and its reply: The eye heard that insult. Try again without it." />
        <figcaption>What "sorry, idiot" gets you now.</figcaption>
      </figure>
      <p>It sees through the usual tricks too. "1d10t", "i.d.i.o.t" and "idiooot" all read as the same word.
      It only looks at whole words, so you can still be sorry you missed class.</p>
      <p>Then I typed "sorry doodoohead" and it let me right in. No list can know every silly name somebody
      makes up. So now it works the other way around too. If you say sorry and then call the eye a name it
      doesn't know, that isn't an apology.</p>
      <p>It still isn't perfect, and it only knows English.</p>

      <p>Anyway, <a href="/">go say hi to it</a>. Be gentle. If you can't be gentle, you know what to say.</p>
    `,
  },
];

// Put photos in a /photos folder and list them here. Example entry:
// { src: "/photos/sunset.jpg", alt: "Sunset over the harbor" },
export const photos = {
  caption: "",
  items: [],
};
