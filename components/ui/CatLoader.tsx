/**
 * The RedCat mascot running to deliver a parcel.
 * Pure vector SVG + CSS keyframes (see .rc-cat-* in globals.css); stands still for reduced motion.
 */
export default function CatLoader({
  label = "Loading…",
  className = "",
  width = 160,
}: {
  label?: string;
  className?: string;
  width?: number;
}) {
  return (
    <div role="status" aria-live="polite" className={`flex flex-col items-center gap-2 text-ink ${className}`}>
      <svg viewBox="0 0 220 130" width={width} aria-hidden className="overflow-visible">
        {/* speed lines */}
        <g className="rc-cat-speed" stroke="#141413" strokeWidth="3" strokeLinecap="round">
          <line x1="12" y1="54" x2="36" y2="54" />
          <line x1="20" y1="70" x2="40" y2="70" />
          <line x1="8" y1="86" x2="30" y2="86" />
        </g>

        {/* ground & dynamic shadow */}
        <line
          className="rc-cat-ground"
          x1="22"
          y1="116"
          x2="204"
          y2="116"
          stroke="#141413"
          strokeOpacity="0.2"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="12 10"
        />
        <ellipse className="rc-cat-shadow" cx="116" cy="116" rx="48" ry="4.5" fill="#141413" opacity="0.14" />

        <g className="rc-cat-body">
          {/* far legs (darker slate for depth) */}
          <g className="rc-leg rc-leg-back-far" style={{ transformOrigin: "82px 84px" }}>
            <path d="M82 84 C78 92, 76 96, 75 100" fill="none" stroke="#2f3437" strokeWidth="8.5" strokeLinecap="round" />
            <g className="rc-shin rc-shin-back-far" style={{ transformOrigin: "75px 100px" }}>
              <path d="M75 100 L72 110" fill="none" stroke="#2f3437" strokeWidth="7.5" strokeLinecap="round" />
              <ellipse cx="75" cy="111" rx="6" ry="3.5" fill="#3a4044" />
            </g>
          </g>

          <g className="rc-leg rc-leg-front-far" style={{ transformOrigin: "136px 82px" }}>
            <path d="M136 82 C138 90, 140 95, 141 100" fill="none" stroke="#2f3437" strokeWidth="8" strokeLinecap="round" />
            <g className="rc-shin rc-shin-front-far" style={{ transformOrigin: "141px 100px" }}>
              <path d="M141 100 L144 110" fill="none" stroke="#2f3437" strokeWidth="7" strokeLinecap="round" />
              <ellipse cx="147" cy="111" rx="6" ry="3.5" fill="#3a4044" />
            </g>
          </g>

          {/* curved expressive tail */}
          <path
            className="rc-cat-tail"
            d="M74 78 C54 76, 44 58, 50 40 C53 31, 60 28, 62 33"
            fill="none"
            stroke="#141413"
            strokeWidth="8.5"
            strokeLinecap="round"
          />

          {/* torso + subtle charcoal belly patch */}
          <path
            d="M72 78 C72 62, 92 56, 118 58 C136 60, 148 68, 146 82 C144 92, 130 94, 108 94 C86 94, 72 88, 72 78 Z"
            fill="#141413"
          />
          <ellipse cx="110" cy="84" rx="24" ry="8.5" fill="#2c3336" />

          {/* parcel strap */}
          <path d="M98 58 L98 92" stroke="#e12222" strokeWidth="4" strokeLinecap="round" />
          <path d="M118 59 L118 93" stroke="#e12222" strokeWidth="4" strokeLinecap="round" />

          {/* red delivery parcel on back */}
          <g className="rc-cat-box">
            <rect x="82" y="29" width="44" height="31" rx="5" fill="#e12222" stroke="#141413" strokeWidth="3" />
            {/* subtle parcel side shading */}
            <path d="M112 30.5 H121 A3.5 3.5 0 0 1 124.5 34 V55 A3.5 3.5 0 0 1 121 58.5 H112 Z" fill="#b91c1c" />
            {/* top tape */}
            <rect x="99" y="29" width="8" height="12" rx="1" fill="#fde68a" opacity="0.92" />
            {/* shipping label */}
            <rect x="88" y="45" width="15" height="9" rx="1.8" fill="#ffffff" />
            <line x1="90.5" y1="48" x2="100.5" y2="48" stroke="#141413" strokeOpacity="0.35" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="90.5" y1="51" x2="97.5" y2="51" stroke="#141413" strokeOpacity="0.35" strokeWidth="1.4" strokeLinecap="round" />
          </g>

          {/* near legs (ink black + charcoal rounded paws) */}
          <g className="rc-leg rc-leg-back-near" style={{ transformOrigin: "88px 85px" }}>
            <path d="M88 85 C84 93, 82 97, 81 101" fill="none" stroke="#141413" strokeWidth="9" strokeLinecap="round" />
            <g className="rc-shin rc-shin-back-near" style={{ transformOrigin: "81px 101px" }}>
              <path d="M81 101 L78 111" fill="none" stroke="#141413" strokeWidth="8" strokeLinecap="round" />
              <ellipse cx="81" cy="112" rx="6.5" ry="3.8" fill="#333a3d" />
            </g>
          </g>

          <g className="rc-leg rc-leg-front-near" style={{ transformOrigin: "130px 83px" }}>
            <path d="M130 83 C132 91, 134 96, 135 101" fill="none" stroke="#141413" strokeWidth="8.5" strokeLinecap="round" />
            <g className="rc-shin rc-shin-front-near" style={{ transformOrigin: "135px 101px" }}>
              <path d="M135 101 L138 111" fill="none" stroke="#141413" strokeWidth="7.5" strokeLinecap="round" />
              <ellipse cx="141" cy="112" rx="6.5" ry="3.8" fill="#333a3d" />
            </g>
          </g>

          {/* expressive head matching the reference cat */}
          <g className="rc-cat-head">
            {/* ears */}
            <path d="M136 47 L138 22 Q139 18 143 21 L156 36 Z" fill="#141413" />
            <path d="M153 36 L168 20 Q172 17 173 21 L174 47 Z" fill="#141413" />
            {/* red inner ears */}
            <path d="M140 40 L141.5 27 L150 36 Z" fill="#e12222" />
            <path d="M159 36 L168 26 L169 41 Z" fill="#e12222" />

            {/* rounded head */}
            <ellipse cx="156" cy="54" rx="22" ry="19" fill="#141413" />

            {/* big expressive oval eyes + pill pupils */}
            <g className="rc-cat-eyes">
              <ellipse cx="149" cy="51" rx="7.2" ry="8.8" fill="#ffffff" />
              <ellipse cx="165" cy="51" rx="7.2" ry="8.8" fill="#ffffff" />
              <rect x="147.2" y="45.5" width="4.8" height="10.2" rx="2.4" fill="#141413" />
              <rect x="163.2" y="45.5" width="4.8" height="10.2" rx="2.4" fill="#141413" />
              {/* eye shine */}
              <circle cx="150.6" cy="48" r="1.3" fill="#ffffff" />
              <circle cx="166.6" cy="48" r="1.3" fill="#ffffff" />
            </g>

            {/* cute charcoal muzzle + red nose */}
            <ellipse cx="153.5" cy="62" rx="5.2" ry="3.6" fill="#333a3d" />
            <ellipse cx="161.5" cy="62" rx="5.2" ry="3.6" fill="#333a3d" />
            <path d="M154.5 58.8 Q157.5 58 160.5 58.8 Q159 62 157.5 62.2 Q156 62 154.5 58.8 Z" fill="#e12222" />
            <ellipse cx="156.8" cy="59.6" rx="1.2" ry="0.6" fill="#ffffff" opacity="0.7" />
          </g>
        </g>
      </svg>
      {label && <p className="text-sm font-bold tracking-tight">{label}</p>}
    </div>
  );
}
