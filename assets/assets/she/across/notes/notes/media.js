// Photos, films and sound for the field-notes page.
// An item appears ONLY when consent.given is true. If anyone under 18 is in it,
// consent.guardians must also be true. Record who agreed, when, and in which language
// they were asked. To take something down, set given to false.
window.MEDIA = [
  {
    type: 'video', // 'video' | 'image' | 'audio'
    embed: 'https://www.youtube-nocookie.com/embed/VIDEO_ID', // loads only when the reader presses play
    poster: 'media/beach-poster.jpg',
    caption: {
      'zh-HK': '西爪哇南岸，印度洋邊。',
      en: 'The south coast of West Java, on the Indian Ocean.',
      ja: '西ジャワの南岸、インド洋のほとり。',
      th: 'ชายฝั่งทางใต้ของชวาตะวันตก ริมมหาสมุทรอินเดีย',
      id: 'Pantai selatan Jawa Barat, di tepi Samudra Hindia.',
    },
    credit: [{ text: 'Wawa', lang: 'id' }],
    minors: true,
    consent: { given: false, guardians: false, who: '', date: '', askedIn: '' },
  },
  // { type: 'image', src: 'media/x.jpg', caption: {...}, credit: [...], minors: false, consent: {...} },
  // { type: 'audio', src: 'media/tai-o-tide.mp3', caption: {...}, credit: [...], minors: false, consent: {...} },
];
