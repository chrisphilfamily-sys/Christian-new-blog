import React, { useState } from 'react';
import { Cross, Mail, Check, Heart, ShieldCheck, BookOpen } from 'lucide-react';

interface FooterProps {
  onSelectCategory: (category: string) => void;
  onOpenWriterPortal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, onOpenWriterPortal }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer id="main-footer" className="bg-stone-900 text-stone-300 border-t border-amber-900/40 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-stone-800">
          
          {/* Brand & Statement of Faith */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-700 text-amber-100 flex items-center justify-center">
                <Cross className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="font-serif text-2xl font-bold text-amber-50">
                Grace <span className="text-amber-500 italic font-normal">&amp;</span> Truth
              </span>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed font-sans max-w-sm">
              Grace &amp; Truth is an orthodox Christian journal dedicated to exalting Jesus Christ through biblical devotionals, pastoral theology, and gospel-centered cultural reflection.
            </p>

            <div className="flex items-center gap-2 text-xs text-amber-400 font-medium">
              <ShieldCheck className="w-4 h-4 text-amber-500" />
              <span>Gospel-Centered • Biblically Grounded • Peer Reviewed</span>
            </div>
          </div>

          {/* Quick Categories */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-serif font-bold text-amber-100 text-sm">Journal Topics</h4>
            <ul className="space-y-2 text-xs font-medium text-stone-400">
              <li>
                <button onClick={() => onSelectCategory('Devotionals')} className="hover:text-amber-300 transition-colors">
                  Daily Devotionals
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Theology')} className="hover:text-amber-300 transition-colors">
                  Systematic &amp; Pastoral Theology
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Christian Living')} className="hover:text-amber-300 transition-colors">
                  Christian Living &amp; Work
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Apologetics')} className="hover:text-amber-300 transition-colors">
                  Apologetics &amp; Worldview
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Family & Youth')} className="hover:text-amber-300 transition-colors">
                  Family &amp; Youth Discipleship
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="md:col-span-4 space-y-3 bg-stone-950 p-5 rounded-2xl border border-stone-800">
            <h4 className="font-serif font-bold text-amber-100 text-sm flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-amber-500" />
              Morning Grace Daily Devotional
            </h4>
            <p className="text-xs text-stone-400 leading-relaxed">
              Receive a 3-minute scripture meditation and curated article in your inbox every morning.
            </p>

            {subscribed ? (
              <div className="p-3 bg-emerald-950 border border-emerald-800 rounded-xl text-xs text-emerald-200 flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Blessings! You are subscribed to Morning Grace.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  className="w-full text-xs p-2.5 bg-stone-900 border border-stone-700 rounded-xl text-stone-100 placeholder:text-stone-500 outline-none focus:border-amber-600"
                />
                <button
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold py-2 rounded-xl text-xs transition-colors"
                >
                  Subscribe to Daily Devotional
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Copyright & Links */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} Grace &amp; Truth Christian Journal. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button onClick={onOpenWriterPortal} className="hover:text-amber-300 transition-colors">
              Submit an Article
            </button>
            <span>•</span>
            <span>Soli Deo Gloria</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
