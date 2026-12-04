import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PHASE_CATALOG } from '../lib/phaseConfig';
import { DiscoveryArtKind, HomeDiscoveryArtwork } from './HomeDiscoveryArtwork';

interface GuideDomainCard {
  id: string;
  title: string;
  desc: string;
  to: string;
}

interface GuideToolCard {
  id: string;
  art: DiscoveryArtKind;
  title: string;
  desc: string;
  to: string;
}

const CARDS_PER_PAGE = 3;

export const SupportGuideHub: React.FC = () => {
  const { phase, phaseFlags } = useApp();
  const [domainPage, setDomainPage] = useState(0);

  // All sub-pages under "Hỗ trợ & Cẩm nang" routed cleanly as deep-dive cards
  const domainCards = useMemo<GuideDomainCard[]>(() => {
    const base: GuideDomainCard[] = [
      {
        id: 'dom-overview',
        title: 'Tổng quan My iKame',
        desc: 'Bức tranh toàn cảnh về nền tảng My iKame: một ngày làm việc, hệ sinh thái ứng dụng, vai trò và FAQ.',
        to: '/support/overview',
      },
      {
        id: 'dom-about',
        title: 'Về iKame',
        desc: 'Tầm nhìn, sứ mệnh, 6 giá trị cốt lõi, đội ngũ sáng lập và câu chuyện văn hoá đại gia đình iKame.',
        to: '/support/about',
      },
      {
        id: 'dom-goals',
        title: 'Mục tiêu & Đánh giá',
        desc: 'Kỳ vọng My EKS, Check-in định kỳ, Checkpoint nửa năm và Góp ý 360 ẩn danh. Công cụ đứng sau là iGoal.',
        to: '/support/goals',
      },
      {
        id: 'dom-policies',
        title: 'Chính sách & Phúc lợi',
        desc: 'Giờ làm việc, chấm công, các loại đơn, quỹ ngày phép, bảo hiểm iKame Care 2027 và lịch nghỉ công ty.',
        to: '/support/policies',
      },
    ];

    if (phaseFlags.hasIWiki) {
      base.push(
        {
          id: 'dom-knowledge',
          title: 'Tri thức nội bộ',
          desc: 'Cấu trúc không gian tri thức, cách tìm tài liệu chuẩn và chia sẻ bài viết. Công cụ đứng sau là iWiki.',
          to: '/support/knowledge',
        },
        {
          id: 'dom-learning',
          title: 'Học tập & Phát triển',
          desc: 'Chương trình Learning Pioneer, chuỗi Learn & Share, lộ trình phát triển năng lực và hội nhập 60 ngày.',
          to: '/support/learning',
        }
      );
    }

    return base;
  }, [phaseFlags.hasIWiki]);

  const totalPages = Math.max(1, Math.ceil(domainCards.length / CARDS_PER_PAGE));

  useEffect(() => {
    setDomainPage(0);
  }, [phase]);

  const visibleDomainCards = domainCards.slice(
    domainPage * CARDS_PER_PAGE,
    domainPage * CARDS_PER_PAGE + CARDS_PER_PAGE
  );

  const toolCards = useMemo<GuideToolCard[]>(() => {
    return [
      {
        id: 'tool-tasks',
        art: 'igoal',
        title: 'Việc cần bạn xử lý',
        desc: 'Gom mọi đầu việc có hạn về một danh sách: xác nhận thông báo, bổ sung công, check-in EKS. Mỗi dòng mở thẳng đúng màn hình đích.',
        to: '/my-tasks',
      },
      {
        id: 'tool-calendar',
        art: 'icheck',
        title: 'Lịch làm việc',
        desc: 'Họp nhóm, sự kiện iKame, hạn mục tiêu và lịch nghỉ công ty trên cùng một tuần. Kèm đặt 8 phòng họp Peak View theo khung giờ bạn cần.',
        to: '/calendar',
      },
      phaseFlags.hasIWiki
        ? {
            id: 'tool-iwiki',
            art: 'iwiki',
            title: 'Cẩm nang trên iWiki',
            desc: 'Bản đầy đủ của mọi chính sách và quy trình nằm tại iWiki. My iKame giữ gọn phần bạn cần biết để làm việc hằng ngày.',
            to: '/iwiki',
          }
        : {
            id: 'tool-requests',
            art: 'requests',
            title: 'Đề xuất của tôi',
            desc: 'Tạo đơn nghỉ phép, WFH, đi muộn/về sớm tập trung một chỗ theo đúng quy tắc tự động và theo dõi tiến độ duyệt minh bạch.',
            to: '/my-requests',
          },
    ];
  }, [phaseFlags.hasIWiki]);

  const phaseMeta = PHASE_CATALOG[phase];

  return (
    <div className="sup-hub-page">
      {/* 1. Clean Horizontal Editorial Hero Card */}
      <section className="sup-hub-hero">
        <div className="sup-hub-hero-art">
          <HomeDiscoveryArtwork kind="guide" />
        </div>

        <div className="sup-hub-hero-body">
          <h1 className="sup-hub-hero-title">Hỗ trợ &amp; Cẩm nang iKame</h1>
          <p className="sup-hub-hero-desc">
            Một chỗ duy nhất trả lời câu hỏi làm thế nào và vì sao. Thao tác thì nằm ở công cụ, nhưng luật chơi và cẩm nang đầy đủ thì ở đây.
          </p>
          <div className="sup-hub-hero-actions">
            <Link to="/support/overview" className="btn btn-primary">
              Xem tổng quan My iKame
            </Link>
            <Link to="/my-tasks" className="btn btn-secondary">
              Xem việc cần làm của bạn
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Clean Typographic Domain Cards Carousel -> 6 Deep-Dive Sub-Pages */}
      <section className="sup-hub-section" aria-label="Các nội dung chuyên sâu trong Hỗ trợ và Cẩm nang">
        <div className="sup-hub-sec-head">
          <h2 className="sup-hub-sec-title">
            {phase === 1
              ? 'Nội dung hướng dẫn · Phase 1'
              : `Nội dung hướng dẫn · ${phaseMeta.code}`}
          </h2>
          <p className="sup-hub-sec-sub">
            Chọn từng mảng chuyên sâu bên dưới để xem hướng dẫn chi tiết và công cụ tương ứng.
          </p>
        </div>

        <div className="sup-hub-carousel-wrap">
          {totalPages > 1 && domainPage > 0 && (
            <button
              type="button"
              className="sup-hub-nav-btn prev"
              aria-label="Xem mảng trước"
              onClick={() => setDomainPage((p) => Math.max(0, p - 1))}
            >
              <ChevronLeft size={17} />
            </button>
          )}

          <div className="sup-hub-domain-grid">
            {visibleDomainCards.map((card) => (
              <Link key={card.id} to={card.to} className="sup-hub-domain-card">
                <div>
                  <h3 className="sup-hub-domain-title">{card.title}</h3>
                  <p className="sup-hub-domain-desc">{card.desc}</p>
                </div>
                <div className="sup-hub-card-foot">
                  <span className="ghub-discover-arrow" aria-hidden="true">
                    <ArrowRight size={17} />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {totalPages > 1 && domainPage < totalPages - 1 && (
            <button
              type="button"
              className="sup-hub-nav-btn next"
              aria-label="Xem thêm mảng khác"
              onClick={() => setDomainPage((p) => Math.min(totalPages - 1, p + 1))}
            >
              <ChevronRight size={17} />
            </button>
          )}
        </div>

        {totalPages > 1 && (
          <div className="sup-hub-dots" role="tablist" aria-label="Trang danh mục mảng">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={domainPage === idx}
                aria-label={`Trang ${idx + 1}`}
                className={`sup-hub-dot ${domainPage === idx ? 'active' : ''}`}
                onClick={() => setDomainPage(idx)}
              />
            ))}
          </div>
        )}
      </section>

      {/* 3. Three Illustrated Core Hub Cards */}
      <section className="sup-hub-section" aria-label="Các khối cốt lõi trên My iKame">
        <div className="sup-hub-sec-head">
          <h2 className="sup-hub-sec-title">Đi nhanh tới công cụ làm việc</h2>
          <p className="sup-hub-sec-sub">
            Danh sách việc cần bạn xử lý, lịch tuần làm việc và nơi tra cứu mọi quy định bạn cần.
          </p>
        </div>

        <div className="ghub-discover-grid">
          {toolCards.map((card) => (
            <Link key={card.id} to={card.to} className="ghub-discover-card">
              <div className="ghub-discover-media">
                <HomeDiscoveryArtwork kind={card.art} />
              </div>
              <div className="ghub-discover-body">
                <h3 className="ghub-discover-title" style={{ marginTop: 2 }}>
                  {card.title}
                </h3>
                <p className="ghub-discover-desc">{card.desc}</p>
                <div className="ghub-discover-foot">
                  <span className="ghub-discover-arrow" aria-hidden="true">
                    <ArrowRight size={17} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
