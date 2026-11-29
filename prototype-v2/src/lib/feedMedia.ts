import feedSummitHero from '../assets/feed/feed-summit-hero.png';
import feedVideoPoster from '../assets/feed/feed-video-poster.png';
import feedWorkspacePhoto from '../assets/feed/feed-workspace-photo.png';
import feedAlbum1 from '../assets/feed/feed-album-1.png';
import feedAlbum2 from '../assets/feed/feed-album-2.png';
import feedAlbum3 from '../assets/feed/feed-album-3.png';
import feedAlbum4 from '../assets/feed/feed-album-4.png';
import clubBadminton from '../assets/clubs/club-badminton.png';
import clubBoardgame from '../assets/clubs/club-boardgame.png';
import clubEnglish from '../assets/clubs/club-english.png';

export const FEED_MEDIA = {
  summitHero: feedSummitHero,
  videoPoster: feedVideoPoster,
  workspacePhoto: feedWorkspacePhoto,
  album1: feedAlbum1,
  album2: feedAlbum2,
  album3: feedAlbum3,
  album4: feedAlbum4,
};

export const CLUB_MEDIA = {
  runners: feedAlbum1,
  aiGuild: feedAlbum3,
  badminton: clubBadminton,
  boardgame: clubBoardgame,
  english: clubEnglish,
  bookCoffee: feedAlbum4,
};

export const FEED_COMPOSER_PHOTO_PRESETS = [
  {
    id: 'preset-workspace',
    label: 'Góc làm việc tầng 5',
    url: feedWorkspacePhoto,
  },
  {
    id: 'preset-workshop',
    label: 'Buổi Workshop nhóm',
    url: feedAlbum3,
  },
  {
    id: 'preset-coffee',
    label: 'Cà phê sáng Pantry',
    url: feedAlbum4,
  },
  {
    id: 'preset-run',
    label: 'CLB Chạy bộ Hồ Tây',
    url: feedAlbum1,
  },
];
