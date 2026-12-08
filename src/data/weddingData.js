/**
 * ====================================================================
 * WEDDING INVITATION CONFIGURATION & CONTENT
 * ====================================================================
 * You can edit any text, dates, venues, dress codes, or image paths below.
 * All changes will automatically reflect across the entire application.
 */

const base = import.meta.env.BASE_URL || '/';
export const asset = (path) => {
  if (!path || path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  return `${base}${path.replace(/^\//, '')}`;
};

export const initialWeddingData = {
  // Theme & Colors
  theme: {
    primaryBg: '#F0F4F8',
    cardBg: '#FFFFFF',
    textDark: '#202D3C',
    textMuted: '#6D829B',
    accentGold: '#B08968',
    accentLight: '#E5EFF8',
    borderSoft: '#D2E0EE',
  },

  // Header & Sacred Invocation
  header: {
    symbolIcon: asset('/images/ganesha.svg'),
    invocationText: '|| Shree Ganeshaya Namah ||',
    familiesText: 'Together With Their Families',
    invitationNote: 'Request the honour of your presence',
  },

  // Couple Information
  couple: {
     bride: {
      name: 'Janvi Rohit',
      role: 'The Bride',
      parentage: 'D/o Mr. Mahesh & Mrs. Aruna Rohit',
      image: asset('/images/bride.JPG'),
      alt: 'Janvi Rohit',
    },
    groom: {
      name: 'Jay Surve',
      role: 'The Groom',
      parentage: 'S/o Late Mr. Dinesh & Mrs. Varsha Surve',
      image: asset('/images/groom.JPG'),
      alt: 'Jay Surve',
    }
  },

  // Save the Date & Countdown Target (ISO Format)
  saveTheDate: {
    title: 'Save The Date',
    displayDate: 'January 26, 2027',
    targetDateTime: '2027-01-26T20:00:00+05:30', // Used for live countdown calculation
    calendarEvent: {
      title: 'Jay & Janvi Wedding Celebration',
      description: 'Join us to celebrate the wedding of Jay Surve & Janvi Rohit!',
      location: 'Rohitvas, Near Dabhel check post, Chala, Vapi',
      startDate: '20270126T170000',
      endDate: '20270126T230000',
    }
  },

  // Our Love Story
  story: {
    eyebrow: 'Our Story',
    quote: '“What began with a simple connection turned into a beautiful journey of love. With every conversation, our hearts grew closer, and we found in each other a forever worth celebrating.”',
    tagline: '— A celebration of love, culture, and the beginning of forever.',
  },

  // Celebrations & Events Timeline
  events: [
     {
      id: 'evt-mehendi',
      eventNumber: 'Event 1',
      name: 'Mehendi Ceremony',
      date: 'January 23, 2027',
      time: '10:00 AM',
      timingsDisplay: '10:00 AM onwards',
      dressCode: 'Shades of Green & Floral Ethnic Attire',
      venue: 'Chala Rohit street, vapi 396191',
      description: 'A joyful celebration filled with music, laughter, colourful traditions, and beautiful mehendi designs, creating memories to cherish forever.',
      mapUrl: 'https://maps.app.goo.gl/awuXSbDxqhnWdsTq7',
    },
    {
      id: 'evt-ganesh-pooja',
      eventNumber: 'Event 1',
      name: 'Ganesh Pooja',
      date: 'January 24, 2027',
      time: '08:45 AM',
      timingsDisplay: '08:45 AM onwards',
      dressCode: 'Festive Yellow & Mustard Attire',
      venue: 'Chala Rohit street, vapi 396191',
      description: 'Inviting our beloved Bappa to grace the occasion and bless us with happiness, prosperity, and togetherness.',
      mapUrl: 'https://maps.app.goo.gl/awuXSbDxqhnWdsTq7',
    },
    {
      id: 'evt-haldi',
      eventNumber: 'Event 2',
      name: 'Haldi Ceremony',
      date: 'January 24, 2027',
      time: '10:30 AM',
      timingsDisplay: '10:30 AM onwards',
      dressCode: 'Festive Yellow & Mustard Attire',
      venue: 'Chala Rohit street, vapi 396191',
      description: 'An auspicious morning filled with joy, turmeric blessings, traditional music, and colorful celebrations.',
      mapUrl: 'https://maps.app.goo.gl/awuXSbDxqhnWdsTq7',
    },
    {
      id: 'evt-mandap',
      eventNumber: 'Event 3',
      name: 'Mandap Muhrat Ceremony',
      date: 'January 25, 2027',
      time: '10:15 AM',
      timingsDisplay: '10:15 AM onwards',
      dressCode: 'Traditional Ethnic Attire',
      venue: 'Chala Rohit street, vapi 396191',
      description: 'A beautiful celebration of age-old traditions, as we prepare our mandap with prayers, love, and blessings for a lifetime of togetherness.',
      mapUrl: 'https://maps.app.goo.gl/awuXSbDxqhnWdsTq7',
    },
    {
      id: 'evt-dinner',
      eventNumber: 'Event 4',
      name: 'Wedding Dinner',
      date: 'January 25, 2027',
      time: '08:00 PM',
      timingsDisplay: '08:00 PM onwards',
      venue: 'Chala Rohit street, vapi 396191',
      description: 'An evening of delicious food, joyful moments, and beautiful memories as we celebrate love and togetherness with our loved ones.',
      mapUrl: 'https://maps.app.goo.gl/awuXSbDxqhnWdsTq7',
    },
    {
      id: 'evt-sangeet',
      eventNumber: 'Event 5',
      name: 'Sangeet Night',
      date: 'January 25, 2027',
      time: '09:00 PM',
      timingsDisplay: '09:00 PM onwards',
      dressCode: 'Indo-Western Glitz & Glamour',
      venue: 'Chala Rohit street, vapi 396191',
      description: 'An evening filled with stellar dance performances, delicious cocktail toasts, and live musical rhythms that last until midnight.',
      mapUrl: 'https://maps.app.goo.gl/awuXSbDxqhnWdsTq7',
    },
    { 
      id: 'evt-grahsantak', 
      eventNumber: 'Event 3', 
      name: 'Grahsantak Pooja', 
      date: 'January 26, 2027', 
      time: '10:00 AM', 
      timingsDisplay: '10:00 AM onwards', 
      dressCode: 'Traditional Royal Indian Wear', 
      venue: 'Chala Rohit street, vapi 396191', 
      description: 'A sacred ceremony filled with traditional rituals and divine blessings, marking the beginning of a beautiful new chapter.', 
      mapUrl: 'https://maps.app.goo.gl/awuXSbDxqhnWdsTq7'
    },
    {
      id: 'evt-pheras',
      eventNumber: 'Event 3',
      name: 'Main Pheras (The Wedding)',
      date: 'January 26, 2027',
      time: '08:05 PM',
      timingsDisplay: '08:05 PM onwards',
      dressCode: 'Traditional Royal Indian Wear',
      venue: 'Chala Rohit street, vapi 396191',
      description: 'Join us under the stars as Jay and Janvi take their seven sacred vows around the holy fire to unite as one.',
      mapUrl: 'https://maps.app.goo.gl/awuXSbDxqhnWdsTq7',
    },
  ],

  // Photo Memories Gallery
  gallery: [
    { id: 1, src: asset('/images/gallery-1.jpeg'), caption: 'Sweet Memories' },
    { id: 2, src: asset('/images/gallery-2.jpg'), caption: 'Cherished Moments' },
    { id: 3, src: asset('/images/gallery-3.jpg'), caption: 'Together Forever' },
    { id: 4, src: asset('/images/gallery-4.jpeg'), caption: 'Laughter & Love' },
    { id: 5, src: asset('/images/gallery-5.JPG'), caption: 'Joyful Times' },
    { id: 6, src: asset('/images/gallery-6.jpg'), caption: 'Unforgettable Days' },
    { id: 7, src: asset('/images/gallery-7.jpeg'), caption: 'Two Hearts As One' },
    { id: 8, src: asset('/images/gallery-8.JPG'), caption: 'Beginning of Forever' },
  ],

  // Main Venue Details
  venue: {
    title: 'Venue',
      venue: 'Chala Rohit street, vapi 396191',
      mapUrl: 'https://maps.app.goo.gl/awuXSbDxqhnWdsTq7',
  },

  // Stay & Travel Logistics
  // travel: {
  //   eyebrow: 'Guest Information',
  //   title: 'Stay & Travel',
  //   cardTitle: 'Getting There',
  //   details: 'Bus will depart from Umbergaon at 03:00 PM',
  // },

  // Background Music
  music: {
    enabled: true,
    audioUrl: asset('/audio/wedding-music.mp3'),
    fallbackAudioUrl: 'https://actions.google.com/sounds/v1/water/rain_heavy.ogg', // or royal chime
    title: 'Royal Indian Sitar & Shehnai',
  },

  // Footer Blessing
  footer: {
    heading: "We can't wait to celebrate with you",
    subtext: 'Made with love for Jay Surve & Janvi Rohit',
  }
};
