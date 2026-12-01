import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Home } from 'lucide-react';
import { SUPPORT_TOPICS_DATA, SupportTopicConfig } from '../data/supportTopicsData';

const CHAPTER_HOOKS: Record<SupportTopicConfig['slug'], string> = {
  about: 'Tầm nhìn, Sứ mệnh, 6 Giá trị cốt lõi và ngôi nhà 4 tầng Peak View.',
  goals: 'Đặt mục tiêu My EKS 3 nhóm, báo cáo gọn nhẹ và đánh giá Checkpoint 5 bước minh bạch.',
  knowledge: 'Tra cứu 7 thư mục chuẩn và hỏi đáp tức thì cùng iWiki AI có trích dẫn tài liệu gốc.',
  learning: 'Learning Pioneer, chuỗi Learn & Share Làm chủ AI và chính sách tài trợ đến 100% học phí.',
  policies: 'Giờ làm việc, phép năm iCheck, bảo hiểm sức khỏe 2026 và quy định bảo mật IT.',
};

interface SupportNextJourneyProps {
  currentSlug: SupportTopicConfig['slug'];
}

export const SupportNextJourney: React.FC<SupportNextJourneyProps> = ({ currentSlug }) => {
  const currentIdx = SUPPORT_TOPICS_DATA.findIndex((t) => t.slug === currentSlug);
  const total = SUPPORT_TOPICS_DATA.length;
  const nextTopic = currentIdx >= 0 && currentIdx < total - 1 ? SUPPORT_TOPICS_DATA[currentIdx + 1] : null;

  // Show the remaining sibling chapters in natural reading order (excluding current and featured next)
  const otherTopics = SUPPORT_TOPICS_DATA.filter(
    (t) => t.slug !== currentSlug && (!nextTopic || t.slug !== nextTopic.slug)
  );

  const NextIcon = nextTopic ? nextTopic.icon : Home;

  return (
    <section className="abx-next-wrap" aria-label="Tiếp tục hành trình khám phá iKame">
      <div className="abx-next-head">
        <span className="abx-kicker">
          <Compass size={13} /> Hành trình tìm hiểu iKame · Phần {String(currentIdx + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
        </span>
        <h2 className="abx-next-heading">
          {nextTopic ? 'Tiếp tục hành trình khám phá của bạn' : 'Bạn đã nắm trọn hành trang iKamer!'}
        </h2>
      </div>

      {/* Featured Primary Next Step */}
      {nextTopic ? (
        <Link to={`/support/${nextTopic.slug}`} className="abx-next-featured">
          <div className="abx-next-featured-left">
            <span
              className="abx-next-featured-ic"
              style={{ background: nextTopic.toneBg, color: nextTopic.toneFg }}
            >
              <NextIcon size={22} />
            </span>
            <div style={{ minWidth: 0 }}>
              <div className="abx-next-step-tag">
                Tiếp theo · Phần {String(currentIdx + 2).padStart(2, '0')}
              </div>
              <div className="abx-next-featured-title">{nextTopic.navLabel}</div>
              <p className="abx-next-featured-desc">{CHAPTER_HOOKS[nextTopic.slug]}</p>
            </div>
          </div>

          <span className="abx-next-featured-btn">
            <span>Khám phá {nextTopic.navLabel}</span>
            <ArrowRight size={15} />
          </span>
        </Link>
      ) : (
        <Link to="/home" className="abx-next-featured">
          <div className="abx-next-featured-left">
            <span
              className="abx-next-featured-ic"
              style={{ background: 'var(--primary-light)', color: 'var(--ikame-orange)' }}
            >
              <Home size={22} />
            </span>
            <div style={{ minWidth: 0 }}>
              <div className="abx-next-step-tag">Sẵn sàng bắt đầu</div>
              <div className="abx-next-featured-title">Vào Trang chủ My iKame</div>
              <p className="abx-next-featured-desc">
                Áp dụng ngay vào ngày làm việc của bạn: chấm công iCheck, theo dõi My EKS, lịch họp và Trợ lý AI.
              </p>
            </div>
          </div>

          <span className="abx-next-featured-btn">
            <span>Mở Trang chủ ngay</span>
            <ArrowRight size={15} />
          </span>
        </Link>
      )}

      {/* Remaining Curated Chapters Strip */}
      <div className="abx-next-grid">
        {otherTopics.map((topic) => {
          const TopicIcon = topic.icon;
          const idx = SUPPORT_TOPICS_DATA.findIndex((item) => item.slug === topic.slug);
          return (
            <Link key={topic.slug} to={`/support/${topic.slug}`} className="abx-next-card">
              <div className="abx-next-card-top">
                <span
                  className="abx-next-card-ic"
                  style={{ background: topic.toneBg, color: topic.toneFg }}
                >
                  <TopicIcon size={16} />
                </span>
                <span className="abx-next-card-num tabular">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="abx-next-card-title">{topic.navLabel}</div>
              <p className="abx-next-card-desc">{CHAPTER_HOOKS[topic.slug]}</p>

              <span className="abx-next-card-cta">
                Tìm hiểu thêm <ArrowRight size={13} />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
};
