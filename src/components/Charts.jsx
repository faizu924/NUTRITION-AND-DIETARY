import React, { useState } from "react";
export const DonutChart = ({ segments, centerValue, centerLabel, size = 172, strokeWidth = 26 }) => {
	const [hoveredIdx, setHoveredIdx] = useState(null);
	const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;
	const radius = (size - strokeWidth) / 2;
	const circumference = 2 * Math.PI * radius;
	const computedSegments = segments.reduce((acc, seg) => {
		const prevEnd = acc.length > 0 ? acc[acc.length - 1].endFraction : 0;
		const fraction = seg.value / total;
		acc.push({
			...seg,
			dashLength: fraction * circumference,
			dashOffset: -prevEnd * circumference,
			endFraction: prevEnd + fraction
		});
		return acc;
	}, []);
	return <div className="relative inline-flex items-center justify-center shrink-0">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90 overflow-visible">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#f1f5f9" strokeWidth={strokeWidth} />
        {computedSegments.map((seg, idx) => {
		const isHovered = hoveredIdx === idx;
		const isDimmed = hoveredIdx !== null && !isHovered;
		return <circle key={seg.label} cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={seg.color} strokeWidth={isHovered ? strokeWidth + 5 : strokeWidth} strokeDasharray={`${seg.dashLength} ${circumference}`} strokeDashoffset={seg.dashOffset} opacity={isDimmed ? .45 : 1} className="transition-all duration-200 cursor-pointer" onMouseEnter={() => setHoveredIdx(idx)} onMouseLeave={() => setHoveredIdx(null)} />;
	})}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-3">
        <span className="text-lg font-extrabold text-slate-900 leading-tight">
          {hoveredIdx !== null ? segments[hoveredIdx].displayValue ?? `${segments[hoveredIdx].value}%` : centerValue}
        </span>
        <span className="text-[11px] font-semibold text-slate-500 mt-0.5 truncate max-w-[96px]">
          {hoveredIdx !== null ? segments[hoveredIdx].label : centerLabel}
        </span>
      </div>
      {hoveredIdx !== null && <div className="absolute -top-8 left-1/2 -translate-x-1/2 z-20 bg-slate-900 text-white text-[10.5px] font-semibold px-2.5 py-1 rounded-lg shadow-lg whitespace-nowrap pointer-events-none">
          {segments[hoveredIdx].label}: {segments[hoveredIdx].value}%
          {segments[hoveredIdx].displayValue ? ` (${segments[hoveredIdx].displayValue})` : ""}
        </div>}
    </div>;
};
export const ProgressRing = ({ value, total, size = 26 }) => {
	const strokeWidth = 3.5;
	const radius = (size - strokeWidth) / 2;
	const circumference = 2 * Math.PI * radius;
	const pct = Math.min(1, Math.max(0, value / (total || 1)));
	return <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#e2e8f0" strokeWidth={strokeWidth} />
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#059669" strokeWidth={strokeWidth} strokeLinecap="round" strokeDasharray={`${pct * circumference} ${circumference}`} />
    </svg>;
};
export const GroupedBarChart = ({ data, primaryLabel, secondaryLabel }) => {
	const [hovered, setHovered] = useState(null);
	const maxVal = Math.max(...data.flatMap((d) => [d.primary, d.secondary]), 4e3);
	const yTicks = [
		4e3,
		3e3,
		2e3,
		1e3,
		0
	];
	return <div className="w-full">
      <div className="flex items-center justify-center gap-5 mb-3 text-xs font-medium text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-emerald-400 inline-block" />
          {primaryLabel}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-sky-400 inline-block" />
          {secondaryLabel}
        </span>
      </div>
      <div className="flex gap-2 h-40">
        <div className="flex flex-col justify-between text-[11px] text-slate-400 font-medium py-0.5 text-right w-9 shrink-0">
          {yTicks.map((t) => <span key={t}>{t.toLocaleString()}</span>)}
        </div>
        <div className="flex-1 flex items-end justify-around border-b border-slate-200 pb-1 relative">
          {/* Dashed horizontal gridlines */}
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-1">
            {yTicks.slice(0, -1).map((t) => <div key={t} className="w-full border-t border-dashed border-slate-100" />)}
            <div />
          </div>

          {data.map((d, i) => {
		const pHeight = Math.round(d.primary / maxVal * 100);
		const sHeight = Math.round(d.secondary / maxVal * 100);
		const isHovered = hovered === i;
		const isDimmed = hovered !== null && !isHovered;
		return <div key={d.label} className={`flex flex-col items-center h-full justify-end flex-1 relative cursor-pointer rounded-lg transition-opacity duration-150 ${isHovered ? "bg-slate-50/80" : ""} ${isDimmed ? "opacity-50" : "opacity-100"}`} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}>
                {isHovered && <div className="absolute -top-11 z-20 bg-slate-900 text-white text-[10px] px-2.5 py-1.5 rounded-lg shadow-lg whitespace-nowrap pointer-events-none leading-tight">
                    <div className="font-bold text-slate-200 mb-0.5">{d.label} 2026</div>
                    <div>{primaryLabel}: <strong className="text-emerald-400">{d.primary.toLocaleString()} kg</strong></div>
                    <div>{secondaryLabel}: <strong className="text-sky-400">{d.secondary.toLocaleString()} kg</strong></div>
                  </div>}
                <div className="flex items-end gap-1 h-[88%] w-full justify-center z-10">
                  <div className={`w-3.5 sm:w-4 rounded-t-md transition-all duration-200 ${isHovered ? "bg-emerald-500 shadow-sm" : "bg-emerald-400"}`} style={{ height: `${pHeight}%` }} />
                  <div className={`w-3.5 sm:w-4 rounded-t-md transition-all duration-200 ${isHovered ? "bg-sky-500 shadow-sm" : "bg-sky-400"}`} style={{ height: `${sHeight}%` }} />
                </div>
              </div>;
	})}
        </div>
      </div>
      <div className="flex pl-11 justify-around mt-1.5 text-xs font-medium text-slate-500">
        {data.map((d) => <span key={d.label}>{d.label}</span>)}
      </div>
    </div>;
};
export const SingleBarChart = ({ data, maxVal = 40 }) => {
	const [hovered, setHovered] = useState(null);
	const yTicks = [
		maxVal,
		Math.round(maxVal * .75),
		Math.round(maxVal * .5),
		Math.round(maxVal * .25),
		0
	];
	const total = data.reduce((s, d) => s + d.value, 0) || 1;
	return <div className="w-full">
      <div className="flex gap-2 h-44">
        <div className="flex flex-col justify-between text-xs text-slate-500 font-medium py-1 text-right w-7 shrink-0">
          {yTicks.map((t) => <span key={t}>{t}</span>)}
        </div>
        <div className="flex-1 flex items-end justify-around border-b border-slate-200 pb-1 relative">
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-1">
            {yTicks.slice(0, -1).map((t) => <div key={t} className="w-full border-t border-dashed border-slate-100" />)}
            <div />
          </div>
          {data.map((d, i) => {
		const pct = Math.min(100, Math.round(d.value / maxVal * 100));
		const sharePct = Math.round(d.value / total * 100);
		const isHovered = hovered === i;
		const isDimmed = hovered !== null && !isHovered;
		return <div key={d.label} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)} className={`flex flex-col items-center justify-end h-full flex-1 relative cursor-pointer transition-opacity duration-150 ${isDimmed ? "opacity-50" : "opacity-100"}`}>
                {isHovered && <div className="absolute -top-7 z-20 bg-slate-900 text-white text-[10.5px] font-semibold px-2.5 py-1 rounded-lg shadow-lg whitespace-nowrap pointer-events-none">
                    {d.label}: {d.value} pts ({sharePct}%)
                  </div>}
                <span className="text-xs font-bold text-slate-800 mb-1.5 z-10">{d.value}</span>
                <div className="w-full flex justify-center items-end h-[78%] z-10">
                  <div className={`w-10 sm:w-12 rounded-t-lg transition-all duration-200 ${isHovered ? "scale-y-105 shadow-md" : ""}`} style={{
			height: `${pct}%`,
			backgroundColor: d.color,
			transformOrigin: "bottom"
		}} />
                </div>
              </div>;
	})}
        </div>
      </div>
      <div className="flex pl-9 justify-around mt-2 text-xs font-medium text-slate-600 text-center">
        {data.map((d) => <span key={d.label} className="flex-1 px-1 leading-tight">
            {d.label}
          </span>)}
      </div>
    </div>;
};
export const AreaTrendChart = ({ data, minVal, maxVal, yLabels, badgeText }) => {
	const [hoveredIdx, setHoveredIdx] = useState(null);
	const width = 340;
	const height = 130;
	const padX = 14;
	const padY = 18;
	const usableW = width - padX * 2;
	const usableH = height - padY * 2;
	const coords = data.map((d, i) => {
		const x = padX + i / Math.max(1, data.length - 1) * usableW;
		const norm = (d.value - minVal) / Math.max(1, maxVal - minVal);
		const y = padY + (1 - norm) * usableH;
		return {
			x,
			y,
			...d
		};
	});
	const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`).join(" ");
	const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${height - 8} L ${coords[0].x} ${height - 8} Z`;
	const activePoint = hoveredIdx !== null ? coords[hoveredIdx] : coords[coords.length - 1];
	const activeBadge = hoveredIdx !== null ? `${activePoint.label}: ${activePoint.value.toLocaleString()}` : badgeText;
	return <div className="w-full">
      <div className="flex gap-2 items-stretch">
        <div className="flex flex-col justify-between text-[11px] text-slate-500 font-medium py-1 text-right w-11 shrink-0">
          {yLabels.map((l) => <span key={l}>{l}</span>)}
        </div>
        <div className="flex-1 relative">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-36 overflow-visible">
            <defs>
              <linearGradient id="emeraldAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#34d399" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            {/* Dashed horizontal gridlines */}
            {[
		24,
		54,
		84,
		114
	].map((gy) => <line key={gy} x1={padX} y1={gy} x2={width - padX} y2={gy} stroke="#f1f5f9" strokeDasharray="3 3" strokeWidth="1" />)}
            <path d={areaPath} fill="url(#emeraldAreaGrad)" />
            <path d={linePath} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

            {/* Vertical crosshair on hover */}
            {hoveredIdx !== null && <line x1={activePoint.x} y1={padY} x2={activePoint.x} y2={height - 8} stroke="#059669" strokeDasharray="3 3" strokeWidth="1.2" opacity="0.6" />}

            {coords.map((c, idx) => {
		const isHovered = hoveredIdx === idx;
		return <g key={c.label} className="cursor-pointer" onMouseEnter={() => setHoveredIdx(idx)} onMouseLeave={() => setHoveredIdx(null)}>
                  <circle cx={c.x} cy={c.y} r="14" fill="transparent" />
                  <circle cx={c.x} cy={c.y} r={isHovered ? "5.5" : "3.5"} fill={isHovered ? "#059669" : "#ffffff"} stroke="#059669" strokeWidth="2.2" className="transition-all duration-150" />
                </g>;
	})}

            {/* Dynamic / Peak badge */}
            <g transform={`translate(${Math.min(width - 96, Math.max(4, activePoint.x - 46))}, ${Math.max(0, activePoint.y - 34)})`} className="pointer-events-none transition-all duration-150">
              <rect width="92" height="22" rx="6" fill={hoveredIdx !== null ? "#334155" : "#10b981"} />
              <text x="46" y="14.5" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">
                {activeBadge}
              </text>
            </g>
          </svg>
        </div>
      </div>
      <div className="flex pl-13 justify-between text-[11px] font-medium text-slate-500 mt-1 px-1">
        {data.map((d, idx) => <span key={d.label} className={hoveredIdx === idx ? "text-emerald-700 font-bold" : ""}>
            {d.label}
          </span>)}
      </div>
    </div>;
};
