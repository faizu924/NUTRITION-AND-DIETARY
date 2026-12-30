import React, { useState } from "react";
import { FileText, FlipHorizontal2, Printer, RotateCcw, RotateCw, X, ZoomIn, ZoomOut } from "lucide-react";
const SCANS = [
	{
		id: "ng-xray",
		shortName: "Feeding Tube X-Ray",
		title: "Chest / Upper Abdo X-Ray (NG/NJ Tube)",
		modality: "X-Ray",
		viewLabel: "AP VIEW (FEEDING TUBE)",
		dateTime: "28 Dec 2026, 05:40 PM",
		doctor: "Dr. Anand V. (Radiology)",
		status: "Finalized",
		impression: "Radiopaque feeding tube tip coiled appropriately in the gastric fundus below the left hemidiaphragm; safe to initiate enteral nutrition."
	},
	{
		id: "gastric-usg",
		shortName: "Gastric / GI USG",
		title: "Abdominal & Gastric Antral Ultrasound",
		modality: "Ultrasound",
		viewLabel: "ULTRASOUND SECTOR",
		dateTime: "29 Dec 2026, 09:10 AM",
		doctor: "Dr. Kavitha R. (GI & Nutrition)",
		status: "Completed",
		impression: "Minimal gastric residual volume (< 50 ml); normal peristalsis; mild Grade-1 hepatic steatosis; no biliary obstruction."
	},
	{
		id: "l3-ct",
		shortName: "Abdo CT (L3 SMI)",
		title: "CT Abdomen – L3 Skeletal Muscle Index",
		modality: "DEXA / CT",
		viewLabel: "L3 AXIAL SLICE",
		dateTime: "27 Dec 2026, 02:20 PM",
		doctor: "Dr. Anand V. (Radiology)",
		status: "Finalized",
		impression: "L3 skeletal muscle index 41.2 cm²/m² indicating moderate sarcopenia; visceral fat area 112 cm²; high-protein supplementation advised."
	},
	{
		id: "dexa",
		shortName: "DEXA Body Comp",
		title: "DEXA Whole-Body Composition & BMD",
		modality: "DEXA / CT",
		viewLabel: "AP WHOLE BODY",
		dateTime: "26 Dec 2026, 11:15 AM",
		doctor: "Dr. Meenakshi S. (Clinical Nutrition)",
		status: "Finalized",
		impression: "Appendicular lean mass 18.4 kg; body fat 24.6%; lumbar spine T-score -1.4 (mild osteopenia) — Calcium & Vitamin D3 recommended."
	}
];
const ScanGraphic = ({ scanId, compact }) => {
	const strokeOpacity = compact ? .85 : .7;
	if (scanId === "ng-xray") {
		return <svg viewBox="0 0 220 180" className="w-full h-full">
        {/* Ribcage & Diaphragm */}
        <path d="M98 22 C66 26, 48 56, 48 96 Q74 88 106 96 Z" fill="#1e293b" stroke="#64748b" strokeWidth="1.2" opacity={strokeOpacity} />
        <path d="M122 22 C154 26, 172 56, 172 96 Q146 88 114 96 Z" fill="#1e293b" stroke="#64748b" strokeWidth="1.2" opacity={strokeOpacity} />
        {[
			40,
			56,
			72
		].map((y) => <g key={y} stroke="#475569" strokeWidth="1.1" fill="none">
            <path d={`M98 ${y} Q70 ${y - 4} 52 ${y + 6}`} />
            <path d={`M122 ${y} Q150 ${y - 4} 168 ${y + 6}`} />
          </g>)}
        {/* Stomach outline */}
        <path d="M120 100 C148 96, 166 122, 152 146 C138 162, 112 152, 114 132 Z" fill="#0f172a" stroke="#64748b" strokeWidth="1.4" strokeDasharray="3 2" />
        {/* Radiopaque NG/Feeding Tube */}
        <path d="M110 12 L110 104 C110 126, 134 142, 144 134" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="144" cy="134" r="3.5" fill="#10b981" />
      </svg>;
	}
	if (scanId === "gastric-usg") {
		return <svg viewBox="0 0 220 180" className="w-full h-full">
        <path d="M110 22 L42 152 Q110 172 178 152 Z" fill="#0f172a" stroke="#64748b" strokeWidth="1.5" />
        {/* Liver / Gastric antrum bullseye */}
        <ellipse cx="112" cy="108" rx="30" ry="18" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />
        <ellipse cx="112" cy="108" rx="18" ry="10" fill="#020617" stroke="#64748b" strokeWidth="1.2" />
        <path d="M76 74 Q110 66 144 74" stroke="#94a3b8" strokeWidth="1.5" fill="none" />
      </svg>;
	}
	if (scanId === "l3-ct") {
		return <svg viewBox="0 0 220 180" className="w-full h-full">
        {/* Abdominal wall & subcutaneous ring */}
        <ellipse cx="110" cy="92" rx="68" ry="54" fill="#1e293b" stroke="#cbd5e1" strokeWidth="3.5" />
        <ellipse cx="110" cy="92" rx="54" ry="42" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" opacity="0.85" />
        {/* L3 Vertebra */}
        <rect x="98" y="108" width="24" height="20" rx="6" fill="#e2e8f0" />
        {/* Bilateral Psoas Muscles */}
        <ellipse cx="80" cy="112" rx="12" ry="15" fill="#10b981" opacity="0.55" stroke="#34d399" strokeWidth="1.5" />
        <ellipse cx="140" cy="112" rx="12" ry="15" fill="#10b981" opacity="0.55" stroke="#34d399" strokeWidth="1.5" />
        {/* Bowel / Visceral region */}
        <circle cx="96" cy="74" r="10" fill="#334155" opacity="0.7" />
        <circle cx="124" cy="76" r="11" fill="#334155" opacity="0.7" />
      </svg>;
	}
	// DEXA Body Composition
	return <svg viewBox="0 0 220 180" className="w-full h-full">
      {/* Head */}
      <circle cx="110" cy="28" r="11" fill="#334155" stroke="#94a3b8" strokeWidth="1.5" />
      {/* Torso */}
      <rect x="90" y="44" width="40" height="54" rx="10" fill="#0d9488" opacity="0.45" stroke="#38bdf8" strokeWidth="1.5" />
      {/* Spine */}
      <line x1="110" y1="46" x2="110" y2="96" stroke="#e2e8f0" strokeWidth="2.5" strokeDasharray="3 2" />
      {/* Arms */}
      <line x1="88" y1="50" x2="72" y2="96" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
      <line x1="132" y1="50" x2="148" y2="96" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
      {/* Legs */}
      <line x1="98" y1="100" x2="94" y2="158" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" />
      <line x1="122" y1="100" x2="126" y2="158" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" />
    </svg>;
};
export const RadiologyModal = ({ patient, onClose }) => {
	const [selectedScanId, setSelectedScanId] = useState("ng-xray");
	const [filter, setFilter] = useState("All");
	const [angle, setAngle] = useState(0);
	const [zoom, setZoom] = useState(100);
	const [flipped, setFlipped] = useState(false);
	const activeScan = SCANS.find((s) => s.id === selectedScanId) ?? SCANS[0];
	const filteredReports = filter === "All" ? SCANS : SCANS.filter((s) => s.modality === filter);
	const handleReset = () => {
		setAngle(0);
		setZoom(100);
		setFlipped(false);
	};
	const rotateBy = (delta) => {
		setAngle((prev) => (prev + delta + 360) % 360);
	};
	return <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-3 sm:p-5">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-5xl flex flex-col max-h-[92vh] overflow-hidden">
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Radiology &amp; Imaging</h2>
              <p className="text-xs text-slate-500">
                {patient.name} • {patient.wardBed} • UHID: {patient.uhid}
              </p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1">
          {/* Left: Scan Viewer & Controls */}
          <div className="lg:col-span-6 space-y-3">
            {/* Dark Viewer Canvas */}
            <div className="relative rounded-2xl bg-[#030712] border border-slate-800 h-52 sm:h-64 overflow-hidden flex items-center justify-center select-none">
              <div className="absolute top-3 left-4 text-[11px] font-bold tracking-wider text-sky-400">
                {flipped ? "PA VIEW (BACK)" : activeScan.viewLabel}
              </div>
              <div className="absolute top-3 right-4 text-[11px] font-bold tracking-widest text-emerald-400">
                {flipped ? "L  R" : "R  L"}
              </div>

              <div className="w-56 h-48 transition-transform duration-200" style={{ transform: `rotate(${angle}deg) scale(${zoom / 100}) scaleX(${flipped ? -1 : 1})` }}>
                <ScanGraphic scanId={activeScan.id} />
              </div>

              <div className="absolute bottom-2.5 left-4 text-[11px] font-semibold text-slate-300">
                {activeScan.shortName}
              </div>
              <div className="absolute bottom-2.5 right-4 text-[11px] font-semibold text-slate-400">
                {angle}° • {flipped ? "Back" : "Front"} • {zoom}%
              </div>
            </div>

            {/* Viewer Controls */}
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button type="button" onClick={() => rotateBy(-45)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer">
                    <RotateCcw className="w-3.5 h-3.5" />
                    -45°
                  </button>
                  <button type="button" onClick={() => rotateBy(45)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer">
                    <RotateCw className="w-3.5 h-3.5" />
                    +45°
                  </button>
                  <button type="button" onClick={() => setFlipped((f) => !f)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer">
                    <FlipHorizontal2 className="w-3.5 h-3.5" />
                    {flipped ? "Back" : "Front"}
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button type="button" onClick={() => setZoom((z) => Math.max(60, z - 20))} title="Zoom Out" className="w-8 h-8 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-700 cursor-pointer">
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" onClick={() => setZoom((z) => Math.min(180, z + 20))} title="Zoom In" className="w-8 h-8 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-700 cursor-pointer">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" onClick={handleReset} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold cursor-pointer">
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <span className="font-semibold text-slate-600 whitespace-nowrap">360° Angle:</span>
                <input type="range" min={0} max={360} value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="flex-1 accent-sky-500 cursor-pointer" />
                <span className="font-bold text-slate-800 w-9 text-right">{angle}°</span>
              </div>
            </div>

            {/* Sample Report Scans Thumbnails */}
            <div>
              <div className="text-[11px] font-extrabold tracking-wider text-slate-500 uppercase mb-2">
                Sample Report Scans ({SCANS.length})
              </div>
              <div className="grid grid-cols-4 gap-2">
                {SCANS.map((s) => {
		const isSel = s.id === activeScan.id;
		return <button key={s.id} type="button" onClick={() => setSelectedScanId(s.id)} className={`p-1.5 rounded-xl border text-center transition-all cursor-pointer ${isSel ? "border-sky-400 bg-sky-50/70 ring-2 ring-sky-200" : "border-slate-200 bg-white hover:border-slate-300"}`}>
                      <div className="h-14 rounded-lg bg-[#030712] p-1 mb-1">
                        <ScanGraphic scanId={s.id} compact />
                      </div>
                      <div className="text-[10px] font-bold text-slate-800 truncate">
                        {s.shortName}
                      </div>
                    </button>;
	})}
              </div>
            </div>
          </div>

          {/* Right: Modality Filters & Report List */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {[
		"All",
		"X-Ray",
		"Ultrasound",
		"DEXA / CT"
	].map((tab) => <button key={tab} type="button" onClick={() => setFilter(tab)} className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors ${filter === tab ? "bg-sky-500 text-white shadow-xs" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
                  {tab}
                </button>)}
            </div>

            <div className="space-y-3 overflow-y-auto max-h-[395px] pr-1">
              {filteredReports.map((rep) => {
		const isSelected = rep.id === activeScan.id;
		return <button key={rep.id} type="button" onClick={() => setSelectedScanId(rep.id)} className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${isSelected ? "border-sky-400 bg-sky-50/20 ring-1 ring-sky-200" : "border-slate-200 bg-white hover:border-slate-300"}`}>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-sm font-extrabold text-slate-900">{rep.title}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {rep.dateTime} • {rep.doctor}
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold shrink-0">
                        {rep.status}
                      </span>
                    </div>
                    <div className="mt-2.5 p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700 leading-relaxed">
                      <strong className="text-slate-900">Impression:</strong> {rep.impression}
                    </div>
                  </button>;
	})}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-slate-100 bg-white flex items-center justify-end gap-2.5">
          <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer">
            <Printer className="w-3.5 h-3.5" />
            Print Report
          </button>
          <button type="button" onClick={onClose} className="px-5 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold shadow-xs cursor-pointer">
            Close
          </button>
        </div>
      </div>
    </div>;
};
