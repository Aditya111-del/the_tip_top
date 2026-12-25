import React from 'react';

const MOBILE_LIGHTS = [
  { color: '#D8271E', delay: '0s', duration: '2.2s' },
  { color: '#D49A2A', delay: '0.4s', duration: '2.6s' },
  { color: '#1F6E4A', delay: '0.8s', duration: '2.1s' },
  { color: '#D8271E', delay: '1.2s', duration: '2.5s' },
  { color: '#D49A2A', delay: '0.2s', duration: '2.3s' },
  { color: '#1F6E4A', delay: '0.7s', duration: '2.7s' },
  { color: '#D8271E', delay: '1.1s', duration: '2.4s' },
  { color: '#D49A2A', delay: '0.5s', duration: '2.2s' },
  { color: '#1F6E4A', delay: '0.9s', duration: '2.6s' },
  { color: '#D8271E', delay: '0.3s', duration: '2.3s' },
];

interface SketchTreeProps {
  className?: string;
  flip?: boolean;
  baseDelay?: number;
}

const SketchTreeSvg: React.FC<SketchTreeProps> = ({ className = '', flip = false, baseDelay = 0 }) => (
  <svg
    viewBox="0 0 220 300"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} ${flip ? '-scale-x-100' : ''}`}
    aria-hidden="true"
  >
    {/* Tree Star Topper (hand-drawn style) */}
    <path
      d="M110 14 L115 28 L130 28 L118 37 L122 51 L110 43 L98 51 L102 37 L90 28 L105 28 Z"
      stroke="#C48B22"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="christmas-sketch-path"
      style={
        {
          '--sketch-len': 160,
          '--sketch-duration': '1.8s',
          '--sketch-delay': `${baseDelay}s`,
        } as React.CSSProperties
      }
    />

    {/* Outer Pine Sketch Silhouette */}
    <path
      d="M110 50 C102 68 86 92 70 112 C78 113 84 112 90 110 C75 134 55 158 40 176 C52 177 62 175 72 172 C52 198 32 222 18 240 C58 244 92 245 110 245 C132 245 164 244 202 240 C186 220 166 196 148 172 C158 175 168 177 180 176 C164 156 144 134 130 110 C136 112 142 113 150 112 C134 92 118 68 110 50 Z"
      stroke="#1D4D38"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="christmas-sketch-path"
      style={
        {
          '--sketch-len': 760,
          '--sketch-duration': '4.8s',
          '--sketch-delay': `${baseDelay + 0.4}s`,
        } as React.CSSProperties
      }
    />

    {/* Inner Sketch Hatching & Branches */}
    <path
      d="M110 62 C104 82 94 100 84 114 M110 62 C116 82 126 100 136 114 M94 128 C82 148 66 168 54 182 M126 128 C138 148 154 168 166 182 M80 190 C64 210 46 228 34 238 M140 190 C156 210 174 228 186 238"
      stroke="#1D4D38"
      strokeWidth="1.4"
      strokeDasharray="4 4"
      strokeLinecap="round"
      className="christmas-sketch-path"
      style={
        {
          '--sketch-len': 420,
          '--sketch-duration': '4s',
          '--sketch-delay': `${baseDelay + 1.4}s`,
        } as React.CSSProperties
      }
    />

    {/* Garland Swags */}
    <path
      d="M84 118 Q110 134 136 116 M62 178 Q110 202 160 176 M38 232 Q110 256 184 230"
      stroke="#C48B22"
      strokeWidth="1.7"
      strokeLinecap="round"
      className="christmas-sketch-path"
      style={
        {
          '--sketch-len': 360,
          '--sketch-duration': '3.2s',
          '--sketch-delay': `${baseDelay + 2.2}s`,
        } as React.CSSProperties
      }
    />

    {/* Trunk + Ground Sketch Line */}
    <path
      d="M98 245 L96 280 M122 245 L124 280 M72 282 Q110 278 148 282"
      stroke="#6B4423"
      strokeWidth="2.1"
      strokeLinecap="round"
      className="christmas-sketch-path"
      style={
        {
          '--sketch-len': 180,
          '--sketch-duration': '2s',
          '--sketch-delay': `${baseDelay + 2.8}s`,
        } as React.CSSProperties
      }
    />

    {/* Sketch Ornaments (appear as drawing completes) */}
    <g className="christmas-sketch-fade">
      <circle cx="98" cy="126" r="4.2" stroke="#D8271E" strokeWidth="1.8" fill="#D8271E" fillOpacity="0.18" />
      <circle cx="126" cy="144" r="3.8" stroke="#C48B22" strokeWidth="1.8" fill="#C48B22" fillOpacity="0.22" />
      <circle cx="82" cy="184" r="4.5" stroke="#D8271E" strokeWidth="1.8" fill="#D8271E" fillOpacity="0.18" />
      <circle cx="142" cy="190" r="4" stroke="#1D4D38" strokeWidth="1.8" fill="#1D4D38" fillOpacity="0.16" />
      <circle cx="64" cy="226" r="4.2" stroke="#C48B22" strokeWidth="1.8" fill="#C48B22" fillOpacity="0.22" />
      <circle cx="156" cy="224" r="4.4" stroke="#D8271E" strokeWidth="1.8" fill="#D8271E" fillOpacity="0.18" />
    </g>
  </svg>
);

export const ChristmasHeroDecor: React.FC = () => {
  return (
    <>
      {/* DESKTOP: Slow Self-Drawing Sketch Christmas Trees on Left & Right Sides */}
      <div
        className="pointer-events-none hidden lg:block absolute bottom-0 left-2 xl:left-6 z-0 w-44 xl:w-56 opacity-45"
        aria-hidden="true"
      >
        <SketchTreeSvg baseDelay={0.2} />
      </div>

      <div
        className="pointer-events-none hidden lg:block absolute bottom-0 right-2 xl:right-6 z-0 w-40 xl:w-52 opacity-40"
        aria-hidden="true"
      >
        <SketchTreeSvg flip baseDelay={0.9} />
      </div>

      {/* MOBILE: Different Festive Touch — Curved Twinkling String Lights + Visible Sketch Trees */}
      <div className="pointer-events-none lg:hidden absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 400 44" fill="none" className="w-full h-11 opacity-90" preserveAspectRatio="none">
          <path
            d="M0 6 Q100 30 200 10 Q300 30 400 6"
            stroke="#2B4C3B"
            strokeOpacity="0.4"
            strokeWidth="1.4"
            className="christmas-sketch-path"
            style={{ '--sketch-len': 430, '--sketch-duration': '2.6s' } as React.CSSProperties}
          />
          {MOBILE_LIGHTS.map((bulb, i) => {
            const x = 22 + i * 39;
            const t = i / (MOBILE_LIGHTS.length - 1);
            const y = 12 + Math.sin(t * Math.PI * 2) * 9;
            return (
              <g
                key={i}
                className="christmas-twinkle"
                style={
                  {
                    transformOrigin: `${x}px ${y}px`,
                    '--twinkle-duration': bulb.duration,
                    '--twinkle-delay': bulb.delay,
                  } as React.CSSProperties
                }
              >
                <circle cx={x} cy={y} r="6.5" fill={bulb.color} fillOpacity="0.18" />
                <circle cx={x} cy={y} r="2.8" fill={bulb.color} fillOpacity="0.9" />
              </g>
            );
          })}
        </svg>

        {/* Mobile Sketch Tree (Top-Right, Unclipped) */}
        <div className="absolute top-8 right-2 w-24 sm:w-28 opacity-45">
          <SketchTreeSvg baseDelay={0.2} />
        </div>

        {/* Mobile Sketch Tree (Bottom-Left) */}
        <div className="absolute bottom-1 left-2 w-20 sm:w-24 opacity-35">
          <SketchTreeSvg flip baseDelay={0.8} />
        </div>
      </div>
    </>
  );
};

export default ChristmasHeroDecor;

