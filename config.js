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

  links: [
    { label: 'Steam', url: 'https://steamcommunity.com/id/ronnyronan/' },
    { label: 'Tbx3 discord', url: 'https://discord.com/users/1021700689887494145' },
  ],

  lastfm: { user: 'Ragaire', apiKey: '5e3ba1781e3310c6e705010d538f9b33' },

  favouriteGames: [],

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
