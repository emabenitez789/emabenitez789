// Mock data for Spotify clone
export const mockPlaylists = [
  {
    id: '1',
    name: 'Daily Mix 1',
    description: 'Ed Sheeran, Taylor Swift, Adele and more',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    tracks: 50,
    isOwn: false
  },
  {
    id: '2',
    name: 'Discover Weekly',
    description: 'Your weekly mixtape of fresh music',
    image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&h=300&fit=crop',
    tracks: 30,
    isOwn: false
  },
  {
    id: '3',
    name: 'My Playlist #1',
    description: 'Created by you • 25 songs',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop',
    tracks: 25,
    isOwn: true
  },
  {
    id: '4',
    name: 'Chill Hits',
    description: 'Kick back to the best new and recent chill hits',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop',
    tracks: 75,
    isOwn: false
  },
  {
    id: '5',
    name: 'Today\'s Top Hits',
    description: 'Jung Kook is on top of the Hottest 50!',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop',
    tracks: 50,
    isOwn: false
  },
  {
    id: '6',
    name: 'RapCaviar',
    description: 'New music from Drake, Travis Scott and more',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop',
    tracks: 65,
    isOwn: false
  }
];

export const mockSongs = [
  {
    id: '1',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    duration: '3:20',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=64&h=64&fit=crop',
    youtubeId: 'fHI8X4OXluQ',
    playlistId: '1'
  },
  {
    id: '2',
    title: 'Watermelon Sugar',
    artist: 'Harry Styles',
    album: 'Fine Line',
    duration: '2:54',
    image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=64&h=64&fit=crop',
    youtubeId: 'E07s5ZYygMg',
    playlistId: '1'
  },
  {
    id: '3',
    title: 'Levitating',
    artist: 'Dua Lipa',
    album: 'Future Nostalgia',
    duration: '3:23',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=64&h=64&fit=crop',
    youtubeId: 'TUVcZfQe-Kw',
    playlistId: '2'
  },
  {
    id: '4',
    title: 'Good 4 U',
    artist: 'Olivia Rodrigo',
    album: 'SOUR',
    duration: '2:58',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=64&h=64&fit=crop',
    youtubeId: 'gNi_6U5Pm_o',
    playlistId: '2'
  },
  {
    id: '5',
    title: 'Stay',
    artist: 'The Kid LAROI & Justin Bieber',
    album: 'F*CK LOVE 3: OVER YOU',
    duration: '2:21',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=64&h=64&fit=crop',
    youtubeId: 'kTJczUoc26U',
    playlistId: '3'
  }
];

export const mockArtists = [
  {
    id: '1',
    name: 'The Weeknd',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop',
    followers: '85,123,456'
  },
  {
    id: '2',
    name: 'Taylor Swift',
    image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=200&h=200&fit=crop',
    followers: '78,934,567'
  },
  {
    id: '3',
    name: 'Drake',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop',
    followers: '67,845,123'
  },
  {
    id: '4',
    name: 'Ariana Grande',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200&h=200&fit=crop',
    followers: '56,789,012'
  }
];

export const mockRecentlyPlayed = [
  {
    id: '1',
    name: 'Today\'s Top Hits',
    type: 'playlist',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=64&h=64&fit=crop'
  },
  {
    id: '2',
    name: 'The Weeknd',
    type: 'artist',
    image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=64&h=64&fit=crop'
  },
  {
    id: '3',
    name: 'Chill Hits',
    type: 'playlist',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=64&h=64&fit=crop'
  },
  {
    id: '4',
    name: 'Harry Styles',
    type: 'artist',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=64&h=64&fit=crop'
  },
  {
    id: '5',
    name: 'My Playlist #1',
    type: 'playlist',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=64&h=64&fit=crop'
  },
  {
    id: '6',
    name: 'Daily Mix 1',
    type: 'playlist',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=64&h=64&fit=crop'
  }
];