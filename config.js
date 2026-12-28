window.CONFIG = {
  name: 'TBX3',
  aka: 'Geld $ebinski',

  bio: [
    ['name', 'tbx'],
    ['age', '37'],
    ['location', 'Tennessee 🇺🇸'],
    ['likes', 'guns, beer, cows, america, trucks, steak, freedom'],
    ['dislikes', 'liberals, vegans, taxes, immigrants, vegetables, cyclists'],
    ['hobbies', 'gaming, drinking, arguing, walking'],
    ['IQ', '147'],
    ['status', 'sigma'],
    ['religion', 'catholic'],
    ['music', 'country'],
    ['food', 'meat'],
    ['drink', 'beer'],
    ['politics', 'complicated'],
    ['motto', 'don’t tread on me 🦅'],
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
      ['system', 'LeaOS 20'],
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
  },

  links: [
    { label: 'Steam', url: 'https://steamcommunity.com/id/ronnyronan/' },
    { label: 'Tbx3 discord', url: 'https://discord.com/users/1021700689887494145' },
  ],

  lastfm: { user: 'Ragaire', apiKey: '5e3ba1781e3310c6e705010d538f9b33' },

  favouriteGames: [],

  // Opening intro: drop wallpapers in intro/ and list them here.
  // Each entry: 'intro/x.jpg' or { desktop: 'intro/x.jpg', mobile: 'intro/x-mobile.jpg' }
  // (portrait screens get mobile). Leave images empty to turn the intro off.
  intro: {
    seconds: 2.6, // total length before the site appears
    show: 1,      // how many random wallpapers to cycle per visit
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
