import React from 'react';
import { motion } from 'motion/react';
import { BRAND_INFO } from '../config/platforms';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="py-12 sm:py-16 bg-[#080808] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          {/* Left Editorial Identity Plate */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#00B8FF]">
                The Story & Identity
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white leading-[1.08] [text-wrap:balance]">
                ABOUT TIME WITH KP
              </h2>
            </div>

            {/* Minimalist Vinyl & Acoustic Editorial Composition */}
            <div className="rounded-2xl bg-[#151515] border border-white/10 p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-5">
                <div className="relative w-20 h-20 rounded-full overflow-hidden border border-white/15 shrink-0 bg-[#080808]">
                  <img
                    src={BRAND_INFO.artworkPath}
                    alt="TIME WITH KP official emblem"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-lg font-bold tracking-tight text-white">
                    {BRAND_INFO.fullName}
                  </p>
                  <p className="text-sm text-[#A1A1AA] mt-0.5">
                    Creative Lead · Lyrics, Tunes & Concepts
                  </p>
                </div>
              </div>

              {/* Acoustic Groove Visual Divider */}
              <svg
                viewBox="0 0 360 44"
                className="w-full h-11 text-white/25"
                fill="none"
                aria-hidden="true"
              >
                <line x1="0" y1="22" x2="360" y2="22" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
                {[
                  18, 28, 12, 34, 22, 38, 16, 30, 42, 24, 14, 36, 20, 40, 26, 15,
                  32, 22, 36, 18, 28, 12, 24, 16,
                ].map((height, idx) => {
                  const x = 14 + idx * 14;
                  const y = 22 - height / 2;
                  return (
                    <rect
                      key={idx}
                      x={x}
                      y={y}
                      width="3"
                      height={height}
                      rx="1.5"
                      fill={idx % 5 === 2 ? '#00B8FF' : 'currentColor'}
                      fillOpacity={idx % 5 === 2 ? '0.85' : '0.45'}
                    />
                  );
                })}
              </svg>

              <div className="pt-2 border-t border-white/10 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="block text-[#A1A1AA]">Brand Name</span>
                  <span className="mt-1 block font-medium text-white">{BRAND_INFO.name}</span>
                </div>
                <div>
                  <span className="block text-[#A1A1AA]">KP Meaning</span>
                  <span className="mt-1 block font-medium text-white">{BRAND_INFO.fullName}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Prose (Preserving Official Brand Description) */}
          <div className="lg:col-span-7 space-y-6 text-base sm:text-[1.0625rem] leading-[1.8] text-[#A1A1AA] max-w-[65ch]">
            <p className="text-xl sm:text-2xl font-display font-medium text-white leading-snug tracking-tight">
              Time with KP is where{' '}
              <span className="text-[#00B8FF]">emotions find their melody</span> and{' '}
              <span className="text-white">untold stories turn into songs</span>.
            </p>

            <p>
              Blending poetic lyrics, soulful melodies, and cinematic emotions, Time with KP
              creates music inspired by{' '}
              <span className="text-white font-medium">
                love, heartbreak, loneliness, memories
              </span>
              , and the many unspoken feelings of life. Every song is a journey through the
              heart—capturing moments that words alone cannot express.
            </p>

            <p>
              <span className="text-white font-medium">KP full form is Kaykobad Prodhan.</span>{' '}
              Led by Kaykobad Prodhan, Time with KP brings a unique musical vision to life
              through original lyrics, tunes, and concepts. From melancholic ballads to romantic
              melodies, each creation aims to connect with listeners on a deeply personal level.
            </p>

            <p className="text-white/90">
              For every heart that has{' '}
              <span className="text-[#00B8FF] font-medium">
                loved, lost, waited, or dreamed
              </span>
              —there is a song waiting for you here.
            </p>

            <div className="pt-6 border-t border-white/10">
              <p className="font-display text-lg sm:text-xl font-semibold tracking-tight text-white">
                Time with KP — Feel the Music. Live the Emotion.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
