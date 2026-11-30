import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  ADDITIONAL_PLATFORMS,
  FEATURED_PLATFORMS,
  MusicPlatform,
} from '../config/platforms';
import { PlatformLogo } from './PlatformLogos';

const FeaturedPlatformCard: React.FC<{ platform: MusicPlatform; index: number }> = ({
  platform,
  index,
}) => {
  const isSpotify = platform.id === 'spotify';

  return (
    <motion.a
      href={platform.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col justify-between min-h-[290px] sm:min-h-[320px] p-8 sm:p-10 rounded-2xl bg-[#151515] border border-white/12 hover:border-white/30 transition-all duration-200 overflow-hidden"
    >
      {/* Selective subtle brand glow on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-15 group-hover:opacity-30 blur-3xl transition-opacity duration-300"
        style={{ backgroundColor: platform.accentColor }}
      />

      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="relative">
          {/* Animated acoustic ring behind featured platform logo */}
          <motion.span
            aria-hidden="true"
            animate={{ scale: [1, 1.24, 1], opacity: [0.32, 0, 0.32] }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              delay: index * 0.6,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute inset-0 rounded-xl border"
            style={{ borderColor: platform.accentColor }}
          />
          <motion.div
            animate={{ y: [0, -3, 0], scale: [1, 1.04, 1] }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              delay: index * 0.6,
              ease: 'easeInOut',
            }}
            whileHover={{ scale: 1.12, rotate: [0, -4, 4, 0] }}
            className="relative w-14 h-14 rounded-xl bg-[#080808] border border-white/10 flex items-center justify-center"
            style={{ color: platform.accentColor }}
          >
            <PlatformLogo id={platform.id} className="w-8 h-8" />
          </motion.div>
        </div>

        <span className="text-xs font-medium tracking-[0.12em] uppercase text-[#A1A1AA]">
          Featured Platform
        </span>
      </div>

      <div className="relative z-10 mt-8 space-y-3">
        <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
          {platform.name}
        </h3>
        <p className="text-sm sm:text-base text-[#A1A1AA] max-w-md leading-relaxed">
          {platform.description}
        </p>
      </div>

      <div className="relative z-10 mt-8 pt-6 border-t border-white/10 flex items-center justify-between gap-4">
        <span
          className={`inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg text-xs sm:text-sm font-bold tracking-[0.08em] uppercase whitespace-nowrap transition-transform duration-200 group-hover:translate-x-0.5 ${
            isSpotify
              ? 'bg-[#1DB954] text-[#080808]'
              : 'bg-[#FF0033] text-white'
          }`}
        >
          <span>{platform.ctaLabel}</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </span>
      </div>
    </motion.a>
  );
};

const AdditionalPlatformCard: React.FC<{ platform: MusicPlatform; index: number }> = ({
  platform,
  index,
}) => {
  return (
    <motion.a
      href={platform.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col justify-between min-h-[205px] p-6 rounded-xl bg-[#151515] border border-white/10 hover:border-white/25 transition-all duration-200 hover:-translate-y-0.5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="relative">
          <motion.span
            aria-hidden="true"
            animate={{ scale: [1, 1.2, 1], opacity: [0.24, 0, 0.24] }}
            transition={{
              duration: 3.4,
              repeat: Infinity,
              delay: index * 0.45,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute inset-0 rounded-lg border"
            style={{ borderColor: platform.accentColor }}
          />
          <motion.div
            animate={{ y: [0, -2.5, 0], scale: [1, 1.05, 1] }}
            transition={{
              duration: 3.4,
              repeat: Infinity,
              delay: index * 0.45,
              ease: 'easeInOut',
            }}
            whileHover={{ scale: 1.14, rotate: [0, -6, 6, 0] }}
            className="relative w-11 h-11 rounded-lg bg-[#080808] border border-white/10 flex items-center justify-center"
            style={{ color: platform.accentColor }}
          >
            <PlatformLogo id={platform.id} className="w-6 h-6" />
          </motion.div>
        </div>

        <ArrowUpRight
          className="w-4 h-4 text-[#A1A1AA] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
          aria-hidden="true"
        />
      </div>

      <div className="mt-5 space-y-1.5">
        <h3 className="font-display text-lg font-semibold tracking-tight text-white">
          {platform.name}
        </h3>
        <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
          {platform.description}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
        <span className="text-xs font-semibold tracking-[0.08em] uppercase text-white group-hover:text-[#00B8FF] transition-colors">
          {platform.ctaLabel}
        </span>
      </div>
    </motion.a>
  );
};

export const PlatformsSection: React.FC = () => {
  return (
    <section
      id="music-platforms"
      className="py-12 sm:py-16 bg-[#080808] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl space-y-3"
        >
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#00B8FF]">
            Official Distribution
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.06] [text-wrap:balance]">
            DISCOVER OUR MUSIC
          </h2>
          <p className="font-display text-xl sm:text-2xl font-medium text-white/90 tracking-tight">
            Listen to Time with KP on Your Favourite Platforms.
          </p>
          <p className="text-base text-[#A1A1AA] leading-relaxed max-w-2xl">
            Your favourite music, wherever you listen. Discover, stream, watch and follow Time
            with KP across leading music and social platforms.
          </p>
        </motion.div>

        {/* Featured Platforms: Spotify & YouTube (2x Visual Prominence) */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {FEATURED_PLATFORMS.map((platform, idx) => (
            <FeaturedPlatformCard key={platform.id} platform={platform} index={idx} />
          ))}
        </div>

        {/* Additional Platforms Grid (6 active platforms in balanced 3x2 grid) */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {ADDITIONAL_PLATFORMS.map((platform, idx) => (
            <AdditionalPlatformCard key={platform.id} platform={platform} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
