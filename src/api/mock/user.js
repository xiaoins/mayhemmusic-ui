export const defaultUser = {
  id: 'user-01',
  name: 'ELARA VOID',
  email: 'elara@void.com',
  memberSince: 2024,
  rank: '1,204',
  concerts: 84,
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQ2myGzndGUd9iMumbmPjQOwwKHUt6xfOVEEYApJ419Jqyx6WQ858HNynkrNF4BEBKemot1gN7Gyuh-bFDqx_WQj1UMz0jWyNySUPtG73yIpP4rTSzr732UBjnDtiQ_8j3yNGSmb1AjYnIG08Fqqa86jQ49-xhAzO2mHdbwFMdoCmOWi2FW8IksqOUh8KZ3g0lm1tm5oODe-v5sAiEctqHHmQBK6r_UykiXdw5Ot6mBO7gIHmWzAffvhem9WMOoGu0oqqi5DP6HtST',
  likedTracks: ['btw-electric-chapel', 'chromatica-plastic-doll', 'joanne-john-wayne', 'fame-monster-speechless', 'mayhem-06'],
  recentlyPlayed: ['chrome-dreams-01', 'concrete-echo-01', 'fragile-chaos-01'],
  savedProducts: ['prod-03', 'prod-04', 'prod-05', 'prod-06']
}

// Recently played display data (includes album cover info)
export const recentlyPlayedDisplay = [
  {
    trackId: 'chrome-dreams-01',
    title: 'Chrome Dreams',
    type: 'Single',
    year: '2026',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAq9s8IE8e9YqMFtmlzNSyTNwr22e-1RRitLi5l-HLx6qzPbzivZHSCvswlbdFrcdms-oC8X8a7foF8es12SFzgbHEgepk0j_34xU6CuRsznVlAEnaG06YL5kkOhaPpBTPuvzRMP8N0shFuy2JtU-bphV4RnRGIEldOPlFW_C6hG2qGS7D1uSkYXHpk0blSsxk9AktgPPJxsPsZNu8kkvFP3L3OJ9IVMSBm6iZEwlr7foOO-UJYSFxyXKPRWFb55nosEik7X-qy4Sqy'
  },
  {
    trackId: 'concrete-echo-01',
    title: 'Concrete Echo',
    type: 'Album',
    year: '2025',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAUI9siRtbRioG6MRft55c95Uqj-PyKbv9NI2YnMzcU37per3x7tLXkIP2QGUB2L45-EqiipJRssJUEiubQzThhIaA8MbzWyfLW9bGGyN_sSMsdJPoLFbxSqtfp6ui5XjQ9cufyizPxU3z5qbj3Yo132HGGMbMEKIxwNr97OxpxndD-7FuTSyfzgCb2GO_Dmp5DpN7Xo2r1RLUg6g7pIvIdtHToEYpekttAH_bqOvBFfJnYhV5l_ef67iQr1O5DzeG1B6BbQhUrbvJZ'
  },
  {
    trackId: 'fragile-chaos-01',
    title: 'Fragile Chaos',
    type: 'EP',
    year: '2026',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAI4gSHBoH2fNduML18_shWMQ31zfFZoHlmvFa3XH3bSbIW2YqQiExlcFH2PCVtGNkLCH7_Wz97HxypFobfhPvJ0WXrL6bV9NqzXcSDgpG6GiO3jOqRnphGF53XaYBMYpiv2HcFuvRc6827y9zcmLvas0ffdJMuqjAm9Lrjfeee1Ize0wXHkWtdFuyBrti0nzFHEfoTK2ALgv6vjNBH5mcdFphGwFDHeAC8ir-aXUYFZlzQhMu68-8po60o4SgRrJ6ZLdRms70SYi48'
  }
]

// Liked tracks display data (includes thumbnails)
export const likedTracksDisplay = [
  { trackId: 'btw-electric-chapel', num: '01', title: 'Electric Chapel', album: 'Born This Way', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWhMaNncPCZvmAwTzpRPcChXxM0MvWrncDIwT54tmvscval3SqNBUTRSESQY5CVACB2OVW5q98UvxKOXBlhRvoByQ_maB6GV-GlyA-8GeZce5_bW4tlTdfpBY1ENfnsmLo5toirdh_nweMTSpuJERmicDi_O6fy8M83ZmZEQdOrIdpo48IC1d6Wt6LD_4Vht_C3zs1lMNR3VpZhMrQF3NtFptCu0zD1Oj40uGpo06OviTkWPjixNlGhctAbbQ80TpcJcEb3sdVCPDm' },
  { trackId: 'chromatica-plastic-doll', num: '02', title: 'Plastic Doll', album: 'Chromatica', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA46xYK1fIJBOoehdTawwYaA11AXszrTpC-jhWXJMWB21C9r7--tMZnXtODLm3AwMmrpE5GBsCvPVvbsXo-DjJGIOHygRnc2zLf0C3sO_cO7PwxfVKlC7eMwGku1-2Xprl6cO_VIgCrRicihzrWY4tiUFWLAyMMJW7WlbxcGUiGZfeSkU1Di8knHL04WRgiyTQ5Lwebiftc0ysVAzgAM6XDvw_5QGg_i14uiIt2EykFmP8nrYo2bcFVF7HGdwwNudqKl4iM_UyLbujT' },
  { trackId: 'joanne-john-wayne', num: '03', title: 'John Wayne', album: 'Joanne', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCKXA3l62i4p6AFmorBXcbC6dF0G_e938R-m-Bkj-CkV_Kubhj4xf_H3hGSeDtSgS_h2gaRXpYrhv7tl-FMQj8YymbwBiSd8KyX881wVVvg0AXBZjhLJFvV-Afy7l3V0dlyM6_7s7fh2lKmTbku7h5PoNisu-wRufl5poBnjorwP3iwTtFdizVjL8sH8u_GSOir5272Lo4c2J95hfwpqn-mEVPLY5MLLHVLzAr9EBCthFsofmkaONFZAYpYWtlz_8X7bU9xuhFpykkp' },
  { trackId: 'fame-monster-speechless', num: '04', title: 'Speechless', album: 'The Fame Monster', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYjAT8gPHAebJEbrR45PomYGJlq60ECZBjgvKcq7KW2mOzXR7gRRTG5RQc7LjaZVQU12ISjR8zoUXSKqV3M6mBG0gxZR1ao6DfHfCRTZBPKDJkO3b4K9eJPJX74qSj_oxvM7_wvR95hnGKiIhRr6M2G71eotwNOCahFQwxCDNvF7y86RmirxB7xNqKumw1B_D0vN6XRrf5xx98aFfZTex9VLgycfLAplHp0GFn4zOvmR5Q7TdvDNugfr9S4VOtbJfutBVGbLMLgavy' }
]
