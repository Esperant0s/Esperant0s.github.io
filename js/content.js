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
    images: [
      { src: "/images/nova-player.jpg", alt: "Nova's home screen: a big billboard for Tears of Steel above a row of recently added movies" },
      { src: "/images/nova-player-details.jpg", alt: "A series page with play and My List buttons, season tabs and episode thumbnails" },
      { src: "/images/nova-player-live.jpg", alt: "The Live TV guide: channel groups, a channel list, and what's on now and next" },
      { src: "/images/nova-player-search.jpg", alt: "Search with an on-screen keyboard beside rows of results" },
    ],
    body: `
      <p>Nova Player is an IPTV app I built for my Samsung TV. I wanted something that feels like a
      streaming service instead of a spreadsheet of channels, so it's designed to be used from the couch
      with nothing but the TV remote.</p>

      <h2>What it does</h2>
      <p>You sign in with an Xtream Codes account or an M3U playlist from your IPTV provider, and Nova turns
      it into a library you'd actually want to browse: a big billboard for whatever you're looking at, rows
      for Continue Watching, My List and Recently Added, and a row for every category. There's also a demo
      library, so you can try it without an account.</p>
      <ul>
        <li><strong>Movies and series</strong> with resume, a next-episode countdown, and menus for audio,
        subtitles, quality, speed and picture fit. It remembers your language choices.</li>
        <li><strong>Live TV</strong> with a guide showing what's on now and next, instant channel zapping,
        typing a channel number, jumping back to the previous channel, and favourites. If a stream fails
        because every connection on your account is in use, it tells you so.</li>
        <li><strong>Region filters</strong> that sort a huge catalogue into Arabic, Western, Turkish, Korean,
        Japanese, Anime, Kids, Sports and more, using category names, cast names and movie info.</li>
        <li><strong>Instant search</strong> with an on-screen keyboard.</li>
        <li><strong>An idle screen</strong>: after a few minutes without a key press, a slideshow of titles
        you're watching, My List and Top Picks takes over, with background art and plot. OK opens the title
        on screen, and any other key takes you back.</li>
      </ul>

      <h2>How it's built</h2>
      <p>It's plain HTML, CSS and JavaScript packaged as a Tizen web app, with no framework. The library is
      cached on the TV, so the app opens instantly and refreshes in the background, and only the cards on
      screen are drawn, so a 50,000-title catalogue scrolls as smoothly as a small one. On the TV it plays
      through Samsung's built-in video player, which handles live streams, HLS and MKV with hardware
      decoding. On a computer it runs in the browser, with a small local server that gets around CORS for
      testing.</p>
    `,
    links: [{ label: "GitHub", href: "https://github.com/Esperant0s/nova-player" }],
  },
  {
    slug: "uriel",
    oldSlugs: ["mural"], // its address before the rename: /projects/mural still opens it
    title: "Uriel",
    description: "A music player for computers and phones that streams, downloads and keeps a local library.",
    image: "/images/uriel.jpg",
    images: [
      { src: "/images/uriel.jpg", alt: "Uriel's home screen: a row of trending songs above the player bar, with a song playing" },
      { src: "/images/uriel-lyrics.jpg", alt: "The Now playing panel open beside the home screen, with the cover and the current lyric line" },
      { src: "/images/uriel-karaoke.jpg", alt: "Fullscreen karaoke: album art and controls on the left, synced lyrics on the right" },
      { src: "/images/uriel-audio.jpg", alt: "The Audio panel on its Equalizer tab, with a ten-band curve dialled in" },
      { src: "/images/uriel-phone.jpg", alt: "Uriel on a phone: the home screen, Now playing with synced lyrics, and On repeat with play counts" },
      { src: "/images/uriel-phone-search.jpg", alt: "Uriel on a phone: search results for Chappell Roan, and the Up next queue" },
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
        <li><strong>Your look</strong>: an image, GIF or video background with optional glass blur, and a
        compact layout with the queue and lyrics in a slide-over drawer.</li>
      </ul>

      <h2>What I added</h2>
      <ul>
        <li><strong>A native player on Android.</strong> Songs play through Android's own media player
        instead of a web page, so music keeps going with the screen off, and the lock screen, notification
        and earbud buttons all work. A tap on your earbuds starts the last song even when Uriel is closed.
        The equalizer, effects and crossfade run in the native player too.</li>
        <li><strong>Songs that start faster and fail less.</strong> Uriel keeps track of which source is
        working and tries them in order, so when YouTube blocks a connection a song starts from another
        source in a couple of seconds, and one that can't be found says so right away. A stream that dies mid-song picks up again,
        and you can play through your own YouTube sign-in if YouTube asks for one.</li>
        <li><strong>In-app updates.</strong> Uriel downloads new versions itself and checks each file against
        GitHub's checksum. It restarts into the new version on Windows, macOS and Linux and opens the installer
        on Android.</li>
        <li><strong>Music already on your device.</strong> On a computer it finds songs in your Music and
        Downloads folders and plays them where they are, without copying them. On Android it reads the
        phone's music library, and on iPhone it reads Uriel's folder in the Files app.</li>
        <li><strong>Better offline.</strong> A small arrow marks every song that plays without internet, and
        saved songs start at once instead of searching online first.</li>
        <li><strong>A bigger, safer library.</strong> Playlists, favorites and history moved to storage
        without the old 5 MB limit, and a failed load can no longer wipe them.</li>
        <li><strong>A tidier interface.</strong> The player bar has centred, Spotify-style controls, the app
        opens about a second sooner and in your chosen theme, and each version only shows the settings that
        work on it.</li>
        <li><strong>Downloads you can keep.</strong> Pick Original, M4A, MP3 or FLAC, and every saved song
        gets its album, track, year and cover written into the file. Downloads keep going with the app in
        the background, and on Android a song plays while it downloads, about a second to the first sound
        instead of three.</li>
        <li><strong>Easier to undo.</strong> Removing songs from a playlist, your favourites or the queue
        shows an Undo button instead of asking first, and Back goes through every page you came from, at
        the place you left it.</li>
        <li><strong>Phone gestures.</strong> Swipe the mini player to skip, swipe a song to play it next,
        and flick the player away to close it.</li>
        <li><strong>Bug fixes.</strong> I reviewed the whole codebase twice and fixed more than 40 bugs in
        playback, downloads, sync, track matching and the local server, and I keep fixing the ones people
        report.</li>
        <li><strong>Moving over from Muriel.</strong> On first start, Uriel copies your Muriel playlists,
        settings and songs and leaves Muriel's own files as they are.</li>
      </ul>

      <h2>How it's built</h2>
      <p>The desktop app runs on Electron and the phone apps use Capacitor, and they share one JavaScript
      interface. The code is split into desktop, phone and shared folders. The phone layer is written in
      TypeScript, and Android's player is native Kotlin on Media3. yt-dlp and ffmpeg handle streams and
      downloads and install themselves the first time you open the app. The desktop download went from
      46 MB to under 8 MB once I dropped the libraries it no longer used. Builds for every platform are made
      by GitHub Actions and published on the Releases page.</p>
    `,
    links: [
      { label: "Site", href: "https://esperant0s.github.io/Uriel/" },
      { label: "GitHub", href: "https://github.com/Esperant0s/Uriel" },
      { label: "Download", href: "https://github.com/Esperant0s/Uriel/releases/latest" },
    ],
  },
];

// Each post gets a row on the Blog page and its own page. Example entry:
// {
//   slug: "my-post",                          // its address: /blog/my-post
//   title: "My Post",
//   date: "2026-10-26",
//   kind: "note",                             // icon: "code", "note" or "web"
//   description: "One-line summary.",
//   body: `<p>The post, in plain HTML.</p>`,
// },
export const posts = [];

// Put photos in a /photos folder and list them here. Example entry:
// { src: "/photos/sunset.jpg", alt: "Sunset over the harbor" },
export const photos = {
  caption: "",
  items: [],
};
