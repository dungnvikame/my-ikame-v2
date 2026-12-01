import feedSummitHero from '../assets/feed/feed-summit-hero.png';
import feedVideoPoster from '../assets/feed/feed-video-poster.png';
import feedWorkspacePhoto from '../assets/feed/feed-workspace-photo.png';
import feedAlbum1 from '../assets/feed/feed-album-1.png';
import feedAlbum2 from '../assets/feed/feed-album-2.png';
import feedAlbum3 from '../assets/feed/feed-album-3.png';
import feedAlbum4 from '../assets/feed/feed-album-4.png';
import feedSsoIkamers from '../assets/feed/feed-sso-ikamers.jpg';
import feedAiWorkshop from '../assets/feed/feed-ai-workshop.jpg';
import feedSkewerWin from '../assets/feed/feed-skewer-win.jpg';
import feedIkameraStudio from '../assets/feed/feed-ikamera-studio.jpg';
import feedMentorsStage from '../assets/feed/feed-mentors-stage.jpg';
import feedLearningPioneer from '../assets/feed/feed-learning-pioneer.jpg';
import feedPeakviewCollab from '../assets/feed/feed-peakview-collab.jpg';
import feedIkameConnect from '../assets/feed/feed-ikame-connect.jpg';
import clubBadminton from '../assets/clubs/club-badminton.png';
import clubBoardgame from '../assets/clubs/club-boardgame.png';
import clubEnglish from '../assets/clubs/club-english.png';

export const FEED_MEDIA = {
  summitHero: feedAiWorkshop,
  videoPoster: feedVideoPoster,
  workspacePhoto: feedSsoIkamers,
  album1: feedAlbum1,
  album2: feedAlbum2,
  album3: feedAlbum3,
  album4: feedAlbum4,
  // Bespoke iKame-uniform editorial photography matched to each Feed story
  ssoIkamers: feedSsoIkamers,
  aiWorkshop: feedAiWorkshop,
  skewerWin: feedSkewerWin,
  ikameraStudio: feedIkameraStudio,
  mentorsStage: feedMentorsStage,
  learningPioneer: feedLearningPioneer,
  peakviewCollab: feedPeakviewCollab,
  ikameConnect: feedIkameConnect,
  legacySummit: feedSummitHero,
  legacyWorkspace: feedWorkspacePhoto,
};

export const CLUB_MEDIA = {
  runners: feedAlbum1,
  aiGuild: feedAiWorkshop,
  badminton: clubBadminton,
  boardgame: clubBoardgame,
  english: clubEnglish,
  bookCoffee: feedIkameConnect,
};

export const FEED_COMPOSER_PHOTO_PRESETS = [
  {
    id: 'preset-workspace',
    label: 'Góc làm việc Peak View',
    url: feedSsoIkamers,
  },
  {
    id: 'preset-workshop',
    label: 'Learn & Share AI',
    url: feedAiWorkshop,
  },
  {
    id: 'preset-collab',
    label: 'Thảo luận nhóm tầng 9',
    url: feedPeakviewCollab,
  },
  {
    id: 'preset-connect',
    label: 'Teabreak iKame Connect',
    url: feedIkameConnect,
  },
];
