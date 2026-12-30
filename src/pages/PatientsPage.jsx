import React, { useState } from "react";
import { Activity, AlertTriangle, ChevronDown, ClipboardCheck, Search, ShieldAlert, Stethoscope, Syringe, Users } from "lucide-react";
import { KpiCard } from "../components/KpiCard";
import { PageHeader } from "../components/PageHeader";
const AVATAR_TONES = [
	"bg-sky-100 text-sky-700",
	"bg-emerald-100 text-emerald-700",
	"bg-amber-100 text-amber-700",
	"bg-purple-100 text-purple-700",
	"bg-rose-100 text-rose-700",
	"bg-teal-100 text-teal-700"
];
export const PatientsPage = ({ selectedWard, onWardChange, patients, dietPlans, onOpenAddPatient, onSelectPatient, onBack, backLabel }) => {
	const [search, setSearch] = useState("");
	const [riskFilter, setRiskFilter] = useState("All");
	const wardPatients = selectedWard === "All Wards" ? patients : patients.filter((p) => p.ward === selectedWard);
	const wardPlans = selectedWard === "All Wards" ? dietPlans : dietPlans.filter((d) => d.ward === selectedWard);
	const filtered = wardPatients.filter((p) => {
		const riskOk = riskFilter === "All" || p.nutritionRisk === riskFilter;
		const q = search.trim().toLowerCase();
		const searchOk = !q || p.name.toLowerCase().includes(q) || p.uhid.toLowerCase().includes(q) || p.diagnosis.toLowerCase().includes(q) || p.dietType.toLowerCase().includes(q) || p.wardBed.toLowerCase().includes(q);
		return riskOk && searchOk;
	});
	const activeCarePatients = filtered.filter((p) => p.nutritionRisk !== "Low");
	const completedPatients = filtered.filter((p) => p.nutritionRisk === "Low");
	const totalInpatients = wardPatients.length;
	const screenedCount = wardPatients.filter((p) => p.nrsScore > 0).length;
	const highRiskCount = wardPatients.filter((p) => p.nutritionRisk === "High").length;
	const enteralCount = wardPatients.filter((p) => p.feedingRoute === "Enteral (RT)").length;
	const allergyCount = wardPatients.filter((p) => p.allergies[0] !== "None").length;
	const pendingConsults = wardPlans.filter((d) => d.status === "Review").length;
	const riskPill = (risk) => {
		if (risk === "High") return "bg-rose-400/90 text-white";
		if (risk === "Moderate") return "bg-amber-300 text-amber-900";
		return "bg-emerald-400/90 text-white";
	};
	const getInitials = (name) => {
		const clean = name.replace(/^(Mr\.|Mrs\.|Ms\.|Dr\.|Baby)\s*/i, "").trim();
		const parts = clean.split(/\s+/);
		if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
		return clean.slice(0, 2).toUpperCase();
	};
	return <div>
      <PageHeader title="Patients — Nutritional Screening & Care" breadcrumb="Dietary & Nutrition > Patients" selectedWard={selectedWard} onWardChange={onWardChange} ctaLabel="Add Patient" onCtaClick={onOpenAddPatient} onBack={onBack} backLabel={backLabel} />

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-3">
        <KpiCard label="Total Inpatients" value={totalInpatients} icon={<Users className="w-5 h-5 text-sky-500" />} iconBg="bg-sky-50" />
        <KpiCard label="Screened (NRS-2002)" value={screenedCount} icon={<ClipboardCheck className="w-5 h-5 text-emerald-500" />} iconBg="bg-emerald-50" />
        <KpiCard label="High Nutrition Risk" value={highRiskCount} valueColor="text-rose-500" icon={<Activity className="w-5 h-5 text-rose-500" />} iconBg="bg-rose-50" />
        <KpiCard label="Enteral / RT Feed" value={enteralCount} icon={<Syringe className="w-5 h-5 text-indigo-500" />} iconBg="bg-indigo-50" />
        <KpiCard label="Food Allergy Alerts" value={allergyCount} icon={<ShieldAlert className="w-5 h-5 text-amber-500" />} iconBg="bg-amber-50" />
        <KpiCard label="Reviews Due" value={pendingConsults} icon={<Stethoscope className="w-5 h-5 text-teal-500" />} iconBg="bg-teal-50" />
      </div>

      {/* Top Search & Risk Dropdown Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 mb-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search patient by name, UHID, ward, or diet..." className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border border-slate-200/90 text-xs font-medium text-slate-800 shadow-xs focus:outline-none focus:ring-2 focus:ring-teal-500/30" />
        </div>

        <div className="relative inline-flex items-center shrink-0">
          <select aria-label="Filter by Nutrition Risk" value={riskFilter} onChange={(e) => setRiskFilter(e.target.value)} className="appearance-none w-full sm:w-44 pl-3.5 pr-8 py-2 rounded-xl bg-white border border-slate-200/90 shadow-xs text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500/30 cursor-pointer">
            <option value="All">All Risk ({wardPatients.length})</option>
            <option value="High">High Risk</option>
            <option value="Moderate">Moderate Risk</option>
            <option value="Low">Low / Stable</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 pointer-events-none" />
        </div>
      </div>

      {/* Active / Upcoming Nutrition Care Cards */}
      <div className="mb-5">
        <h2 className="text-base font-extrabold text-slate-800 mb-3">
          Active Nutrition Care ({activeCarePatients.length})
        </h2>

        {activeCarePatients.length === 0 ? <div className="bg-white rounded-2xl border border-slate-200/80 p-6 text-center text-xs text-slate-500">
            No active high/moderate risk patients match the current filter.
          </div> : <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3">
            {activeCarePatients.map((p, idx) => {
		const tone = AVATAR_TONES[idx % AVATAR_TONES.length];
		return <div key={p.id} className="flex flex-col items-center">
                  <button type="button" onClick={() => onSelectPatient(p.uhid)} className="relative w-full bg-white rounded-2xl border border-slate-200/80 hover:border-teal-300 hover:shadow-md shadow-[0_2px_8px_rgba(15,23,42,0.03)] pt-4 pb-3 px-2.5 flex flex-col items-center text-center transition-all cursor-pointer group flex-1">
                    {/* Top Risk Badge */}
                    <span className={`-top-2.5 absolute px-3 py-0.5 rounded-full text-[10px] font-bold shadow-xs ${riskPill(p.nutritionRisk)}`}>
                      {p.nutritionRisk}
                    </span>

                    {/* Circular Avatar */}
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center text-base font-extrabold mb-2 mt-1 border-2 border-white shadow-xs ${tone}`}>
                      {getInitials(p.name)}
                    </div>

                    {/* Patient Name */}
                    <div className="text-xs font-extrabold text-slate-800 group-hover:text-teal-700 leading-tight line-clamp-1">
                      {p.name}
                    </div>

                    {/* Diet Type */}
                    <div className="text-[11px] font-semibold text-slate-600 mt-0.5 line-clamp-1">
                      {p.dietType}
                    </div>

                    {/* Age / Gender & UHID */}
                    <div className="text-[10px] text-slate-400 mt-1">
                      Age: {p.age} / {p.gender}
                    </div>
                    <div className="text-[10px] font-semibold text-slate-500">{p.uhid}</div>

                    {/* Ward / Allergy Pill */}
                    <div className="mt-2 flex flex-wrap items-center justify-center gap-1">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                        {p.wardBed}
                      </span>
                      {p.allergies[0] !== "None" && <span title={`Allergy: ${p.allergies.join(", ")}`} className="p-0.5 rounded-full bg-amber-50 text-amber-600">
                          <AlertTriangle className="w-3 h-3" />
                        </span>}
                    </div>
                  </button>

                  {/* Bottom Calorie / Route Footer */}
                  <div className="text-[11px] font-bold text-slate-600 mt-1.5">
                    {p.calorieTarget.toLocaleString()} kcal
                  </div>
                </div>;
	})}
          </div>}
      </div>

      {/* Completed / Stable Routine Care Cards */}
      <div>
        <h2 className="text-base font-extrabold text-slate-800 mb-3">
          Stable / Routine Care ({completedPatients.length})
        </h2>

        {completedPatients.length === 0 ? <div className="bg-white/70 rounded-2xl border border-slate-200/70 p-5 text-center text-xs text-slate-500">
            No low-risk / routine patients match the current filter.
          </div> : <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3">
            {completedPatients.map((p) => <div key={p.id} className="flex flex-col items-center">
                <button type="button" onClick={() => onSelectPatient(p.uhid)} className="w-full bg-slate-400/75 hover:bg-slate-400/90 text-white rounded-2xl border border-slate-300/60 shadow-xs py-4 px-2.5 flex flex-col items-center text-center transition-all cursor-pointer flex-1">
                  <div className="w-14 h-14 rounded-full bg-white/90 text-slate-700 flex items-center justify-center text-base font-extrabold mb-2 shadow-xs">
                    {getInitials(p.name)}
                  </div>
                  <div className="text-xs font-extrabold text-white leading-tight line-clamp-1">
                    {p.name}
                  </div>
                  <div className="text-[11px] font-medium text-white/90 mt-0.5 line-clamp-1">
                    {p.dietType}
                  </div>
                  <div className="text-[10px] text-white/80 mt-1">
                    Age: {p.age} / {p.gender}
                  </div>
                  <div className="text-[10px] font-semibold text-white/85">{p.uhid}</div>
                  <span className="mt-2 px-2 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-bold">
                    {p.wardBed}
                  </span>
                </button>
                <div className="text-[11px] font-bold text-slate-500 mt-1.5">
                  {p.calorieTarget.toLocaleString()} kcal
                </div>
              </div>)}
          </div>}
      </div>
    </div>;
};
