import React, { useState } from 'react';
import { DAILY_VERSE } from '../data/initialArticles';
import { BookMarked, Share2, Volume2, Check, Sparkles, Heart } from 'lucide-react';

export const VerseOfTheDay: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [blessedCount, setBlessedCount] = useState(148);
  const [hasBlessed, setHasBlessed] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(`"${DAILY_VERSE.verse}" — ${DAILY_VERSE.reference}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleBlessed = () => {
    if (!hasBlessed) {
      setBlessedCount(prev => prev + 1);
      setHasBlessed(true);
    } else {
      setBlessedCount(prev => prev - 1);
      setHasBlessed(false);
    }
  };

  const handlePlayAudio = () => {
    setIsPlayingAudio(true);
    setTimeout(() => setIsPlayingAudio(false), 4000);
  };

  return (
    <div id="verse-of-the-day-card" className="bg-gradient-to-br from-stone-900 via-stone-850 to-amber-950 text-stone-100 rounded-2xl p-6 md:p-8 shadow-xl border border-amber-900/40 relative overflow-hidden my-6">
      {/* Background Decorative Accent */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-amber-700/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-900/60 text-amber-300 border border-amber-700/50">
              <Sparkles className="w-3.5 h-3.5" />
              Verse of the Day
            </span>
            <span className="text-xs text-stone-400">• {DAILY_VERSE.theme}</span>
          </div>

          <blockquote className="font-serif text-xl md:text-2xl italic leading-relaxed text-amber-50">
            "{DAILY_VERSE.verse}"
          </blockquote>

          <p className="text-amber-400 font-semibold text-sm tracking-wide">
            — {DAILY_VERSE.reference} (NIV)
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto pt-2 md:pt-0 border-t md:border-t-0 border-stone-800">
          {/* Audio Listen Button */}
          <button
            id="verse-audio-btn"
            onClick={handlePlayAudio}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
              isPlayingAudio
                ? 'bg-amber-500 text-stone-950 font-bold animate-pulse'
                : 'bg-stone-800/80 hover:bg-stone-700 text-stone-200 border border-stone-700'
            }`}
          >
            <Volume2 className="w-4 h-4 text-amber-400" />
            <span>{isPlayingAudio ? 'Listening...' : 'Listen'}</span>
          </button>

          {/* Copy / Share Button */}
          <button
            id="verse-share-btn"
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-stone-800/80 hover:bg-stone-700 text-stone-200 border border-stone-700 transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4 text-amber-400" />}
            <span>{copied ? 'Copied!' : 'Share Verse'}</span>
          </button>

          {/* Amen / Blessed Button */}
          <button
            id="verse-blessed-btn"
            onClick={handleBlessed}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium transition-colors ${
              hasBlessed
                ? 'bg-amber-600 text-white font-bold'
                : 'bg-amber-950/80 hover:bg-amber-900 text-amber-200 border border-amber-800/60'
            }`}
          >
            <Heart className={`w-4 h-4 ${hasBlessed ? 'fill-current text-white' : 'text-amber-400'}`} />
            <span>Amen ({blessedCount})</span>
          </button>
        </div>
      </div>
    </div>
  );
};
