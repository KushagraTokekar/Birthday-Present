/**
 * Birthday Website Configuration & Content
 * 
 * Instructions for editing:
 * You can replace any of the text, photos, inside jokes, and messages below!
 * Placeholders are marked with [HER NAME], [OUR PHOTO], [MEMORY 1], etc.
 */

export const birthdayData = {
  // 1. HER DETAILS
  herName: "Leera Gargav",
  birthdayTitle: "Happy Birthday, Friend! ✨",
  subtitle: "A digital memory book created just for you.",
  birthdayDate: "August 25", // Change to her birthday date e.g. "October 14"

  // 2. BACKGROUND MUSIC SETTINGS
  // You can put a path to an MP3 file (e.g., "/music/romantic-bgm.mp3" inside the public folder)
  // If left empty or file fails to load, the site has a built-in soothing Web Audio piano synth!
  musicTrack: "", 

  // 3. SECTION 1: BIRTHDAY GREETING
  greeting: {
    badge: "To the girl who makes me laugh 💖",
    title: "Wishing You The Happiest Birthday!",
    message: "Today is all about celebrating YOU — your beautiful smile, your kind heart, and the magic you bring into my life every single day.",
    quote: "“In all the world, there is no friend for me like yours. In all the world, I wish to be the kind of Friend you can't find.”",
    highlightPills: ["Sunshine ☀️", "Partner in Crime 🤫", "Cutest Laugh 😊", "Always Special ✨"]
  },


  // 5. SECTION 3: FUNNY MOMENTS & INSIDE JOKES
  // Clickable mystery cards that reveal funny moments!
  insideJokes: [
    {
      id: 1,
      teaser: "That one thing you always say when I ask ki apan kahi bahar chalte he na",
      reveal: "Mai Kahi nahi jati 😂",
      emoji: "🍕",
      category: "Regular Thing"
    },
    {
      id: 2,
      teaser: "Khane me kya passand he poocho to...",
      reveal: "Bolti he ki me to sab kha leti hu 😋",
      emoji: "🍟",
      category: "Food Wars"
    },
    {
      id: 3,
      teaser: "The moment you thought you were completely right...",
      reveal: "Jab ye Airhostess wali job join kar thi.. Damn good one😜",
      emoji: "👑",
      category: "The Queen"
    },
    {
      id: 4,
      teaser: "How do I remember your face (Kyu ki personally to ek hi bar mile he)",
      reveal: "Holi ke rango se puta hua chahera hi yaad aata he mujhe to✨",
      emoji: "💄",
      category: "Fashionably Late"
    }
  ],

  // 6. SECTION 4: HEARTFELT PERSONAL MESSAGE
  // This will be presented inside a beautifully animated 3D Love Letter Envelope!
  personalLetter: {
    salutation: "Dearest Leera,",
    paragraphs: [
      "Words will never be enough to express how truly grateful I am to have you in my life. You bring so much light, warmth, and genuine happiness into my days.",
      "Thank you for being my friend, my supporter, and my favorite person to share tea with. Knowing you makes the world feel sweeter.",
      "On your special day, my wish for you is boundless joy, laughter that makes your stomach hurt, and all the success and love your beautiful heart can hold."
    ],
    closing: "With all my respect,",
    signature: "Kushagra"
  },

  // 7. SECTION 5: FINAL SURPRISE & REVEAL
  // Triggered when blowing candles / tapping the birthday cake & gift box!
  finalSurprise: {
    giftBadge: "Click the Gift to Open Your Surprise 🎁",
    cakeTitle: "Make a Wish & Tap to Blow the Candles! 🎂",
    finalMessage: "[FINAL MESSAGE] - May this year bring you all the love, happiness, and magical moments you so deeply deserve! You deserve the world and more. Happy Birthday! 🎉💖",
    wishes: [
      "✨ May all your secret dreams come true",
      "🌸 May your smile never fade",
      "🥂 Here's to endless happiness & new adventures together"
    ]
  }
};
