window.CONFIG = {
  name: 'TBX3',
  aka: 'Geld $ebinski',

  bio: [
    ['name', 'tbx'],
    ['age', '37'],
    ['location', 'Tennessee 🇺🇸'],
    ['IQ', '147'],
  ],

  // The thing I made. Delete this whole block to hide the section.
  build: {
    heading: 'Pocket Player',
    image: 'builds/pocket-player.webp',
    alt: 'Back of a Huawei P20 Lite in a clear case, with the battery, ribbon cables and circuit board showing',
    title: 'My mp3 Player',
    story: 'A dead piece of shit huawei p20 lite turns out to make a good mp3 player. The battery was always terrible, but a flash of LeaOS 20 and a custom default home-screen launcher app makes the perfect ipod thing.',
    specs: [
      ['phone', 'Huawei P20 Lite, 2018'],
      ['system', 'LeaOS 20', 'https://sourceforge.net/projects/altairfr-huawei/files/LeaOS-20.0/'],
      ['player', 'custom app, under 50 KB'],
      ['removed', 'cameras, speakers, back cover'],
      ['case', 'clear plastic and tape'],
    ],
    screens: [
      { src: 'builds/launcher-now.webp', alt: 'Now playing screen: Eye In The Sky by The Alan Parsons Project' },
      { src: 'builds/launcher-albums.webp', alt: 'Album grid' },
      { src: 'builds/launcher-rail.webp', alt: 'Song list with a large letter K while scrolling A to Z' },
    ],
    download: { label: 'Download the launcher', file: 'builds/PocketPlayer-4.apk', note: 'APK, 49 KB. Android 8 or newer.' },
    // The popup. Each block is a heading and a list of lines.
    about: {
      button: 'How it works',
      title: 'Pocket Player',
      intro: 'Turns an old shitty phone into an ipod. Press Home and theres your music, thats it.',
      blocks: [
        ['What it does', [
          'Plays the mp3s on your phone. Albums, artists, songs.',
          'The whole thing changes colour to match the album cover. WOW!!!',
          'Gapeless playback (gapless)',
          'Wekrs with bluetoof headfones',
          '> It literally cant go online.',
        ]],
        ['How to use it', [
          'Swipe the cover to skip.',
          'Double tap the cover or any empty bit to turn the screen off, (my power button is mushy as hell.)',
          'Slide your thumb down the right side to fly through A to Z.',
          'Your other apps are still there, theyre in the menu.',
        ]],
        ['Putting it on your phone', [
          'Download it on the phone and open it. Then click install. ',
          'put your music in the Music folder then rescan music.',
          'in android settings change default home-screen lauincher to pocket player',
          'Double tap to turn off will ask for admin, allow it (its so it can turn the phone off)',
        ]],
      ],
    },
  },

  // Ragaire Chat section at the bottom. Delete this whole block to hide it.
  chat: {
    heading: 'Ragaire Chat',
    logo: 'builds/ragaire-logo.webp',
    title: 'My personal ripoff',
    story: 'I made my own snapchat/TG/Whatsapp. Snaps, chats and voice notes, for me and the people I let in. It gives everyone their own page too, this is mine. Ironically, it uses GoLang, Developed by Google ie the BIGGEST DATA STEALER IN HISTORY!!!!!!!!!!!!!',
    privacy: 'Messages, snaps and voice notes are end to end encrypted with MLS, I can still see who you talk to and when, just not what you said. It may not be perfect but im a schizo chud and i dont like social media companies. AND ALGORITHMS. It is unaudited because i dont care.',
    links: [
      { label: 'OpenMLS, the encryption it uses', url: 'https://github.com/openmls/openmls' },
      { label: 'How MLS works', url: 'https://www.rfc-editor.org/rfc/rfc9420.html' },
    ],
    image: 'builds/ragaire-page.webp',
    alt: 'My Ragaire Chat page: TBX3 title over an eagle and an American flag',
    button: 'See my page',
    url: 'https://me.ragaire.chat/ronan',
    note: 'Invite only. You can ask to join from there, Helps if i like you, or know you',
  },

  // Guestbook at the very bottom. It stays hidden whenever its server does not answer.
  guestbook: {
    heading: 'Guestbook',
    title: 'Sign my shit cuh',
    story: 'Everything gets reviewed by a bot on my steam deck before it gets here , so dont expect it to appear right away!!!!',
    button: 'Sign it',
    api: 'https://guestbook.ragaire.chat',
  },

  links: [
    { label: 'Steam', url: 'https://steamcommunity.com/id/ronnyronan/' },
    { label: 'Tbx3 discord', url: 'https://discord.com/users/1021700689887494145' },
  ],

  lastfm: { user: 'Ragaire', apiKey: '5e3ba1781e3310c6e705010d538f9b33' },

  favouriteGames: [],

  // After the intro a village builds itself, then the page comes in on top.
  // One is picked at random each visit. Delete this whole block to turn it off.
  town: {
    dim: 0.55,  // how dark the village goes behind the text, 0 to 1
    videos: ['town/rosduff', 'town/inishfinn', 'town/athard'],
  },

  intro: {
    seconds: 2.6,
    show: 1,   
    images: [
      { desktop: 'intro/2611-desktop.jpg', mobile: 'intro/2611-mobile.jpg' },
      { desktop: 'intro/2610-desktop.jpg', mobile: 'intro/2610-mobile.jpg' },
      { desktop: 'intro/2609-desktop.jpg', mobile: 'intro/2609-mobile.jpg' },
      { desktop: 'intro/2608-desktop.jpg', mobile: 'intro/2608-mobile.jpg' },
      { desktop: 'intro/2607-desktop.jpg', mobile: 'intro/2607-mobile.jpg' },
      { desktop: 'intro/2606-desktop.jpg', mobile: 'intro/2606-mobile.jpg' },
      { desktop: 'intro/2604-desktop.jpg', mobile: 'intro/2604-mobile.jpg' },
      { desktop: 'intro/2603-desktop.jpg', mobile: 'intro/2603-mobile.jpg' },
      { desktop: 'intro/2602-desktop.jpg', mobile: 'intro/2602-mobile.jpg' },
      { desktop: 'intro/2601-desktop.jpg', mobile: 'intro/2601-mobile.jpg' },
      { desktop: 'intro/2512-desktop.jpg', mobile: 'intro/2512-mobile.jpg' },
      { desktop: 'intro/2511-desktop.jpg', mobile: 'intro/2511-mobile.jpg' },
    ],
  },

  limits: { topSongs: 5, topAlbums: 10 },
};
