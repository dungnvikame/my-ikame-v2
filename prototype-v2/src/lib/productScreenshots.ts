import homeShot from '../assets/screenshots/home.png';
import aiAssistantShot from '../assets/screenshots/ai-assistant.png';
import roomFinderShot from '../assets/screenshots/room-finder.png';
import onboardingShot from '../assets/screenshots/onboarding-60d.png';
import managerOverviewShot from '../assets/screenshots/manager-overview.png';
import icheckMainShot from '../assets/screenshots/icheck-main.png';
import icheckTeamShot from '../assets/screenshots/icheck-team.png';
import igoalEksShot from '../assets/screenshots/igoal-eks.png';
import igoalCheckpointShot from '../assets/screenshots/igoal-checkpoint.png';
import igoalFeedbackShot from '../assets/screenshots/igoal-feedback.png';
import iwikiHomeShot from '../assets/screenshots/iwiki-home.png';
import iwikiAiShot from '../assets/screenshots/iwiki-ai.png';
import icomFeedShot from '../assets/screenshots/icom-feed.png';
import icomClubsShot from '../assets/screenshots/icom-clubs.png';
import itplatformRequestsShot from '../assets/screenshots/itplatform-requests.png';
import hrisProfileShot from '../assets/screenshots/hris-profile.png';
import calendarSyncShot from '../assets/screenshots/calendar-sync.png';
import ireferRealHomeShot from '../assets/screenshots/irefer-real-home.jpg';
import ireferRealJobsShot from '../assets/screenshots/irefer-real-jobs.jpg';
import ireferRealTiersShot from '../assets/screenshots/irefer-real-tiers.jpg';
import ifinanceShowcaseShot from '../assets/screenshots/ifinance-showcase.png';
import ihiringShowcaseShot from '../assets/screenshots/ihiring-showcase.png';
import { ProductBrandId } from './productCatalog';

export interface ProductMediaSet {
  heroImage: string;
  heroCaption: string;
  bentoImages: [string, string];
  tabImages: [string, string, string];
}

export const HOME_OVERVIEW_SHOT = homeShot;
export const AI_ASSISTANT_SHOT = aiAssistantShot;
export const ROOM_FINDER_SHOT = roomFinderShot;
export const ONBOARDING_OVERVIEW_SHOT = onboardingShot;
export const MANAGER_OVERVIEW_SHOT = managerOverviewShot;

export const PRODUCT_MEDIA: Record<ProductBrandId, ProductMediaSet> = {
  icheck: {
    heroImage: icheckMainShot,
    heroCaption: 'Giao diện chấm công, quỹ phép & hiện diện đội ngũ trên iCheck',
    bentoImages: [icheckTeamShot, roomFinderShot],
    tabImages: [icheckTeamShot, icheckMainShot, homeShot],
  },
  igoal: {
    heroImage: igoalEksShot,
    heroCaption: 'Thiết lập My EKS 3 hướng & theo dõi tiến độ trên iGoal',
    bentoImages: [igoalFeedbackShot, igoalCheckpointShot],
    tabImages: [igoalEksShot, igoalCheckpointShot, igoalFeedbackShot],
  },
  iwiki: {
    heroImage: iwikiHomeShot,
    heroCaption: 'Trang đọc tri thức editorial cá nhân hoá trên iWiki',
    bentoImages: [iwikiAiShot, iwikiHomeShot],
    tabImages: [iwikiAiShot, iwikiHomeShot, homeShot],
  },
  icom: {
    heroImage: icomFeedShot,
    heroCaption: 'Bảng tin chính thống, Kudos và cộng đồng trên iNews',
    bentoImages: [icomFeedShot, icomClubsShot],
    tabImages: [icomFeedShot, calendarSyncShot, icomClubsShot],
  },
  itplatform: {
    heroImage: itplatformRequestsShot,
    heroCaption: 'Cổng gửi & theo dõi đề xuất IT, thiết bị tập trung',
    bentoImages: [itplatformRequestsShot, hrisProfileShot],
    tabImages: [itplatformRequestsShot, homeShot, hrisProfileShot],
  },
  irefer: {
    heroImage: ireferRealHomeShot,
    heroCaption: 'Cổng Đại sứ góp lửa iRefer — Lộ trình 6 hạng thưởng & Hot Jobs',
    bentoImages: [ireferRealJobsShot, ireferRealTiersShot],
    tabImages: [ireferRealJobsShot, ireferRealHomeShot, ireferRealTiersShot],
  },
  ifinance: {
    heroImage: ifinanceShowcaseShot,
    heroCaption: 'Minh hoạ bảng điều khiển Dự toán & Phê duyệt chi trên iFinance',
    bentoImages: [ifinanceShowcaseShot, itplatformRequestsShot],
    tabImages: [ifinanceShowcaseShot, itplatformRequestsShot, homeShot],
  },
  ihiring: {
    heroImage: ihiringShowcaseShot,
    heroCaption: 'Minh hoạ phễu tuyển dụng & đánh giá CV trên iHiring',
    bentoImages: [ihiringShowcaseShot, calendarSyncShot],
    tabImages: [ihiringShowcaseShot, calendarSyncShot, ireferRealHomeShot],
  },
  hris: {
    heroImage: hrisProfileShot,
    heroCaption: 'Hồ sơ nhân sự, tài sản & bảo mật 2 lớp trên HRIS',
    bentoImages: [hrisProfileShot, icheckMainShot],
    tabImages: [hrisProfileShot, itplatformRequestsShot, icheckMainShot],
  },
};
