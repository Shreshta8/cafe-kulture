import React from 'react';

export const AmbientFloatingBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Warm Aged Paper Texture Grain Base */}
      <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#5C3D2E_1px,transparent_1px)] [background-size:20px_20px]" />

      {/* Seamless Café Wallpaper SVG Pattern Overlay Matching Reference Image */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.18] text-[#5C3D2E] mix-blend-multiply">
        <defs>
          <pattern
            id="cafeWallpaperPattern"
            x="0"
            y="0"
            width="280"
            height="420"
            patternUnits="userSpaceOnUse"
          >
            {/* ROW 1 */}
            {/* 1. Steaming Coffee Cup (Top Left) */}
            <g transform="translate(25, 20)">
              <path d="M 4 27 C 4 30, 32 30, 32 27" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 7 14 L 7 23 C 7 27, 11 29, 18 29 C 25 29, 29 27, 29 23 L 29 14 Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <ellipse cx="18" cy="14" rx="11" ry="2.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <path d="M 29 16 C 34 16, 34 24, 29 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <ellipse cx="18" cy="14.5" rx="9" ry="1.8" fill="currentColor" opacity="0.3" />
              <path d="M 14 10 C 12.5 7.5, 15.5 5.5, 14 2" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M 22 10 C 20.5 7.5, 23.5 5.5, 22 2" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </g>

            {/* 2. Trio of Coffee Beans */}
            <g transform="translate(125, 18)">
              <g transform="translate(0, 4) rotate(-28)">
                <ellipse cx="8" cy="5" rx="7" ry="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M 2 5 C 6 2, 10 8, 14 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </g>
              <g transform="translate(14, 0) rotate(22)">
                <ellipse cx="8" cy="5" rx="7" ry="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M 2 5 C 6 2, 10 8, 14 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </g>
              <g transform="translate(8, 14) rotate(45)">
                <ellipse cx="8" cy="5" rx="6.5" ry="3.8" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <path d="M 2 5 C 6 2, 10 8, 14 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </g>
            </g>

            {/* 3. Steaming Cappuccino Cup */}
            <g transform="translate(215, 20)">
              <path d="M 4 27 C 4 30, 32 30, 32 27" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 7 14 L 7 23 C 7 27, 11 29, 18 29 C 25 29, 29 27, 29 23 L 29 14 Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <ellipse cx="18" cy="14" rx="11" ry="2.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <path d="M 29 16 C 34 16, 34 24, 29 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <ellipse cx="18" cy="14.5" rx="9" ry="1.8" fill="currentColor" opacity="0.3" />
              <path d="M 18 10 C 16.5 7.5, 19.5 5.5, 18 2" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </g>

            {/* ROW 2 */}
            {/* 4. To-Go Paper Cup "CAFÉ" */}
            <g transform="translate(68, 80)">
              <path d="M 6 10 L 9 31 C 9.5 33, 22.5 33, 23 31 L 26 10 Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M 4 10 L 4 7 C 4 5.5, 28 5.5, 28 7 L 28 10 Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M 10 5.5 L 22 5.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <rect x="7.5" y="16" width="17" height="8" fill="none" stroke="currentColor" strokeWidth="1.1" />
              <text x="16" y="22" textAnchor="middle" fill="currentColor" fontSize="4.8" fontFamily="sans-serif" fontWeight="bold" letterSpacing="0.6">CAFÉ</text>
            </g>

            {/* 5. Flaky Croissant */}
            <g transform="translate(162, 85)">
              <path d="M 4 20 C 6 10, 16 4, 25 4 C 34 4, 42 10, 44 20 C 35 24, 25 24, 4 20 Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 13 18 C 15 12, 19 8, 25 8 C 31 8, 35 12, 37 18" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              <path d="M 19 18 C 20 14, 22 11, 25 11 C 28 11, 30 14, 31 18" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
            </g>

            {/* ROW 3 */}
            {/* 6. Coffee Beans Pair */}
            <g transform="translate(28, 150)">
              <g transform="translate(0, 0) rotate(-15)">
                <ellipse cx="8" cy="5" rx="7.5" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M 2 5 C 6 2, 10 8, 14 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </g>
              <g transform="translate(14, 6) rotate(35)">
                <ellipse cx="8" cy="5" rx="7.5" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M 2 5 C 6 2, 10 8, 14 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </g>
            </g>

            {/* 7. Steaming Cup with Heart Latte Art */}
            <g transform="translate(125, 148)">
              <ellipse cx="18" cy="22" rx="16" ry="5.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <ellipse cx="18" cy="14" rx="13" ry="7.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="M 31 14 C 36 14, 36 21, 31 21" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <ellipse cx="18" cy="14" rx="11" ry="6" fill="currentColor" opacity="0.3" />
              <path d="M 18 17 C 14 14, 13 11, 16 9.5 C 18 11, 18 12.5, 18 17 Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <path d="M 18 17 C 22 14, 23 11, 20 9.5 C 18 11, 18 12.5, 18 17 Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
            </g>

            {/* 8. Steaming Cup */}
            <g transform="translate(215, 150)">
              <path d="M 4 27 C 4 30, 32 30, 32 27" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 7 14 L 7 23 C 7 27, 11 29, 18 29 C 25 29, 29 27, 29 23 L 29 14 Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <ellipse cx="18" cy="14" rx="11" ry="2.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <path d="M 29 16 C 34 16, 34 24, 29 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <ellipse cx="18" cy="14.5" rx="9" ry="1.8" fill="currentColor" opacity="0.3" />
              <path d="M 14 10 C 12.5 7.5, 15.5 5.5, 14 2" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M 22 10 C 20.5 7.5, 23.5 5.5, 22 2" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </g>

            {/* ROW 4 */}
            {/* 9. Flaky Croissant */}
            <g transform="translate(62, 215)">
              <path d="M 4 20 C 6 10, 16 4, 25 4 C 34 4, 42 10, 44 20 C 35 24, 25 24, 4 20 Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 13 18 C 15 12, 19 8, 25 8 C 31 8, 35 12, 37 18" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              <path d="M 19 18 C 20 14, 22 11, 25 11 C 28 11, 30 14, 31 18" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
            </g>

            {/* 10. To-Go Paper Cup "COFFEE" */}
            <g transform="translate(165, 210)">
              <path d="M 6 10 L 9 31 C 9.5 33, 22.5 33, 23 31 L 26 10 Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M 4 10 L 4 7 C 4 5.5, 28 5.5, 28 7 L 28 10 Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M 10 5.5 L 22 5.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <rect x="7.5" y="16" width="17" height="8" fill="none" stroke="currentColor" strokeWidth="1.1" />
              <text x="16" y="22" textAnchor="middle" fill="currentColor" fontSize="4.2" fontFamily="sans-serif" fontWeight="bold" letterSpacing="0.4">COFFEE</text>
            </g>

            {/* ROW 5 */}
            {/* 11. Steaming Cup */}
            <g transform="translate(25, 280)">
              <path d="M 4 27 C 4 30, 32 30, 32 27" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M 7 14 L 7 23 C 7 27, 11 29, 18 29 C 25 29, 29 27, 29 23 L 29 14 Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <ellipse cx="18" cy="14" rx="11" ry="2.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <path d="M 29 16 C 34 16, 34 24, 29 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <ellipse cx="18" cy="14.5" rx="9" ry="1.8" fill="currentColor" opacity="0.3" />
              <path d="M 14 10 C 12.5 7.5, 15.5 5.5, 14 2" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M 22 10 C 20.5 7.5, 23.5 5.5, 22 2" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </g>

            {/* 12. To-Go Paper Cup "CAFÉ" */}
            <g transform="translate(122, 278)">
              <path d="M 6 10 L 9 31 C 9.5 33, 22.5 33, 23 31 L 26 10 Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M 4 10 L 4 7 C 4 5.5, 28 5.5, 28 7 L 28 10 Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <path d="M 10 5.5 L 22 5.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <rect x="7.5" y="16" width="17" height="8" fill="none" stroke="currentColor" strokeWidth="1.1" />
              <text x="16" y="22" textAnchor="middle" fill="currentColor" fontSize="4.8" fontFamily="sans-serif" fontWeight="bold" letterSpacing="0.6">CAFÉ</text>
            </g>

            {/* 13. Coffee Beans Trio */}
            <g transform="translate(215, 280)">
              <g transform="translate(0, 4) rotate(-28)">
                <ellipse cx="8" cy="5" rx="7" ry="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M 2 5 C 6 2, 10 8, 14 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </g>
              <g transform="translate(14, 0) rotate(22)">
                <ellipse cx="8" cy="5" rx="7" ry="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M 2 5 C 6 2, 10 8, 14 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </g>
            </g>

            {/* ROW 6 */}
            {/* 14. Latte Art Cup on Saucer */}
            <g transform="translate(68, 345)">
              <ellipse cx="18" cy="22" rx="16" ry="5.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <ellipse cx="18" cy="14" rx="13" ry="7.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="M 31 14 C 36 14, 36 21, 31 21" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <ellipse cx="18" cy="14" rx="11" ry="6" fill="currentColor" opacity="0.3" />
              <path d="M 18 17 C 14 14, 13 11, 16 9.5 C 18 11, 18 12.5, 18 17 Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <path d="M 18 17 C 22 14, 23 11, 20 9.5 C 18 11, 18 12.5, 18 17 Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
            </g>

            {/* 15. Flaky Croissant */}
            <g transform="translate(162, 348)">
              <path d="M 4 20 C 6 10, 16 4, 25 4 C 34 4, 42 10, 44 20 C 35 24, 25 24, 4 20 Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 13 18 C 15 12, 19 8, 25 8 C 31 8, 35 12, 37 18" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              <path d="M 19 18 C 20 14, 22 11, 25 11 C 28 11, 30 14, 31 18" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cafeWallpaperPattern)" />
      </svg>

      {/* Floating Gentle Coffee Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-[#5C3D2E] opacity-30 blur-[0.6px] animate-dust-drift"
            style={{
              bottom: `${(i * 8) % 85}%`,
              left: `${(i * 7.5) % 90}%`,
              animationDuration: `${14 + (i % 4) * 3}s`,
              animationDelay: `${(i * 0.6) % 4}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};
