import React from 'react';

export type DiscoveryArtKind =
  | 'guide'
  | 'icheck'
  | 'igoal'
  | 'icom'
  | 'policies'
  | 'iwiki'
  | 'requests'
  | 'assistant';

/**
 * Clean Google Workspace / Moma style flat pastel editorial SVG illustrations
 * for the Home "Khám phá My iKame" discovery grid.
 */
export const HomeDiscoveryArtwork: React.FC<{ kind: DiscoveryArtKind }> = ({ kind }) => {
  // 1. Hướng dẫn My iKame — Guiding path & workspace overview
  if (kind === 'guide') {
    return (
      <svg viewBox="0 0 360 144" className="ghub-discover-svg" aria-hidden="true">
        <rect width="360" height="144" fill="#FFF7F2" />
        <circle cx="308" cy="28" r="48" fill="#FFE7D9" />
        <circle cx="52" cy="126" r="40" fill="#E8F0FE" />
        {/* Floating workspace window */}
        <rect x="64" y="22" width="232" height="106" rx="12" fill="#FFFFFF" stroke="#F1DDD1" strokeWidth="1.5" />
        <rect x="64" y="22" width="232" height="22" rx="12" fill="#FFF0E6" />
        <circle cx="80" cy="33" r="3.5" fill="#F26522" />
        <circle cx="92" cy="33" r="3.5" fill="#FBBC04" />
        <circle cx="104" cy="33" r="3.5" fill="#34A853" />
        {/* Mini sidebar + hero search + 3 hub cards */}
        <rect x="76" y="54" width="38" height="62" rx="6" fill="#F8F9FA" />
        <rect x="82" y="62" width="26" height="5" rx="2.5" fill="#F26522" />
        <rect x="82" y="73" width="22" height="4" rx="2" fill="#DADCE0" />
        <rect x="82" y="83" width="24" height="4" rx="2" fill="#DADCE0" />
        <rect x="82" y="93" width="18" height="4" rx="2" fill="#DADCE0" />
        {/* Center quiet hub */}
        <rect x="126" y="56" width="154" height="15" rx="7.5" fill="#F8F9FA" stroke="#E8EAED" />
        <circle cx="136" cy="63.5" r="3.5" fill="#F26522" />
        <rect x="145" y="61.5" width="70" height="4" rx="2" fill="#BDC1C6" />
        <rect x="126" y="78" width="154" height="14" rx="6" fill="#FFF0E6" />
        <circle cx="136" cy="85" r="3.5" fill="#F26522" />
        <rect x="145" y="83" width="84" height="4" rx="2" fill="#D9480F" opacity="0.7" />
        <rect x="126" y="98" width="48" height="18" rx="5" fill="#E8F0FE" />
        <rect x="179" y="98" width="48" height="18" rx="5" fill="#E6F4EA" />
        <rect x="232" y="98" width="48" height="18" rx="5" fill="#FEF7E0" />
      </svg>
    );
  }

  // 2. iCheck — Attendance & Monthly Calendar checkmarks
  if (kind === 'icheck') {
    return (
      <svg viewBox="0 0 360 144" className="ghub-discover-svg" aria-hidden="true">
        <rect width="360" height="144" fill="#F2FBF5" />
        <circle cx="58" cy="30" r="44" fill="#D9F2E1" />
        <circle cx="312" cy="124" r="46" fill="#E8F0FE" />
        {/* Calendar card */}
        <rect x="84" y="20" width="192" height="106" rx="12" fill="#FFFFFF" stroke="#D2E8D9" strokeWidth="1.5" />
        <rect x="84" y="20" width="192" height="24" rx="12" fill="#E6F4EA" />
        <rect x="102" y="29" width="66" height="6" rx="3" fill="#137333" opacity="0.75" />
        <circle cx="256" cy="32" r="5" fill="#34A853" />
        {/* Grid cells */}
        {[0, 1, 2, 3, 4].map((c) => (
          <g key={c}>
            <rect x={100 + c * 33} y="54" width="24" height="24" rx="6" fill={c === 3 ? '#FFF0E6' : '#F1F8F4'} />
            <circle cx={112 + c * 33} cy="66" r="5.5" fill={c === 3 ? '#F26522' : '#34A853'} />
            <path
              d={`M${109.5 + c * 33} 66 L${111.3 + c * 33} 67.8 L${114.8 + c * 33} 64.2`}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        ))}
        {/* Bottom streak pill */}
        <rect x="100" y="90" width="106" height="22" rx="11" fill="#E6F4EA" />
        <rect x="114" y="98" width="76" height="5.5" rx="2.75" fill="#137333" opacity="0.7" />
        <rect x="216" y="90" width="46" height="22" rx="11" fill="#F26522" />
        <path d="M234 101 L237.5 104.5 L245 97" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // 3. iGoal — Isometric Milestone & Orbit Target Path
  if (kind === 'igoal') {
    return (
      <svg viewBox="0 0 360 144" className="ghub-discover-svg" aria-hidden="true">
        <rect width="360" height="144" fill="#F3F7FE" />
        <circle cx="294" cy="34" r="46" fill="#DCE9FD" />
        <circle cx="64" cy="120" r="38" fill="#E6F4EA" />
        {/* Smooth growth trajectory path */}
        <path
          d="M52 108 C102 108, 114 58, 168 62 C216 66, 224 38, 286 38"
          fill="none"
          stroke="#4285F4"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="1 0"
        />
        {/* Milestone nodes */}
        <g>
          <rect x="62" y="84" width="68" height="36" rx="9" fill="#FFFFFF" stroke="#D2E3FC" strokeWidth="1.5" />
          <rect x="74" y="95" width="44" height="5" rx="2.5" fill="#1A73E8" opacity="0.75" />
          <rect x="74" y="105" width="32" height="4" rx="2" fill="#AECBFA" />
        </g>
        <g>
          <rect x="148" y="48" width="74" height="38" rx="9" fill="#FFFFFF" stroke="#D2E3FC" strokeWidth="1.5" />
          <rect x="160" y="59" width="46" height="5" rx="2.5" fill="#F26522" />
          <rect x="160" y="70" width="50" height="5" rx="2.5" fill="#F1F3F4" />
          <rect x="160" y="70" width="38" height="5" rx="2.5" fill="#34A853" />
        </g>
        {/* Target Bullseye */}
        <circle cx="286" cy="38" r="20" fill="#FFFFFF" stroke="#F26522" strokeWidth="3" />
        <circle cx="286" cy="38" r="11" fill="#FFF0E6" stroke="#FF8F4C" strokeWidth="2.5" />
        <circle cx="286" cy="38" r="4.5" fill="#F26522" />
      </svg>
    );
  }

  // 4. iNews — Editorial Hills, Community & Announcements
  if (kind === 'icom') {
    return (
      <svg viewBox="0 0 360 144" className="ghub-discover-svg" aria-hidden="true">
        <rect width="360" height="144" fill="#EEF4FD" />
        <circle cx="268" cy="34" r="14" fill="#FBBC04" />
        {/* Soft rolling hills */}
        <path d="M0 112 Q95 76 196 106 T360 88 L360 144 L0 144 Z" fill="#C6DCF9" />
        <path d="M0 124 Q130 92 246 116 T360 106 L360 144 L0 144 Z" fill="#8AB4F8" opacity="0.55" />
        {/* Floating Feed & Kudos Cards */}
        <rect x="66" y="24" width="138" height="82" rx="11" fill="#FFFFFF" stroke="#D2E3FC" strokeWidth="1.5" />
        <circle cx="86" cy="44" r="9" fill="#F3E8FD" />
        <circle cx="86" cy="44" r="4" fill="#7627BB" />
        <rect x="102" y="39" width="76" height="5" rx="2.5" fill="#3C4043" opacity="0.75" />
        <rect x="102" y="48" width="46" height="4" rx="2" fill="#BDC1C6" />
        <rect x="78" y="64" width="114" height="28" rx="6" fill="#F8F9FA" />
        <rect x="86" y="72" width="84" height="4.5" rx="2.25" fill="#9AA0A6" />
        <rect x="86" y="81" width="60" height="4" rx="2" fill="#DADCE0" />
        {/* Kudos badge floating */}
        <rect x="190" y="54" width="106" height="58" rx="11" fill="#FFFFFF" stroke="#E9D5FF" strokeWidth="1.5" />
        <rect x="204" y="68" width="42" height="12" rx="6" fill="#F3E8FD" />
        <rect x="204" y="87" width="76" height="4.5" rx="2.25" fill="#7627BB" opacity="0.75" />
        <rect x="204" y="96" width="52" height="4" rx="2" fill="#D8B4FE" />
      </svg>
    );
  }

  // 5A. Chính sách & Phúc lợi (Phase 1)
  if (kind === 'policies') {
    return (
      <svg viewBox="0 0 360 144" className="ghub-discover-svg" aria-hidden="true">
        <rect width="360" height="144" fill="#FDF3F5" />
        <circle cx="72" cy="34" r="42" fill="#FCE1E7" />
        <circle cx="304" cy="118" r="44" fill="#FEF3C7" />
        {/* Shield & Benefit Document */}
        <rect x="92" y="22" width="142" height="102" rx="12" fill="#FFFFFF" stroke="#F6D0D8" strokeWidth="1.5" />
        <rect x="110" y="40" width="74" height="6" rx="3" fill="#E11D48" opacity="0.75" />
        <rect x="110" y="56" width="102" height="4.5" rx="2.25" fill="#DADCE0" />
        <rect x="110" y="68" width="90" height="4.5" rx="2.25" fill="#DADCE0" />
        <rect x="110" y="84" width="46" height="22" rx="6" fill="#FEF2F2" />
        <rect x="164" y="84" width="52" height="22" rx="6" fill="#ECFDF5" />
        {/* Shield badge */}
        <path
          d="M254 44 L282 54 V74 C282 91 269 102 254 108 C239 102 226 91 226 74 V54 Z"
          fill="#F26522"
        />
        <path d="M245 75 L252 82 L265 68" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // 5B. iWiki — Knowledge Garden & Book (Phase 2+)
  if (kind === 'iwiki') {
    return (
      <svg viewBox="0 0 360 144" className="ghub-discover-svg" aria-hidden="true">
        <rect width="360" height="144" fill="#E6F6EF" />
        <path d="M0 98 Q92 64 186 92 T360 76 L360 144 L0 144 Z" fill="#81C995" opacity="0.55" />
        <path d="M0 116 Q128 84 248 110 T360 98 L360 144 L0 144 Z" fill="#1E8E3E" opacity="0.55" />
        {/* Open Knowledge Book */}
        <path d="M118 36 C118 30 124 26 132 26 H172 C177 26 180 30 180 35 V102 C180 97 175 94 168 94 H126 C121 94 118 90 118 85 Z" fill="#FFFFFF" stroke="#A8DAB5" strokeWidth="1.5" />
        <path d="M242 36 C242 30 236 26 228 26 H188 C183 26 180 30 180 35 V102 C180 97 185 94 192 94 H234 C239 94 242 90 242 85 Z" fill="#FFFFFF" stroke="#A8DAB5" strokeWidth="1.5" />
        <rect x="132" y="44" width="34" height="4.5" rx="2.25" fill="#137333" opacity="0.7" />
        <rect x="132" y="55" width="28" height="4" rx="2" fill="#CEEAD6" />
        <rect x="132" y="65" width="32" height="4" rx="2" fill="#CEEAD6" />
        <rect x="194" y="44" width="34" height="4.5" rx="2.25" fill="#F26522" opacity="0.85" />
        <rect x="194" y="55" width="26" height="4" rx="2" fill="#FDE2D2" />
        <rect x="194" y="65" width="30" height="4" rx="2" fill="#FDE2D2" />
      </svg>
    );
  }

  // 6A. Đề xuất & Phòng họp (Phase 1–2)
  if (kind === 'requests') {
    return (
      <svg viewBox="0 0 360 144" className="ghub-discover-svg" aria-hidden="true">
        <rect width="360" height="144" fill="#F5F3FF" />
        <circle cx="64" cy="118" r="44" fill="#E9D5FF" />
        <circle cx="304" cy="28" r="42" fill="#DBEAFE" />
        {/* Request Approval Card */}
        <rect x="74" y="24" width="212" height="98" rx="12" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="1.5" />
        <rect x="92" y="40" width="90" height="6" rx="3" fill="#5B21B6" opacity="0.75" />
        <rect x="218" y="36" width="50" height="16" rx="8" fill="#E6F4EA" />
        <rect x="228" y="42" width="30" height="4" rx="2" fill="#137333" />
        {/* 2 clean request rows */}
        <rect x="92" y="62" width="176" height="20" rx="6" fill="#F8F9FA" />
        <circle cx="104" cy="72" r="4" fill="#F26522" />
        <rect x="114" y="70" width="96" height="4" rx="2" fill="#9AA0A6" />
        <rect x="92" y="88" width="176" height="20" rx="6" fill="#F8F9FA" />
        <circle cx="104" cy="98" r="4" fill="#4285F4" />
        <rect x="114" y="96" width="112" height="4" rx="2" fill="#9AA0A6" />
      </svg>
    );
  }

  // 6B. Trợ lý AI iKame (Phase 3+)
  return (
    <svg viewBox="0 0 360 144" className="ghub-discover-svg" aria-hidden="true">
      <rect width="360" height="144" fill="#FFF5F0" />
      <circle cx="304" cy="30" r="46" fill="#F3E8FD" />
      <circle cx="58" cy="122" r="42" fill="#FFE4D6" />
      {/* Chat + Action Proposal Split */}
      <rect x="66" y="24" width="228" height="98" rx="12" fill="#FFFFFF" stroke="#FAD8C4" strokeWidth="1.5" />
      {/* 4-point Sparkle */}
      <path
        d="M100 44 C101.2 50.8 104.2 53.8 111 55 C104.2 56.2 101.2 59.2 100 66 C98.8 59.2 95.8 56.2 89 55 C95.8 53.8 98.8 50.8 100 44 Z"
        fill="#F26522"
      />
      <rect x="122" y="46" width="96" height="5.5" rx="2.75" fill="#3C4043" opacity="0.8" />
      <rect x="122" y="57" width="68" height="4" rx="2" fill="#BDC1C6" />
      {/* Human-in-the-loop approval pill */}
      <rect x="86" y="78" width="188" height="28" rx="8" fill="#FFF7F2" stroke="#FDBA74" strokeWidth="1" />
      <rect x="98" y="89" width="98" height="5" rx="2.5" fill="#C2410C" opacity="0.7" />
      <rect x="218" y="83" width="46" height="18" rx="9" fill="#F26522" />
      <rect x="228" y="90" width="26" height="4" rx="2" fill="#FFFFFF" />
    </svg>
  );
};
