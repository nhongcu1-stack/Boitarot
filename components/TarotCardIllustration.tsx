import React from 'react';

export default function TarotCardIllustration() {
  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Floating animation wrapper */}
      <div className="animate-float">
        {/* Tarot card */}
        <div className="relative perspective-1000">
          <div className="relative w-[280px] h-[480px] mx-auto transform rotate-12 transition-transform duration-500 hover:rotate-0">
            {/* Card background with gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 rounded-2xl shadow-2xl shadow-purple-500/50 border border-purple-400/30">
              {/* Moon phases at top */}
              <div className="absolute top-8 left-1/2 transform -translate-x-1/2 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full border border-purple-300/50"></div>
                <div className="w-4 h-4 rounded-full bg-gradient-to-r from-purple-300 to-purple-200"></div>
                <div className="w-3 h-3 rounded-full border border-purple-300/50"></div>
              </div>

              {/* Central sun/moon face */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="relative w-32 h-32">
                  {/* Sun rays */}
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                    {[...Array(12)].map((_, i) => {
                      const angle = (i * 30 * Math.PI) / 180;
                      const x1 = 50 + Math.cos(angle) * 35;
                      const y1 = 50 + Math.sin(angle) * 35;
                      const x2 = 50 + Math.cos(angle) * 45;
                      const y2 = 50 + Math.sin(angle) * 45;
                      return (
                        <line
                          key={i}
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke="rgba(255, 255, 255, 0.3)"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      );
                    })}
                  </svg>

                  {/* Moon/Sun face circle */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-200/20 to-purple-300/20 border border-purple-300/40 flex items-center justify-center">
                      {/* Simple face */}
                      <div className="relative w-full h-full flex items-center justify-center">
                        {/* Eyes */}
                        <div className="absolute top-8 left-6">
                          <div className="w-2 h-3 bg-purple-300/60 rounded-full"></div>
                        </div>
                        <div className="absolute top-8 right-6">
                          <div className="w-2 h-3 bg-purple-300/60 rounded-full"></div>
                        </div>
                        {/* Nose */}
                        <div className="absolute top-11 left-1/2 transform -translate-x-1/2">
                          <div className="w-1 h-3 bg-purple-300/40 rounded-full"></div>
                        </div>
                        {/* Smile */}
                        <svg className="absolute bottom-6 left-1/2 transform -translate-x-1/2" width="30" height="15" viewBox="0 0 30 15">
                          <path
                            d="M 5 5 Q 15 12 25 5"
                            stroke="rgba(216, 180, 254, 0.6)"
                            strokeWidth="2"
                            fill="none"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative stars around the card */}
              <div className="absolute top-16 left-8">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L13.5 9.5L21 11L13.5 12.5L12 20L10.5 12.5L3 11L10.5 9.5L12 2Z" fill="rgba(216, 180, 254, 0.4)" />
                </svg>
              </div>
              <div className="absolute top-24 right-8">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L13.5 9.5L21 11L13.5 12.5L12 20L10.5 12.5L3 11L10.5 9.5L12 2Z" fill="rgba(216, 180, 254, 0.4)" />
                </svg>
              </div>
              <div className="absolute bottom-32 left-10">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L13.5 9.5L21 11L13.5 12.5L12 20L10.5 12.5L3 11L10.5 9.5L12 2Z" fill="rgba(216, 180, 254, 0.4)" />
                </svg>
              </div>
              <div className="absolute bottom-24 right-12">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L13.5 9.5L21 11L13.5 12.5L12 20L10.5 12.5L3 11L10.5 9.5L12 2Z" fill="rgba(216, 180, 254, 0.4)" />
                </svg>
              </div>

              {/* Moon phases at bottom */}
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full border border-purple-300/50"></div>
                <div className="w-4 h-4 rounded-full bg-gradient-to-r from-purple-300 to-purple-200"></div>
                <div className="w-3 h-3 rounded-full border border-purple-300/50"></div>
              </div>

              {/* Mystical lines pattern */}
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 280 480">
                  <line x1="140" y1="40" x2="140" y2="80" stroke="white" strokeWidth="1" />
                  <line x1="140" y1="400" x2="140" y2="440" stroke="white" strokeWidth="1" />
                </svg>
              </div>
            </div>

            {/* Card glow effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-purple-500/20 to-transparent rounded-2xl blur-xl"></div>
          </div>
        </div>
      </div>

      {/* Add floating animation */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
