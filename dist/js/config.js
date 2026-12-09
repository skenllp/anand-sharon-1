/* ==========================================================================
   ANAND & SHARON — CENTRAL WEDDING CONFIGURATION
   --------------------------------------------------------------------------
   All editable wedding details, media paths, maps, music and RSVP settings
   live in this single file.

   Future updates:
     1. Edit any value below.
     2. Add new files under /images, /videos or /audio if needed.
     3. Run `npm run build` (or redeploy on Vercel).

   Fields set to `null` are handled gracefully:
     - Missing event dates/times/venues show "Details to be announced" or
       "Time to be announced."
     - Missing Google Maps URLs hide directions buttons and map embeds.
     - Missing celebration videos display static images with no play UI.
     - `music: null` hides the music player button.
     - `rsvpEndpoint: null` disables RSVP submission instead of faking success.
   ========================================================================== */

const SITE_CONFIG = {
  /* ---- Site & SEO ------------------------------------------------------- */
  // Set your final domain without a trailing slash, e.g. 'https://anandandsharon.com'.
  // When empty, `npm run build` uses VERCEL_PROJECT_PRODUCTION_URL if available.
  siteUrl: '',
  title: 'Anand & Sharon | Wedding Invitation',
  description:
    'Join Anand and Sharon as they celebrate their love and the beginning of forever.',
  themeColor: '#FAF7EF',
  ogImage: 'images/seo/og-image.jpg', // Temporary 1200 x 630 couple thumbnail
  favicon: 'images/seo/favicon-32.png',
  appleTouchIcon: 'images/seo/apple-touch-icon.png',

  /* ---- Couple & Identity ------------------------------------------------ */
  couple: {
    theme: 'Forever, Our Way.',
    tagline: 'Two hearts. One forever.',
    dateRange: '10 January 2027',
    dateDisplayHero: '10 JANUARY 2027',
    eyebrowGate: 'Together With Their Families',
    eyebrowHero: 'The Wedding Celebration Of',
    groom: {
      role: 'The Groom',
      name: 'Anand',
      relation: 'Son of',
      parents: ['Anilkumar KK', 'Liji Vijayan'],
      photo: 'images/couple/anand-700.webp',
      photoAlt: 'Portrait of Anand smiling in golden-hour sunlight',
    },
    bride: {
      role: 'The Bride',
      name: 'Sharon',
      relation: 'Daughter of',
      parents: ['Samuel PA', 'Gigi Samuel'],
      photo: 'images/couple/sharon-portrait-700.webp',
      photoAlt: 'Portrait of Sharon in a yellow dress by the ocean',
    },
    designerCredit: 'Created by Sahil',
  },

  /* ---- Invitation Message ----------------------------------------------- */
  invitation: {
    eyebrow: 'With Love & Blessings',
    heading: 'Two Hearts, One Forever',
    paragraphs: [
      'Together with our beloved families, we invite you to celebrate our love as we begin a beautiful journey together, embracing one forever.',
      'Your presence and blessings will make our celebration even more special.',
    ],
    photo: 'images/couple/hands-800.webp',
    photoLarge: 'images/couple/hands-1400.webp',
    photoAlt: 'Anand and Sharon holding hands at sunset',
  },

  /* ---- Hero Media ------------------------------------------------------- */
  hero: {
    video: {
      desktop: 'videos/hero-1080.mp4',
      mobile: 'videos/hero-720.mp4',
    },
    poster: 'images/events/hero-poster.webp',
    fallbackPhoto: 'images/couple/ocean-1400.webp',
  },

  /* ---- Countdown (IST) -------------------------------------------------- */
  countdown: {
    target: '2027-01-10T15:30:00+05:30', // Sunday, 10 January 2027, 3:30 PM IST
    eyebrow: '10 January 2027 · 3:30 PM IST',
    heading: 'Until Our Forever Begins',
    endedText: 'Our forever begins today.',
  },

  /* ---- Celebration Chapters ---------------------------------------------
     To enable or update a celebration video later:
       1. Place the MP4 file at `futureVideoPath` (e.g. 'videos/christian-wedding.mp4').
       2. Set `video` to that path below.
     ---------------------------------------------------------------------- */
  events: [
    {
      id: 'christian',
      theme: 'christian',
      chapterLabel: 'Chapter 01',
      title: 'Sacred Vows',
      ceremonyName: 'Christian Wedding Ceremony',
      date: {
        iso: '2027-01-10',
        label: 'Sunday, 10 January 2027',
      },
      time: {
        label: 'Ceremony',
        range: '3:30 PM',
        display: '3:30 PM',
        start: '15:30',
        end: '17:00',
      },
      venue: {
        name: "St. Teresa's Monastery Roman Catholic Church",
        area: '',
        full: "St. Teresa's Monastery Roman Catholic Church",
      },
      venueImage: 'images/events/christian-church.webp',
      venueImageAlt: "St. Teresa's Monastery Roman Catholic Church",
      mapUrl: 'https://share.google/PBHYbjsV910EuMS0o',
      directionsUrl: 'https://share.google/PBHYbjsV910EuMS0o',
      embedMapUrl: null,
      image: 'images/events/christian-poster.webp',
      imageAlt: 'Christian Wedding Ceremony invitation video preview',
      poster: 'images/events/christian-poster.webp',
      video: 'videos/christian-wedding.mp4',
      futureVideoPath: 'videos/christian-wedding.mp4',
    },
    {
      id: 'reception',
      theme: 'reception',
      chapterLabel: 'Chapter 02',
      title: 'A Celebration of Love',
      ceremonyName: 'Wedding Reception',
      date: {
        iso: '2027-01-10',
        label: 'Sunday, 10 January 2027',
      },
      time: null,
      timePendingText: 'Time to be announced.',
      venue: {
        name: 'The Podium, Alfa Horizon',
        area: 'Vallarpadam, Kochi',
        full: 'The Podium, Alfa Horizon, Vallarpadam, Kochi',
      },
      venueImage: 'images/events/alfa-horizon.png',
      venueImageAlt: 'The Podium at Alfa Horizon, Vallarpadam, Kochi',
      mapUrl: 'https://share.google/Mia7HcskvUiVVQFc4',
      directionsUrl: 'https://share.google/Mia7HcskvUiVVQFc4',
      embedMapUrl: 'https://www.google.com/maps?q=Alfa+Horizon+Business+Centre+Vallarpadam+Kochi&z=15&output=embed',
      image: 'images/events/reception-poster.webp',
      imageAlt: 'Wedding Reception invitation video preview',
      poster: 'images/events/reception-poster.webp',
      video: 'videos/reception.mp4',
      futureVideoPath: 'videos/reception.mp4',
    },
  ],

  /* ---- Animated Photo Wall (all 9 original photographs) ----------------- */
  gallery: [
    {
      src: 'images/couple/sharon-800.webp',
      large: 'images/couple/sharon-1400.webp',
      alt: 'Sharon walking barefoot along the shoreline in a yellow dress at golden hour',
      size: 'sm',
      enter: 'up',
      speed: '0.04',
      rot: '-1.8deg',
      nudgeY: '10px',
      delay: '0.2s',
    },
    {
      src: 'images/couple/collage-forever-800.webp',
      large: 'images/couple/collage-forever-1400.webp',
      alt: 'Collage of Anand and Sharon walking, embracing and dancing on the beach',
      size: 'lg',
      enter: 'right',
      speed: '-0.05',
      rot: '3.0deg',
      nudgeY: '-10px',
      delay: '0.7s',
    },
    {
      src: 'images/couple/ring-800.webp',
      large: 'images/couple/ring-1400.webp',
      alt: 'Sharon’s hand with her engagement ring resting on Anand’s shoulder',
      size: 'md',
      enter: 'left',
      speed: '0.06',
      rot: '-2.5deg',
      nudgeY: '8px',
      delay: '1.1s',
    },
    {
      src: 'images/couple/hands-800.webp',
      large: 'images/couple/hands-1400.webp',
      alt: 'Anand and Sharon holding hands at sunset',
      size: 'sm',
      enter: 'up',
      speed: '-0.04',
      rot: '2.2deg',
      nudgeY: '-6px',
      delay: '0.4s',
    },
    {
      src: 'images/couple/collage-details-800.webp',
      large: 'images/couple/collage-details-1400.webp',
      alt: 'Collage of close moments: linen sleeve, laughing embrace and golden heels',
      size: 'lg',
      enter: 'left',
      speed: '0.05',
      rot: '-3.2deg',
      nudgeY: '12px',
      delay: '0.9s',
    },
    {
      src: 'images/couple/portrait-800.webp',
      large: 'images/couple/portrait-1400.webp',
      alt: 'Sharon looking over Anand’s shoulder against a coastal blue sky',
      size: 'md',
      enter: 'right',
      speed: '-0.05',
      rot: '1.9deg',
      nudgeY: '-10px',
      delay: '1.4s',
    },
    {
      src: 'images/couple/collage-beach-800.webp',
      large: 'images/couple/collage-beach-1400.webp',
      alt: 'Collage of Anand and Sharon face to face and walking barefoot on the sand',
      size: 'sm',
      enter: 'up',
      speed: '0.04',
      rot: '-2.4deg',
      nudgeY: '8px',
      delay: '1.0s',
    },
    {
      src: 'images/couple/ocean-800.webp',
      large: 'images/couple/ocean-1400.webp',
      alt: 'Anand and Sharon standing together facing the ocean waves',
      size: 'lg',
      enter: 'left',
      speed: '-0.05',
      rot: '2.8deg',
      nudgeY: '-12px',
      delay: '1.7s',
    },
    {
      src: 'images/couple/dance-800.webp',
      large: 'images/couple/dance-1400.webp',
      alt: 'Anand dipping Sharon in a romantic dance pose under the evening sky',
      size: 'md',
      enter: 'right',
      speed: '0.05',
      rot: '-2.1deg',
      nudgeY: '10px',
      delay: '0.6s',
    },
  ],

  /* ---- Footer ----------------------------------------------------------- */
  footer: {
    background: 'images/couple/ocean-1400.webp',
    thankYou: 'Thank You',
    heading: 'For Being Part of Our Story',
    names: 'Anand & Sharon',
    tagline: 'Forever, Our Way.',
    creditLabel: 'Created by Sahil',
    creditUrl: 'https://sahilmuhd.com/',
  },

  /* ---- Background Music ------------------------------------------------- */
  music: {
    src: 'audio/dandelions.mp4',
    volume: 0.45,
  },

  /* ---- RSVP Endpoint ----------------------------------------------------
     Paste your new Google Apps Script Web App URL (see google-apps-script/Code.gs).
     ---------------------------------------------------------------------- */
  rsvpEndpoint: 'https://script.google.com/macros/s/AKfycbza_f1eWGWbQIHK2QNLERmmSjiKDs8fdtYqHDiCEUVqd-fsqcGV1zMPqYm-KwfyTloDAQ/exec',

  /* ---- Wishes & Blessings Guestbook (Cloud Firestore) -------------------
     Uses the same Firebase project and wishes collection as the main edition.
     ---------------------------------------------------------------------- */
  guestbook: {
    firestoreProjectId: 'anand-sharon',
    firestoreCollection: 'wishes',
    background: 'images/couple/portrait-1400.webp',
    eyebrow: 'GUEST BOOK',
    subtitle: 'Anonymous notes from the people who love us, gathered with gratitude.',
    initialCount: 6,
    maxChars: 500,
  },
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SITE_CONFIG;
}
