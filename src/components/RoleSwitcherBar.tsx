import React from 'react';
import { UserRole } from '../types';
import { BookOpen, PenTool, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface RoleSwitcherBarProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  pendingCount: number;
  revisionCount: number;
}

export const RoleSwitcherBar: React.FC<RoleSwitcherBarProps> = ({
  currentRole,
  onRoleChange,
  pendingCount,
  revisionCount,
}) => {
  return (
    <div id="role-switcher-bar" className="bg-slate-900 border-b border-slate-800 text-slate-100 text-xs sm:text-sm py-2 px-4 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
        {/* Left: Role Info & Concept Indicator */}
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 font-semibold text-amber-400 bg-amber-950/60 border border-amber-800/80 px-2.5 py-0.5 rounded-full text-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            UX Flow Prototype Mode
          </span>
          <span className="hidden sm:inline text-slate-400">
            Switch views to test the complete Reader → Writer → Admin approval workflow:
          </span>
        </div>

        {/* Right: Role Buttons */}
        <div className="flex items-center gap-1.5 bg-slate-800/80 p-1 rounded-lg border border-slate-700/60">
          {/* Reader Button */}
          <button
            id="role-btn-reader"
            onClick={() => onRoleChange('READER')}
            className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-all ${
              currentRole === 'READER'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>1. Reader</span>
          </button>

          {/* Guest Writer Button */}
          <button
            id="role-btn-writer"
            onClick={() => onRoleChange('GUEST_WRITER')}
            className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-all ${
              currentRole === 'GUEST_WRITER'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>2. Guest Writer</span>
            {revisionCount > 0 && (
              <span className="bg-indigo-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full animate-pulse">
                {revisionCount}
              </span>
            )}
          </button>

          {/* Administrator Button */}
          <button
            id="role-btn-admin"
            onClick={() => onRoleChange('ADMINISTRATOR')}
            className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-md font-medium transition-all ${
              currentRole === 'ADMINISTRATOR'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>3. Admin</span>
            {pendingCount > 0 && (
              <span className="bg-amber-500 text-slate-950 text-[10px] font-bold px-1.5 py-0.2 rounded-full animate-bounce">
                {pendingCount} review
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
