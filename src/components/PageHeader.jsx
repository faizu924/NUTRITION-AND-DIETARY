import React from "react";
import { ArrowLeft, ChevronDown, Plus } from "lucide-react";
const WARDS = [
	"All Wards",
	"ICU",
	"HDU",
	"CCU",
	"NICU",
	"General Ward",
	"Ward - 07"
];
export const PageHeader = ({ title, breadcrumb, selectedWard, onWardChange, ctaLabel, ctaIcon, onCtaClick, onBack, backLabel = "Back" }) => {
	return <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-3 mb-3 sm:mb-4">
      <div className="min-w-0">
        {onBack && <button type="button" onClick={onBack} className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-emerald-700 mb-0.5 cursor-pointer transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to {backLabel}</span>
          </button>}
        <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 leading-tight">{title}</h1>
        <p className="text-[11px] font-semibold text-blue-900/75 mt-0.5">{breadcrumb}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 w-full md:w-auto">

        {/* Ward Filter */}
        <div className="relative inline-flex items-center flex-1 sm:flex-initial min-w-[130px]">
          <select aria-label="Filter by Ward" value={selectedWard} onChange={(e) => onWardChange(e.target.value)} className="w-full sm:w-auto appearance-none pl-3.5 pr-8 py-2 rounded-xl bg-white border border-slate-200/90 shadow-xs text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 cursor-pointer">
            {WARDS.map((w) => <option key={w} value={w}>
                {w}
              </option>)}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 pointer-events-none" />
        </div>

        {/* Primary CTA */}
        <button type="button" onClick={onCtaClick} className="inline-flex items-center justify-center gap-1.5 flex-1 sm:flex-initial px-3.5 sm:px-4 py-2 rounded-xl bg-teal-600/90 hover:bg-teal-600 active:scale-[0.99] text-white text-xs font-bold shadow-xs transition-all cursor-pointer whitespace-nowrap">
          {ctaIcon ?? <Plus className="w-4 h-4 shrink-0" />}
          <span>{ctaLabel}</span>
        </button>
      </div>
    </div>;
};
