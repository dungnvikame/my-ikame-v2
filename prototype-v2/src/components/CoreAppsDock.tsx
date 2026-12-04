import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { OfficialAppGlyph } from '../lib/workspaceApps';
import { ProductBrandId } from '../lib/productCatalog';

export interface CoreDockApp {
  id: ProductBrandId;
  label: string;
  desc: string;
}

export const CORE_DOCK_APPS: CoreDockApp[] = [
  {
    id: 'icheck',
    label: 'iCheck',
    desc: 'Chấm công thời gian thực, phép năm & đề xuất',
  },
  {
    id: 'igoal',
    label: 'iGoal',
    desc: 'Quản trị OKR, EKS, Báo cáo & Checkpoint 6 bước',
  },
  {
    id: 'iwiki',
    label: 'iWiki',
    desc: 'Bộ não tri thức chung & iWiki AI trích nguồn',
  },
  {
    id: 'icom',
    label: 'iNews',
    desc: 'Bản tin chính thống, bài chia sẻ & Hub Sự kiện',
  },
  {
    id: 'itplatform',
    label: 'ITPlatform',
    desc: 'Tiếp nhận & xử lý tập trung mọi yêu cầu IT',
  },
  {
    id: 'irefer',
    label: 'iRefer',
    desc: 'Đại sứ góp lửa — giới thiệu ứng viên & tích điểm',
  },
  {
    id: 'ifinance',
    label: 'iFinance',
    desc: 'Dự toán, yêu cầu chi, phê duyệt & thanh toán',
  },
  {
    id: 'ihiring',
    label: 'iHiring',
    desc: 'Số hoá quy trình tuyển dụng cùng đội ngũ TA',
  },
];

/**
 * Pure-GPU Expanding Google Workspace App Dock (zero layout reflow, 60/120fps).
 * Shared identically between /support (Tổng quan) and /apps (Tất cả ứng dụng).
 */
export const CoreAppsDock: React.FC<{ apps?: CoreDockApp[] }> = ({ apps = CORE_DOCK_APPS }) => {
  const navigate = useNavigate();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div
      className="gw-dock-list"
      aria-label="Các sản phẩm lõi trong My iKame Workspace"
      onMouseLeave={() => setHoveredIdx(null)}
    >
      {apps.map((app, idx) => {
        const isActive = hoveredIdx === idx;
        const shiftClass =
          hoveredIdx === null || isActive
            ? ''
            : idx < hoveredIdx
              ? 'shift-left'
              : 'shift-right';
        return (
          <div
            key={app.id}
            className={`gw-dock-slot ${isActive ? 'is-active' : ''} ${shiftClass}`}
            onMouseEnter={() => setHoveredIdx(idx)}
            onFocus={() => setHoveredIdx(idx)}
            onClick={() => navigate(`/product/${app.id}`)}
          >
            <div className="gw-dock-card-bg" aria-hidden="true" />
            <span className="gw-dock-icon-box">
              <OfficialAppGlyph brandId={app.id} size={40} />
            </span>
            <span className="gw-dock-label">{app.label}</span>

            <div className="gw-dock-extra">
              <span className="gw-dock-pop-desc">{app.desc}</span>
              <Link
                to={`/product/${app.id}`}
                className="gw-dock-pop-link"
                onClick={(e) => e.stopPropagation()}
              >
                Tìm hiểu thêm
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
};
