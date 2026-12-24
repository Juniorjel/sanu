/**
 * ============================================================
 *  OUR STORY CONFIGURATION
 *  Edit names, memories, love letter, or photos here!
 *  All 36 photos from `photos/` are matched by EXIF date
 *  with fast thumbnails in `photos/thumbs/` and full-res lightbox.
 * ============================================================
 */

window.STORY_CONFIG = {
  // Personalize her name & your name here:
  herName: "My Love",
  yourName: "Yours, Always",

  // Key dates (YYYY-MM-DD)
  firstTalkDate: "2026-06-30",
  birthdayDate: "2026-12-25",

  // Secret Memory Gate (must answer June 30 to unlock the timeline)
  secretGate: {
    eyebrow: "December 25, 2026 • A Birthday Surprise",
    heading: "Before You Open Our Story…",
    questionPrefix: "When did I say",
    quote: "“What a black pp ??”",
    placeholder: "Enter the date (e.g. Month Day)",
    buttonText: "Unlock Our Story",
    hints: [
      "Not quite! Think back to the very first day we ever talked…",
      "Getting closer! Hint: it was the very last day of June.",
      "Almost there — try typing \"June 30\"!",
    ],
    unlockedToast: "You remembered! June 30, 2026 — where it all began ♥",
  },

  // Hero section
  hero: {
    eyebrow: "June 30, 2026 — Forever",
    titlePrefix: "Happy Birthday,",
    subtitle:
      "From our very first \"What a black PP\" on a Tuesday in June, through movie dates, endless August evenings, and the road to Hetauda — every single day with you has been my favorite chapter.",
    scrollCta: "Begin Our Story",
  },

  // Summary highlights shown in "Our Story in Numbers"
  stats: [
    {
      value: 178,
      suffix: "",
      label: "Days Since First Talk",
      detail: "June 30 to December 25, 2026",
    },
    {
      value: 18,
      suffix: "+",
      label: "Unforgettable Meetups",
      detail: "And still counting every week",
    },
    {
      value: 36,
      suffix: "",
      label: "Captured Moments",
      detail: "Tap any photo to view full screen",
    },
    {
      value: 1,
      suffix: "",
      label: "Road Trip to Hetauda",
      detail: "Every mile worth it for you",
    },
  ],

  // Chapters that group the timeline
  chapters: [
    {
      id: "beginning",
      roman: "I",
      navLabel: "Beginning",
      title: "Where It All Began",
      range: "June 30, 2026",
      intro: "One conversation that quietly changed everything.",
    },
    {
      id: "august",
      roman: "II",
      navLabel: "August",
      title: "The August Whirlwind",
      range: "August 9 – August 30, 2026",
      intro:
        "From our very first movie date to nine unforgettable days together in a single month — once we met, we couldn't stay apart.",
    },
    {
      id: "september",
      roman: "III",
      navLabel: "September",
      title: "Golden September",
      range: "September 2 – September 8, 2026",
      intro:
        "Four more meetings in a single week — effortless laughter, familiar comfort, and knowing this was something real.",
    },
    {
      id: "autumn",
      roman: "IV",
      navLabel: "Autumn",
      title: "Reunions & Warm Autumn",
      range: "October 17 – November 18, 2026",
      intro:
        "Every day apart only made seeing your smile again feel even sweeter.",
    },
    {
      id: "hetauda",
      roman: "V",
      navLabel: "Hetauda",
      title: "The Road to Hetauda & Beyond",
      range: "December 6, 2026 – Always",
      intro:
        "Going all the way to Hetauda just to pick you up — and all the days we keep choosing each other since.",
    },
  ],

  // Every milestone in our timeline
  // `featured`: "origin" | "movie" | "hetauda" | "ongoing" | null
  // `icon`: "message" | "movie" | "sparkle" | "coffee" | "moon" | "heart" | "sun" | "leaf" | "road" | "infinity"
  milestones: [
    {
      id: "first-talk",
      chapterId: "beginning",
      date: "2026-06-30",
      displayDate: "June 30, 2026",
      weekday: "Tuesday",
      badge: "The Beginning",
      title: "Our Very First Talk",
      note: "The day our paths crossed — starting with \"What a black pp ??\" and somehow turning into the conversations I looked forward to every morning and night. Forty days of getting to know you before we even met, and I was already falling.",
      handwritten: "\"What a black pp ??\" — where it all started",
      icon: "message",
      featured: "origin",
      photos: [],
    },

    // --- CHAPTER II: AUGUST ---
    {
      id: "meetup-1",
      chapterId: "august",
      date: "2026-08-09",
      displayDate: "August 9, 2026",
      weekday: "Sunday",
      badge: "1st Meetup",
      title: "Our First Movie Date",
      note: "Forty days after our first hello, I finally got to see you in person. Sitting beside you in the theater, the movie was great — but honestly, you were the only story I couldn't stop thinking about.",
      handwritten: "admit two — the best premiere",
      icon: "movie",
      featured: "movie",
      photos: [
        {
          thumb: "photos/thumbs/IMG_20260809_214640.jpg",
          full: "photos/IMG_20260809_214640.jpg",
          time: "9:46 PM",
        },
        {
          thumb: "photos/thumbs/IMG_20260809_214728.jpg",
          full: "photos/IMG_20260809_214728.jpg",
          time: "9:47 PM",
        },
      ],
    },
    {
      id: "meetup-2",
      chapterId: "august",
      date: "2026-08-10",
      displayDate: "August 10, 2026",
      weekday: "Monday",
      badge: "2nd Meetup",
      title: "Couldn't Even Wait a Day",
      note: "Literally the very next evening. One meeting wasn't nearly enough — seeing you again less than 24 hours later proved how magnetic you are.",
      handwritten: "back-to-back day!",
      icon: "sparkle",
      featured: null,
      photos: [
        {
          thumb: "photos/thumbs/IMG_20260810_191441.jpg",
          full: "photos/IMG_20260810_191441.jpg",
          time: "7:14 PM",
        },
        {
          thumb: "photos/thumbs/IMG_20260810_191508.jpg",
          full: "photos/IMG_20260810_191508.jpg",
          time: "7:15 PM",
        },
      ],
    },
    {
      id: "meetup-3",
      chapterId: "august",
      date: "2026-08-14",
      displayDate: "August 14, 2026",
      weekday: "Friday",
      badge: "3rd Meetup",
      title: "Friday Feelings",
      note: "Three meetings in our very first week. Every conversation came easier, every laugh felt warmer, and time started moving way too fast whenever you were around.",
      handwritten: "",
      icon: "coffee",
      featured: null,
      photos: [
        {
          thumb: "photos/thumbs/IMG_20260814_185128.jpg",
          full: "photos/IMG_20260814_185128.jpg",
          time: "6:51 PM",
        },
        {
          thumb: "photos/thumbs/IMG_20260814_191508.jpg",
          full: "photos/IMG_20260814_191508.jpg",
          time: "7:15 PM",
        },
      ],
    },
    {
      id: "meetup-4",
      chapterId: "august",
      date: "2026-08-16",
      displayDate: "August 16, 2026",
      weekday: "Sunday",
      badge: "4th Meetup",
      title: "A Perfect Sunday Together",
      note: "Exactly one week since our movie date, and it already felt like Sundays were invented just so I could spend them with you.",
      handwritten: "",
      icon: "sun",
      featured: null,
      photos: [
        {
          thumb: "photos/thumbs/IMG_20260816_195140.jpg",
          full: "photos/IMG_20260816_195140.jpg",
          time: "7:51 PM",
        },
        {
          thumb: "photos/thumbs/IMG_20260816_195207.jpg",
          full: "photos/IMG_20260816_195207.jpg",
          time: "7:52 PM",
        },
      ],
    },
    {
      id: "meetup-5",
      chapterId: "august",
      date: "2026-08-21",
      displayDate: "August 21, 2026",
      weekday: "Friday",
      badge: "5th Meetup",
      title: "Golden Hour Meeting #5",
      note: "Five dates in less than two weeks. By now, being next to you felt like my favorite place in the entire world.",
      handwritten: "",
      icon: "heart",
      featured: null,
      photos: [
        {
          thumb: "photos/thumbs/IMG_20260821_174842.jpg",
          full: "photos/IMG_20260821_174842.jpg",
          time: "5:48 PM",
        },
        {
          thumb: "photos/thumbs/IMG_20260821_181600.jpg",
          full: "photos/IMG_20260821_181600.jpg",
          time: "6:16 PM",
        },
      ],
    },
    {
      id: "meetup-6",
      chapterId: "august",
      date: "2026-08-22",
      displayDate: "August 22, 2026",
      weekday: "Saturday",
      badge: "6th Meetup",
      title: "Two Days in a Row, Again",
      note: "Another back-to-back day together — a bright Saturday afternoon because saying goodbye on Friday always meant counting down the hours until Saturday.",
      handwritten: "couldn't stay away",
      icon: "sparkle",
      featured: null,
      photos: [
        {
          thumb: "photos/thumbs/IMG_20260822_130417.jpg",
          full: "photos/IMG_20260822_130417.jpg",
          time: "1:04 PM",
        },
        {
          thumb: "photos/thumbs/IMG_20260822_150353.jpg",
          full: "photos/IMG_20260822_150353.jpg",
          time: "3:03 PM",
        },
      ],
    },
    {
      id: "meetup-7",
      chapterId: "august",
      date: "2026-08-25",
      displayDate: "August 25, 2026",
      weekday: "Tuesday",
      badge: "7th Meetup",
      title: "Lucky Number Seven",
      note: "Turning an ordinary Tuesday evening into a memory worth keeping. Even the simplest moments shine when I'm sharing them with you.",
      handwritten: "",
      icon: "coffee",
      featured: null,
      photos: [
        {
          thumb: "photos/thumbs/IMG_20260825_195210.jpg",
          full: "photos/IMG_20260825_195210.jpg",
          time: "7:52 PM",
        },
        {
          thumb: "photos/thumbs/IMG_20260825_195214.jpg",
          full: "photos/IMG_20260825_195214.jpg",
          time: "7:52 PM",
        },
      ],
    },
    {
      id: "meetup-8",
      chapterId: "august",
      date: "2026-08-29",
      displayDate: "August 29, 2026",
      weekday: "Saturday",
      badge: "8th Meetup",
      title: "Late August Magic",
      note: "Our eighth time together — sixty days since we first spoke, and every little detail about you only made me adore you more.",
      handwritten: "",
      icon: "moon",
      featured: null,
      photos: [
        {
          thumb: "photos/thumbs/IMG_20260829_174323.jpg",
          full: "photos/IMG_20260829_174323.jpg",
          time: "5:43 PM",
        },
        {
          thumb: "photos/thumbs/IMG_20260829_192959.jpg",
          full: "photos/IMG_20260829_192959.jpg",
          time: "7:29 PM",
        },
      ],
    },
    {
      id: "meetup-9",
      chapterId: "august",
      date: "2026-08-30",
      displayDate: "August 30, 2026",
      weekday: "Sunday",
      badge: "9th Meetup",
      title: "Crowning Our August",
      note: "Nine dates in twenty-two days, and our third back-to-back pair! August 2026 will forever be the month my heart chose you completely.",
      handwritten: "9 dates in one month",
      icon: "heart",
      featured: null,
      photos: [
        {
          thumb: "photos/thumbs/IMG_20260830_141734.jpg",
          full: "photos/IMG_20260830_141734.jpg",
          time: "2:17 PM",
        },
        {
          thumb: "photos/thumbs/IMG_20260830_165151.jpg",
          full: "photos/IMG_20260830_165151.jpg",
          time: "4:51 PM",
        },
      ],
    },

    // --- CHAPTER III: SEPTEMBER ---
    {
      id: "meetup-10",
      chapterId: "september",
      date: "2026-09-02",
      displayDate: "September 2, 2026",
      weekday: "Wednesday",
      badge: "10th Meetup",
      title: "Double Digits Together",
      note: "Meeting number ten — kicking off September the only right way: right beside you.",
      handwritten: "10th date!",
      icon: "sparkle",
      featured: null,
      photos: [
        {
          thumb: "photos/thumbs/IMG_20260902_190337.jpg",
          full: "photos/IMG_20260902_190337.jpg",
          time: "7:03 PM",
        },
        {
          thumb: "photos/thumbs/IMG_20260902_190533.jpg",
          full: "photos/IMG_20260902_190533.jpg",
          time: "7:05 PM",
        },
      ],
    },
    {
      id: "meetup-11",
      chapterId: "september",
      date: "2026-09-03",
      displayDate: "September 3, 2026",
      weekday: "Thursday",
      badge: "11th Meetup",
      title: "Back Again the Next Day",
      note: "Once more, two days straight. Our favorite habit in the world: never wanting to end the streak.",
      handwritten: "",
      icon: "coffee",
      featured: null,
      photos: [
        {
          thumb: "photos/thumbs/IMG_20260903_170320.jpg",
          full: "photos/IMG_20260903_170320.jpg",
          time: "5:03 PM",
        },
        {
          thumb: "photos/thumbs/IMG_20260903_170453.jpg",
          full: "photos/IMG_20260903_170453.jpg",
          time: "5:04 PM",
        },
      ],
    },
    {
      id: "meetup-12",
      chapterId: "september",
      date: "2026-09-05",
      displayDate: "September 5, 2026",
      weekday: "Saturday",
      badge: "12th Meetup",
      title: "A Dozen Moments",
      note: "Twelve meetings filled with shared smiles, inside jokes, and the quiet comfort of just being ourselves together.",
      handwritten: "",
      icon: "sun",
      featured: null,
      photos: [
        {
          thumb: "photos/thumbs/IMG_20260905_153546.jpg",
          full: "photos/IMG_20260905_153546.jpg",
          time: "3:35 PM",
        },
        {
          thumb: "photos/thumbs/IMG_20260905_180409.jpg",
          full: "photos/IMG_20260905_180409.jpg",
          time: "6:04 PM",
        },
      ],
    },
    {
      id: "meetup-13",
      chapterId: "september",
      date: "2026-09-08",
      displayDate: "September 8, 2026",
      weekday: "Tuesday",
      badge: "13th Meetup",
      title: "Thirteen & Lucky in Love",
      note: "Thirteen dates in a single 31-day stretch. A memory to hold close through the busy weeks ahead.",
      handwritten: "13 dates in 31 days",
      icon: "heart",
      featured: null,
      photos: [
        {
          thumb: "photos/thumbs/IMG_20260908_165008.jpg",
          full: "photos/IMG_20260908_165008.jpg",
          time: "4:50 PM",
        },
        {
          thumb: "photos/thumbs/IMG_20260908_184309.jpg",
          full: "photos/IMG_20260908_184309.jpg",
          time: "6:43 PM",
        },
      ],
    },

    // --- CHAPTER IV: AUTUMN ---
    {
      id: "meetup-14",
      chapterId: "autumn",
      date: "2026-10-17",
      displayDate: "October 17, 2026",
      weekday: "Saturday",
      badge: "14th Meetup",
      title: "The Sweetest Reunion",
      note: "After weeks of missing you, seeing you again on this October Saturday felt like exhaling a breath I'd been holding all month. Worth every single day of the wait.",
      handwritten: "missed you so much",
      icon: "leaf",
      featured: null,
      photos: [
        {
          thumb: "photos/thumbs/IMG_20261017_181153.jpg",
          full: "photos/IMG_20261017_181153.jpg",
          time: "6:11 PM",
        },
        {
          thumb: "photos/thumbs/IMG_20261017_181221.jpg",
          full: "photos/IMG_20261017_181221.jpg",
          time: "6:12 PM",
        },
      ],
    },
    {
      id: "meetup-15",
      chapterId: "autumn",
      date: "2026-10-18",
      displayDate: "October 18, 2026",
      weekday: "Sunday",
      badge: "15th Meetup",
      title: "Making Up for Lost Time",
      note: "Bright and early the very next morning — because one day wasn't enough after missing you, and a full weekend together was just what our hearts needed.",
      handwritten: "reunion weekend",
      icon: "sparkle",
      featured: null,
      photos: [
        {
          thumb: "photos/thumbs/IMG_20261018_090423.jpg",
          full: "photos/IMG_20261018_090423.jpg",
          time: "9:04 AM",
        },
        {
          thumb: "photos/thumbs/IMG_20261018_090514.jpg",
          full: "photos/IMG_20261018_090514.jpg",
          time: "9:05 AM",
        },
      ],
    },
    {
      id: "meetup-16",
      chapterId: "autumn",
      date: "2026-10-22",
      displayDate: "October 22, 2026",
      weekday: "Thursday",
      badge: "16th Meetup",
      title: "October Warmth",
      note: "Sixteen meetings in — crisp autumn air, warm company, and the effortless happiness you bring into every room.",
      handwritten: "",
      icon: "leaf",
      featured: null,
      photos: [
        {
          thumb: "photos/thumbs/IMG_20261022_175552.jpg",
          full: "photos/IMG_20261022_175552.jpg",
          time: "5:55 PM",
        },
        {
          thumb: "photos/thumbs/IMG_20261022_175728.jpg",
          full: "photos/IMG_20261022_175728.jpg",
          time: "5:57 PM",
        },
      ],
    },
    {
      id: "meetup-17",
      chapterId: "autumn",
      date: "2026-11-18",
      displayDate: "November 18, 2026",
      weekday: "Wednesday",
      badge: "17th Meetup",
      title: "November Morning Skies",
      note: "Seventeen unforgettable meetups. Even as the weather grew cooler, every moment with you stayed endlessly warm.",
      handwritten: "",
      icon: "moon",
      featured: null,
      photos: [
        {
          thumb: "photos/thumbs/IMG_20261118_104522.jpg",
          full: "photos/IMG_20261118_104522.jpg",
          time: "10:45 AM",
        },
        {
          thumb: "photos/thumbs/IMG_20261118_110236.jpg",
          full: "photos/IMG_20261118_110236.jpg",
          time: "11:02 AM",
        },
      ],
    },

    // --- CHAPTER V: HETAUDA & BEYOND ---
    {
      id: "hetauda-pickup",
      chapterId: "hetauda",
      date: "2026-12-06",
      displayDate: "December 6, 2026",
      weekday: "Sunday",
      badge: "Special Journey",
      title: "Going to Hetauda to Pick You Up",
      note: "No distance is ever too far when you're at the other end of the road. Traveling all the way to Hetauda just to pick you up and bring you along with me — one of my proudest, happiest days.",
      handwritten: "every kilometer for you → Hetauda",
      icon: "road",
      featured: "hetauda",
      photos: [
        {
          thumb: "photos/thumbs/IMG_20261206_162955.jpg",
          full: "photos/IMG_20261206_162955.jpg",
          time: "4:29 PM",
        },
        {
          thumb: "photos/thumbs/IMG_20261206_163108.jpg",
          full: "photos/IMG_20261206_163108.jpg",
          time: "4:31 PM",
        },
      ],
    },
    {
      id: "and-so-on",
      chapterId: "hetauda",
      date: "2026-12-15",
      displayDate: "December 2026 & Beyond",
      weekday: "Every Day Forward",
      badge: "And So On...",
      title: "Still Meeting, Still Falling",
      note: "From Hetauda onward, our story doesn't slow down — every new coffee, every spontaneous plan, every quiet walk adds another page I never want to end.",
      handwritten: "to be continued forever",
      icon: "infinity",
      featured: "ongoing",
      photos: [],
    },
  ],

  // Birthday Love Letter (revealed when she breaks the wax seal)
  letter: {
    dateLine: "December 25, 2026",
    salutation: "My Dearest,",
    paragraphs: [
      "Happy Birthday! As I look back at every date and photo on this page — from our very first talk on June 30, to that Sunday movie date on August 9, to the nine magical days we shared in August alone, all the way to going to Hetauda just to pick you up — I still can't believe how lucky I am that our paths crossed.",
      "You have turned ordinary weekdays into my favorite memories, made every wait worth it, and brought more warmth, laughter, and light into my life than I ever knew how to ask for.",
      "Today is all about celebrating you — your kindness, your smile, your strength, and every little thing that makes you so wonderfully you. May this new year of your life bring you endless joy, peace, and every dream your heart holds.",
      "Thank you for every single meetup, every conversation, and every moment we've shared so far. We're only on Chapter One — and I can't wait to write all the rest with you.",
    ],
    closing: "Happy Birthday, once again. Always yours,",
    wishResponse:
      "Your wish is locked in the stars. May every dream you hold come true this year — and may I always be right beside you to cheer you on.",
  },
};
