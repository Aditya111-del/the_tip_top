import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

// Target: January 1, 2027 at 12:00:00 AM local time
const NEW_YEAR_2027_MS = new Date(2027, 0, 1, 0, 0, 0, 0).getTime();

interface TimeRemaining {
  totalMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeRemaining(nowMs: number): TimeRemaining {
  const totalMs = Math.max(0, NEW_YEAR_2027_MS - nowMs);
  const totalSeconds = Math.floor(totalMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { totalMs, days, hours, minutes, seconds };
}

const pad2 = (n: number) => String(n).padStart(2, '0');

const SPARKLES = [
  { left: '8%', top: '22%', delay: '0s', size: 'h-1.5 w-1.5' },
  { left: '18%', top: '76%', delay: '0.6s', size: 'h-1 w-1' },
  { left: '34%', top: '18%', delay: '1.1s', size: 'h-1.5 w-1.5' },
  { left: '52%', top: '82%', delay: '0.4s', size: 'h-1 w-1' },
  { left: '68%', top: '20%', delay: '0.9s', size: 'h-1.5 w-1.5' },
  { left: '84%', top: '72%', delay: '0.3s', size: 'h-1 w-1' },
  { left: '93%', top: '28%', delay: '1.4s', size: 'h-1.5 w-1.5' },
];

export const NewYearCountdownBanner: React.FC = () => {
  const [remaining, setRemaining] = useState<TimeRemaining>(() => getTimeRemaining(Date.now()));

  useEffect(() => {
    const tick = () => setRemaining(getTimeRemaining(Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const isNewYear = remaining.totalMs <= 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-3 sm:pt-4">
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#160A0D] via-[#2A0F16] to-[#160B0F] border border-[#D4AF37]/35 shadow-[0_18px_45px_-15px_rgba(38,10,16,0.55)] px-4 py-4 sm:px-7 sm:py-5 text-white">
        {/* Ambient Luxury Gold & Ruby Glows */}
        <div className="pointer-events-none absolute -top-16 left-1/4 h-44 w-44 rounded-full bg-[#D4AF37]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 right-1/5 h-44 w-44 rounded-full bg-[#D8271E]/25 blur-3xl" />

        {/* Subtle Twinkling Starlight Particles */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {SPARKLES.map((s, idx) => (
            <span
              key={idx}
              className={`christmas-twinkle absolute rounded-full bg-[#F6DC88] ${s.size}`}
              style={
                {
                  left: s.left,
                  top: s.top,
                  '--twinkle-delay': s.delay,
                  '--twinkle-duration': '2.4s',
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {isNewYear ? (
          /* =====================================================
             CELEBRATION STATE: 2027 HAPPY NEW YEAR
             ===================================================== */
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-4 text-center lg:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5">
              <div className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFF3C4] via-[#F0C85A] to-[#C28D20] px-4 py-2 shadow-lg shadow-[#D4AF37]/25">
                <span className="text-2xl sm:text-3xl font-black tracking-tight text-[#1E0B10] tabular-nums">
                  2027
                </span>
              </div>
              <div>
                <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#F5D67B]">
                  <span>✨ Happy New Year ✨</span>
                </div>
                <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-white">
                  2027 Happy New Year from The Tip Top!
                </h2>
                <p className="text-xs sm:text-sm text-neutral-300">
                  Wishing you a delicious year ahead — <span className="text-[#F5D67B] font-semibold">₹1,000 OFF</span> at The Tip Top Homes is now live!
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
              <Link
                to="/customer/menu"
                className="px-4 py-2 rounded-full bg-gradient-to-r from-[#F4D06F] to-[#D4A12A] text-[#1D0B0F] text-xs font-extrabold hover:brightness-105 transition-all shadow-md"
              >
                Order Feast →
              </Link>
              <a
                href="https://orchids-f.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full border border-[#F5D67B]/45 bg-white/5 text-[#FFF3C4] text-xs font-bold hover:bg-white/10 transition-all"
              >
                Claim ₹1,000 PG Offer →
              </a>
            </div>
          </div>
        ) : (
          /* =====================================================
             COUNTDOWN STATE: UNTIL JAN 1, 2027 12:00 AM
             ===================================================== */
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-4">
            {/* Left Copy */}
            <div className="text-center lg:text-left space-y-1">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/8 border border-[#D4AF37]/30 px-3 py-0.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#F5D67B]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F5D67B] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F5D67B]" />
                </span>
                Countdown to 2027
              </div>

              <h2 className="text-base sm:text-xl font-extrabold tracking-tight text-white">
                New Year Celebration Starts at{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFF4CC] via-[#F5D061] to-[#D49B27]">
                  12:00 AM, 1st Jan
                </span>
              </h2>
              <p className="text-[11px] sm:text-xs text-neutral-300/90">
                Celebrate with fresh food &amp; unlock{' '}
                <span className="text-[#F5D67B] font-semibold">₹1,000 OFF</span> at The Tip Top Homes.
              </p>
            </div>

            {/* Right Digit Tiles */}
            <div className="grid grid-cols-4 gap-2 sm:gap-3 w-full max-w-md lg:w-auto shrink-0">
              {[
                { label: 'Days', value: pad2(remaining.days) },
                { label: 'Hours', value: pad2(remaining.hours) },
                { label: 'Mins', value: pad2(remaining.minutes) },
                { label: 'Secs', value: pad2(remaining.seconds) },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="relative flex flex-col items-center justify-center rounded-xl sm:rounded-2xl bg-white/[0.06] backdrop-blur-md border border-[#D4AF37]/25 px-2.5 py-2 sm:px-4 sm:py-2.5 min-w-[64px] sm:min-w-[78px] shadow-inner"
                >
                  <div className="pointer-events-none absolute inset-x-2 top-1/2 h-px bg-white/[0.07]" />
                  <span className="relative text-xl sm:text-3xl font-black tracking-tight tabular-nums text-transparent bg-clip-text bg-gradient-to-b from-[#FFF9E2] via-[#F6D575] to-[#C89322]">
                    {unit.value}
                  </span>
                  <span className="relative mt-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-300/80">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewYearCountdownBanner;

