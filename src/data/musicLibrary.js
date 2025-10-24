// Music library organized by emotion with latest popular songs
// Note: These are song suggestions. Users need to upload their own audio files.
export const musicLibrary = {
  happy: [
    { 
      name: 'Tauba Tauba - Karan Aujla', 
      artist: 'Karan Aujla',
      url: null, 
      genre: 'Punjabi Pop',
      youtube: 'https://www.youtube.com/watch?v=example',
      description: 'Upbeat Punjabi track perfect for happy vibes'
    },
    { 
      name: 'Shake It Off - Taylor Swift', 
      artist: 'Taylor Swift',
      url: null, 
      genre: 'Pop',
      youtube: 'https://www.youtube.com/watch?v=example',
      description: 'Energetic pop anthem'
    },
    { 
      name: 'Softly - Karan Aujla', 
      artist: 'Karan Aujla',
      url: null, 
      genre: 'Punjabi',
      youtube: 'https://www.youtube.com/watch?v=example',
      description: 'Feel-good Punjabi vibes'
    },
  ],
  sad: [
    { 
      name: 'Champagne Problems - Taylor Swift', 
      artist: 'Taylor Swift',
      url: null, 
      genre: 'Indie Pop',
      youtube: 'https://www.youtube.com/watch?v=example',
      description: 'Emotional ballad'
    },
    { 
      name: 'White Brown Black - Karan Aujla', 
      artist: 'Karan Aujla',
      url: null, 
      genre: 'Punjabi Sad',
      youtube: 'https://www.youtube.com/watch?v=example',
      description: 'Melancholic Punjabi track'
    },
    { 
      name: 'All Too Well - Taylor Swift', 
      artist: 'Taylor Swift',
      url: null, 
      genre: 'Pop Ballad',
      youtube: 'https://www.youtube.com/watch?v=example',
      description: 'Heartbreak anthem'
    },
  ],
  angry: [
    { 
      name: 'Don\'t Worry - Karan Aujla', 
      artist: 'Karan Aujla',
      url: null, 
      genre: 'Punjabi Rap',
      youtube: 'https://www.youtube.com/watch?v=example',
      description: 'Aggressive Punjabi rap'
    },
    { 
      name: 'Look What You Made Me Do - Taylor Swift', 
      artist: 'Taylor Swift',
      url: null, 
      genre: 'Pop',
      youtube: 'https://www.youtube.com/watch?v=example',
      description: 'Fierce revenge anthem'
    },
    { 
      name: 'Chitta Kurta - Karan Aujla', 
      artist: 'Karan Aujla',
      url: null, 
      genre: 'Punjabi',
      youtube: 'https://www.youtube.com/watch?v=example',
      description: 'Hard-hitting Punjabi track'
    },
  ],
  calm: [
    { 
      name: 'Cardigan - Taylor Swift', 
      artist: 'Taylor Swift',
      url: null, 
      genre: 'Indie Folk',
      youtube: 'https://www.youtube.com/watch?v=example',
      description: 'Peaceful and soothing'
    },
    { 
      name: 'Admirin\' You - Karan Aujla', 
      artist: 'Karan Aujla',
      url: null, 
      genre: 'Punjabi Romantic',
      youtube: 'https://www.youtube.com/watch?v=example',
      description: 'Calm romantic vibes'
    },
    { 
      name: 'Exile - Taylor Swift', 
      artist: 'Taylor Swift',
      url: null, 
      genre: 'Alternative',
      youtube: 'https://www.youtube.com/watch?v=example',
      description: 'Gentle and reflective'
    },
  ],
  excited: [
    { 
      name: 'Antidote - Taylor Swift', 
      artist: 'Taylor Swift',
      url: null, 
      genre: 'Pop',
      youtube: 'https://www.youtube.com/watch?v=example',
      description: 'High-energy pop'
    },
    { 
      name: 'Winning Speech - Karan Aujla', 
      artist: 'Karan Aujla',
      url: null, 
      genre: 'Punjabi',
      youtube: 'https://www.youtube.com/watch?v=example',
      description: 'Energetic celebration track'
    },
    { 
      name: '52 Bars - Karan Aujla', 
      artist: 'Karan Aujla',
      url: null, 
      genre: 'Punjabi Rap',
      youtube: 'https://www.youtube.com/watch?v=example',
      description: 'Fast-paced rap'
    },
  ],
  surprised: [
    { 
      name: 'Anti-Hero - Taylor Swift', 
      artist: 'Taylor Swift',
      url: null, 
      genre: 'Pop',
      youtube: 'https://www.youtube.com/watch?v=example',
      description: 'Unexpected twists'
    },
    { 
      name: 'Bachke Bachke - Karan Aujla', 
      artist: 'Karan Aujla',
      url: null, 
      genre: 'Punjabi',
      youtube: 'https://www.youtube.com/watch?v=example',
      description: 'Surprising beats'
    },
    { 
      name: 'Blank Space - Taylor Swift', 
      artist: 'Taylor Swift',
      url: null, 
      genre: 'Pop',
      youtube: 'https://www.youtube.com/watch?v=example',
      description: 'Dramatic and surprising'
    },
  ],
  neutral: [
    { 
      name: 'Lavender Haze - Taylor Swift', 
      artist: 'Taylor Swift',
      url: null, 
      genre: 'Pop',
      youtube: 'https://www.youtube.com/watch?v=example',
      description: 'Chill pop vibes'
    },
    { 
      name: 'Mexico - Karan Aujla', 
      artist: 'Karan Aujla',
      url: null, 
      genre: 'Punjabi',
      youtube: 'https://www.youtube.com/watch?v=example',
      description: 'Smooth Punjabi track'
    },
    { 
      name: 'Karma - Taylor Swift', 
      artist: 'Taylor Swift',
      url: null, 
      genre: 'Pop',
      youtube: 'https://www.youtube.com/watch?v=example',
      description: 'Balanced and groovy'
    },
  ],
};

// Get recommended song based on emotion
export const getSongForEmotion = (emotion, uploadedSongs = []) => {
  // If user has uploaded songs, use those
  if (uploadedSongs.length > 0) {
    return uploadedSongs[Math.floor(Math.random() * uploadedSongs.length)];
  }
  
  // Otherwise use library (placeholder)
  const songs = musicLibrary[emotion] || musicLibrary.neutral;
  return songs[Math.floor(Math.random() * songs.length)];
};
