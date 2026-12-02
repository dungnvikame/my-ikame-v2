import coverAiMcp from '../assets/iwiki-covers/w-ai-mcp.jpg';
import coverEksMgr from '../assets/iwiki-covers/w-eks-mgr.jpg';
import coverOnboarding from '../assets/iwiki-covers/w-onboarding.jpg';
import coverLeavePolicy from '../assets/iwiki-covers/w-leave-policy.jpg';
import coverOkrCfr from '../assets/iwiki-covers/w-okr-cfr.jpg';
import coverProductAi from '../assets/iwiki-covers/w-product-ai.jpg';
import coverFinance from '../assets/iwiki-covers/w-finance.jpg';
import coverAppsLaunch from '../assets/iwiki-covers/w-apps-launch.jpg';
import coverIdpCareer from '../assets/iwiki-covers/w-idp-career.jpg';
import coverMobility from '../assets/iwiki-covers/w-mobility.jpg';
import coverAppKit from '../assets/iwiki-covers/w-app-kit.jpg';

export interface WikiCoverAsset {
  src: string;
  alt: string;
  caption: string;
}

export const IWIKI_ARTICLE_COVERS: Record<string, WikiCoverAsset> = {
  'w-ai-mcp': {
    src: coverAiMcp,
    alt: 'Minh họa bảo mật IT, FortiClient VPN và nguyên tắc sử dụng AI an toàn',
    caption: 'Lá chắn bảo mật VPN, xác thực 2FA & ranh giới dữ liệu an toàn khi dùng AI',
  },
  'w-eks-mgr': {
    src: coverEksMgr,
    alt: 'Minh họa quy trình Performance Checkpoint 5 bước và Feedback 360',
    caption: 'Hành trình Checkpoint 5 bước & góc nhìn đa chiều Feedback 360 (EARN)',
  },
  'w-onboarding': {
    src: coverOnboarding,
    alt: 'Minh họa lộ trình hội nhập 4 bước và 6 giá trị cốt lõi iKame',
    caption: '4 cột mốc hội nhập Newbie & 6 Giá trị cốt lõi lan tỏa Ngọn lửa chung',
  },
  'w-leave-policy': {
    src: coverLeavePolicy,
    alt: 'Minh họa giờ làm việc, chấm công iCheck và hệ thống phúc lợi iKame',
    caption: 'Nhịp làm việc cân bằng, chủ động ngày phép & hệ thống phúc lợi iKamer',
  },
  'w-okr-cfr': {
    src: coverOkrCfr,
    alt: 'Minh họa 3 nhóm mục tiêu My EKS và trọng số Key Success trên iGoal',
    caption: '3 trụ cột My EKS đồng bộ mục tiêu cá nhân, đội ngũ và tổ chức',
  },
  'w-product-ai': {
    src: coverProductAi,
    alt: 'Minh họa iWiki AI đa chế độ Nhanh, Tư duy, Pro trích nguồn chuẩn',
    caption: '3 luồng trí tuệ Nhanh · Tư duy · Pro kết nối trực tiếp kho tri thức nguồn',
  },
  'w-finance': {
    src: coverFinance,
    alt: 'Minh họa quy trình thanh toán iFinance và phối hợp Legal cùng BUs',
    caption: 'Quy trình thanh toán minh bạch trên iFinance & chuẩn tuân thủ Legal – BUs',
  },
  'w-apps-launch': {
    src: coverAppsLaunch,
    alt: 'Minh họa không gian văn phòng Peak View 4 tầng của iKame',
    caption: 'Không gian làm việc đa tầng tại Peak View (Tầng 9, 10, 19, 20)',
  },
  'w-idp-career': {
    src: coverIdpCareer,
    alt: 'Minh họa cộng đồng Learning Pioneer 2026 và chuỗi Learn & Share Làm chủ AI',
    caption: 'Lan tỏa tri thức Learning Pioneer 2026 & chuỗi thực chiến Làm chủ AI',
  },
  'w-mobility': {
    src: coverMobility,
    alt: 'Minh họa chính sách tài trợ học phí đào tạo và phát triển năng lực IDP',
    caption: 'Bậc thang nâng tầm năng lực với chính sách tài trợ 30%–100% học phí',
  },
  'w-app-kit': {
    src: coverAppKit,
    alt: 'Minh họa bộ tiêu chuẩn phát triển ứng dụng Native iKame App Kit',
    caption: 'Kiến trúc module mở iKame App Kit: Design System, AI Coding & SSO liền mạch',
  },
};

const TOPIC_FALLBACK_COVER: Record<string, WikiCoverAsset> = {
  'EKS & OKR': IWIKI_ARTICLE_COVERS['w-okr-cfr'],
  'Chính sách': IWIKI_ARTICLE_COVERS['w-leave-policy'],
  'AI & Công nghệ': IWIKI_ARTICLE_COVERS['w-product-ai'],
  'Văn hóa & Hội nhập': IWIKI_ARTICLE_COVERS['w-onboarding'],
  'Sản phẩm & Vận hành': IWIKI_ARTICLE_COVERS['w-apps-launch'],
};

export function getWikiCoverAsset(articleId: string, topic?: string): WikiCoverAsset {
  if (IWIKI_ARTICLE_COVERS[articleId]) return IWIKI_ARTICLE_COVERS[articleId];
  if (topic && TOPIC_FALLBACK_COVER[topic]) return TOPIC_FALLBACK_COVER[topic];
  return IWIKI_ARTICLE_COVERS['w-product-ai'];
}
