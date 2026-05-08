export const tracks = [
  // MAYHEM album tracks
  { id: 'mayhem-01', albumId: 'mayhem', number: '01', title: 'MAYHEM', duration: '03:45', explicit: true, hasLyrics: true },
  { id: 'mayhem-02', albumId: 'mayhem', number: '02', title: 'DIAMOND VOID', duration: '04:12', explicit: false, hasLyrics: true },
  { id: 'mayhem-03', albumId: 'mayhem', number: '03', title: 'ELECTRIC SIN', duration: '03:22', explicit: false, hasLyrics: true },
  { id: 'mayhem-04', albumId: 'mayhem', number: '04', title: 'CHROME TEARS', duration: '05:01', explicit: false, hasLyrics: true },
  { id: 'mayhem-05', albumId: 'mayhem', number: '05', title: 'VENOM & LACE', duration: '03:55', explicit: false, hasLyrics: true },
  { id: 'mayhem-06', albumId: 'mayhem', number: '06', title: 'OBSIDIAN SKY', duration: '04:30', explicit: false, hasLyrics: true },
  { id: 'mayhem-07', albumId: 'mayhem', number: '07', title: 'OBLIVION CALLING', duration: '03:48', explicit: false, hasLyrics: true },
  { id: 'mayhem-08', albumId: 'mayhem', number: '08', title: 'NEON DECAY', duration: '04:02', explicit: true, hasLyrics: true },
  { id: 'mayhem-09', albumId: 'mayhem', number: '09', title: 'SACRED NOISE', duration: '03:15', explicit: false, hasLyrics: true },
  { id: 'mayhem-10', albumId: 'mayhem', number: '10', title: 'PHANTOM WIRE', duration: '04:22', explicit: false, hasLyrics: true },
  { id: 'mayhem-11', albumId: 'mayhem', number: '11', title: 'LIQUID PRAYER', duration: '03:38', explicit: false, hasLyrics: true },
  { id: 'mayhem-12', albumId: 'mayhem', number: '12', title: 'MAYHEM (REPRISE)', duration: '02:42', explicit: false, hasLyrics: true },

  // Profile liked tracks (from other albums)
  { id: 'btw-electric-chapel', albumId: 'born-this-way', number: '08', title: 'Electric Chapel', duration: '04:11', explicit: false, hasLyrics: true },
  { id: 'chromatica-plastic-doll', albumId: 'chromatica', number: '09', title: 'Plastic Doll', duration: '03:41', explicit: false, hasLyrics: true },
  { id: 'joanne-john-wayne', albumId: 'joanne', number: '03', title: 'John Wayne', duration: '03:22', explicit: false, hasLyrics: true },
  { id: 'fame-monster-speechless', albumId: 'the-fame-monster', number: '06', title: 'Speechless', duration: '04:28', explicit: false, hasLyrics: true },

  // Recently played tracks for profile
  { id: 'chrome-dreams-01', albumId: 'runway', number: '01', title: 'Chrome Dreams', duration: '03:30', explicit: false, hasLyrics: false },
  { id: 'concrete-echo-01', albumId: 'the-dead-dance', number: '01', title: 'Concrete Echo', duration: '04:15', explicit: false, hasLyrics: false },
  { id: 'fragile-chaos-01', albumId: 'abracadabra', number: '01', title: 'Fragile Chaos', duration: '03:55', explicit: false, hasLyrics: false }
]

export const lyrics = {
  'mayhem-03': {
    trackId: 'mayhem-03',
    title: 'ELECTRIC SIN',
    albumTitle: 'MAYHEM',
    albumYear: '2026',
    trackNumber: '03',
    duration: '03:22',
    credits: 'Written by Lady Gaga & Michael Polansky\nProduced by Chaos, BloodPop® & Burns',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9ASyY0Rj6Tx7pZA_jHxXhjPKZ8aS6aBFjt0kCLHv1t5BqZveRKWcmo138V7NQCY9pMyJLt6nTU5rDVwTcZHucWXm9CfvWn7G4mZxjigN-E6W1qX5c8rtC_msr81Fdi6s2kN1exCg93J8dXlsBAN5Zgge1Q1AgVhFgU1KDmpiKaGlWmHZYJRH3itgq0HBtWBcZhHh4_dM2m2cSZWWz8n43yQD7SJPY0A7XyjiueBu9WLS9KY2mqBah4qaTYvF7CnohkPkN4Hw8qMXk',
    sections: [
      { type: 'verse', label: '[Verse 1]', lines: ['Neon static in the hall of mirrors', 'Your digital heartbeat is getting clearer', 'A synthetic breath on a cold glass screen', 'The purest high I\'ve ever seen'] },
      { type: 'chorus', label: '[Chorus]', lines: ['Oh, it\'s an electric sin', 'Underneath your liquid skin', 'Wire my heart to the mainframe', 'Whisper my digital name'] },
      { type: 'verse', label: '[Verse 2]', lines: ['Glitch in the system, a crack in the code', 'Watch as the binary stars explode', 'We are the ghosts in the cold machine', 'Living a life in the space between'] },
      { type: 'bridge', label: '[Bridge]', lines: ['Syncing... Loading... Fading...', 'Into the electric nothingness'] },
      { type: 'chorus', label: null, lines: ['Oh, it\'s an electric sin', 'Underneath your liquid skin'] }
    ],
    nextTrack: { id: 'mayhem-04', number: '04', title: 'OBLIVION CALLING' }
  },
  'mayhem-01': {
    trackId: 'mayhem-01',
    title: 'MAYHEM',
    albumTitle: 'MAYHEM',
    albumYear: '2026',
    trackNumber: '01',
    duration: '03:45',
    credits: 'Written by Lady Gaga & BloodPop\nProduced by BloodPop® & Burns',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBi4frRJ9hS4OY8TFlvlq-ix9W5Z1r2PicAfGFaVR0lOgeJGlfrOktjEVgdy3aAl7D767GDMfUcI6RjgpGPxp5-azlmkH4iRT6Yxi0Cw7vOijR70BQLsfqeAG-rqv2sue9BVsB54KZ6nArV2bl897ydmzEsK8PToMPu4FB2pebW_qBYppCWgCEdpWlhxMEu-e-bKE6IXVxUMLOOhfKi9SBSWLp4L2T6Gq6p8AkGa2yWKxvkX_bTt5Qlon3CxCpbg_EUv8iNQrfhRF_Q',
    sections: [
      { type: 'verse', label: '[Verse 1]', lines: ['Welcome to the chaos, take my hand', 'We\'re burning down the promised land', 'No rules, no gods, no masterplan', 'Just MAYHEM dancing in the sand'] },
      { type: 'chorus', label: '[Chorus]', lines: ['This is MAYHEM, baby, can you feel it?', 'Every broken piece is how we heal it', 'Set the world on fire, watch it glow', 'MAYHEM is the only way I know'] }
    ],
    nextTrack: { id: 'mayhem-02', number: '02', title: 'DIAMOND VOID' }
  }
}
