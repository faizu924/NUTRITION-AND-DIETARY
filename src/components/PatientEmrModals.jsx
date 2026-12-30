import React, { useState } from "react";
import { Activity, AlertTriangle, Bell, Calendar, CheckCircle2, FlaskConical, Plus, Printer, Search, ShieldAlert, ShieldCheck, Trash2, UserRound, X } from "lucide-react";
export const LaboratoryTestModal = ({ patient, onClose }) => {
	const [mode, setMode] = useState("present");
	const [filter, setFilter] = useState("All");
	const [search, setSearch] = useState("");
	const initial = patient.name.replace(/^(Mr\.|Mrs\.|Ms\.|Dr\.|Baby)\s*/i, "")[0]?.toUpperCase() || "P";
	const isHighRisk = patient.nutritionRisk === "High";
	const isDiabetic = patient.dietType.toLowerCase().includes("diabetic");
	const isRenal = patient.dietType.toLowerCase().includes("renal");
	const params = [
		{
			name: "Serum Albumin",
			presentVal: isHighRisk ? "3.1" : "4.0",
			prevVal: isHighRisk ? "2.9" : "3.9",
			unit: "g/dL",
			refRange: "Ref: 3.5 – 5.0",
			status: isHighRisk ? "Low" : "Normal"
		},
		{
			name: "Hemoglobin (Hb)",
			presentVal: isHighRisk ? "10.4" : "13.2",
			prevVal: isHighRisk ? "10.1" : "13.0",
			unit: "g/dL",
			refRange: "Ref: 12.0 – 15.5",
			status: isHighRisk ? "Low" : "Normal"
		},
		{
			name: "Fasting Glucose",
			presentVal: isDiabetic ? "148" : "96",
			prevVal: isDiabetic ? "162" : "98",
			unit: "mg/dL",
			refRange: "Ref: 70 – 110",
			status: isDiabetic ? "High" : "Normal"
		},
		{
			name: "HbA1c",
			presentVal: isDiabetic ? "7.4" : "5.5",
			prevVal: isDiabetic ? "7.8" : "5.6",
			unit: "%",
			refRange: "Ref: 4.0 – 5.6",
			status: isDiabetic ? "High" : "Normal"
		},
		{
			name: "Serum Potassium (K+)",
			presentVal: isRenal ? "5.3" : "4.2",
			prevVal: isRenal ? "5.5" : "4.1",
			unit: "mEq/L",
			refRange: "Ref: 3.5 – 5.0",
			status: isRenal ? "High" : "Normal"
		},
		{
			name: "Serum Creatinine",
			presentVal: isRenal ? "1.9" : "0.9",
			prevVal: isRenal ? "2.1" : "0.9",
			unit: "mg/dL",
			refRange: "Ref: 0.6 – 1.2",
			status: isRenal ? "High" : "Normal"
		},
		{
			name: "hs-CRP",
			presentVal: isHighRisk ? "18.4" : "2.8",
			prevVal: isHighRisk ? "24.6" : "3.1",
			unit: "mg/L",
			refRange: "Ref: < 5.0",
			status: isHighRisk ? "High" : "Normal"
		},
		{
			name: "Serum Sodium (Na+)",
			presentVal: "139",
			prevVal: "138",
			unit: "mEq/L",
			refRange: "Ref: 135 – 145",
			status: "Normal"
		},
		{
			name: "Pre-Albumin",
			presentVal: isHighRisk ? "16" : "24",
			prevVal: isHighRisk ? "14" : "23",
			unit: "mg/dL",
			refRange: "Ref: 18 – 38",
			status: isHighRisk ? "Low" : "Normal"
		}
	];
	const abnormalCount = params.filter((p) => p.status !== "Normal").length;
	const normalCount = params.filter((p) => p.status === "Normal").length;
	const visibleParams = params.filter((p) => {
		const fOk = filter === "All" || filter === "Abnormal" && p.status !== "Normal" || filter === "Normal" && p.status === "Normal";
		const q = search.trim().toLowerCase();
		const qOk = !q || p.name.toLowerCase().includes(q);
		return fOk && qOk;
	});
	return <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-xs p-3 sm:p-5">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-5xl flex flex-col max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-500" />
            <h2 className="text-base font-extrabold text-slate-900">Laboratory Test</h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
              <Bell className="w-4 h-4" />
            </span>
            <span className="w-8 h-8 rounded-full bg-teal-600 text-white text-xs font-bold flex items-center justify-center">
              {initial}
            </span>
            <button type="button" onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1">
          {/* Patient Info Card */}
          <div className="rounded-2xl border border-slate-200/80 p-4 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-700 shrink-0">
                  <UserRound className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-extrabold text-slate-900">{patient.name}</div>
                  <div className="text-[11px] text-slate-500">
                    UHID: {patient.uhid} | {patient.gender} | {patient.age} Years
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 shrink-0">
                  <FlaskConical className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-extrabold text-slate-900">Nutrition &amp; Metabolic Panel</div>
                  <div className="text-[11px] text-slate-500">Blood (Serum &amp; EDTA)</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
                  <Calendar className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-[11px] text-slate-500">Report Date</div>
                  <div className="font-extrabold text-slate-900">{patient.lastScreened}, 08:50 AM</div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 pt-1">
              {[
		"previous",
		"present",
		"compare"
	].map((m) => <button key={m} type="button" onClick={() => setMode(m)} className={`px-3 py-1 rounded-xl text-xs font-bold capitalize cursor-pointer transition-colors ${mode === m ? "bg-sky-500 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
                  {m}
                </button>)}
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-sm font-extrabold text-slate-900">
              <FlaskConical className="w-4 h-4 text-sky-600" />
              <span>Test Parameters</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1.5 rounded-xl bg-sky-500 text-white text-xs font-bold">
                {mode === "previous" ? "Previous Report" : mode === "compare" ? "Compare View" : "Present Report"}
              </span>
              <div className="relative w-full sm:w-44">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search parameters..." className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs w-full focus:outline-none focus:ring-2 focus:ring-sky-500/30" />
              </div>
              {[
		{
			label: `All (${params.length})`,
			key: "All"
		},
		{
			label: `Abnormal (${abnormalCount})`,
			key: "Abnormal"
		},
		{
			label: `Normal (${normalCount})`,
			key: "Normal"
		}
	].map((b) => <button key={b.key} type="button" onClick={() => setFilter(b.key)} className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${filter === b.key ? "bg-sky-500 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
                  {b.label}
                </button>)}
            </div>
          </div>

          {/* Parameter Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {visibleParams.map((p) => {
		const isAbnormal = p.status !== "Normal";
		return <div key={p.name} className={`p-3 rounded-2xl border flex flex-col justify-between ${isAbnormal ? "bg-rose-50/60 border-rose-200" : "bg-white border-slate-200/80"}`}>
                  <div className="flex items-start justify-between gap-1">
                    <span className="text-xs font-bold text-slate-800 leading-tight">{p.name}</span>
                    <span className={`text-[10px] font-bold shrink-0 ${isAbnormal ? "text-rose-600" : "text-emerald-600"}`}>
                      {p.status}
                    </span>
                  </div>

                  <div className="my-2">
                    <div className={`text-xl font-extrabold ${isAbnormal ? "text-rose-600" : "text-slate-900"}`}>
                      {mode === "previous" ? p.prevVal : p.presentVal}
                    </div>
                    {mode === "compare" && <div className="text-[10.5px] font-semibold text-sky-700">
                        Prev: {p.prevVal} {p.unit}
                      </div>}
                    <div className="text-[10.5px] text-slate-500">{p.unit}</div>
                  </div>

                  <div className="text-[10px] text-slate-400">{p.refRange}</div>
                </div>;
	})}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-100 flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-slate-400" />
            <span>Laboratory test parameters</span>
          </div>
          <button type="button" onClick={onClose} className="px-5 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold cursor-pointer">
            Done
          </button>
        </div>
      </div>
    </div>;
};
export const ConsultationFormModal = ({ patient, onSaveNote, onClose }) => {
	const [bp, setBp] = useState(patient.bp ?? (patient.ward === "ICU" ? "114/74" : "122/80"));
	const [weight, setWeight] = useState(String(patient.weightKg ?? (patient.ward === "NICU" ? 3.2 : Math.round(patient.bmi * 2.8))));
	const [calories, setCalories] = useState(String(patient.calorieTarget));
	const [protein, setProtein] = useState(String(patient.proteinTarget));
	const [assessment, setAssessment] = useState("");
	const [advice, setAdvice] = useState("");
	const [nextVisit, setNextVisit] = useState("31 Dec 2026 • Reassessment");
	const [moveToReferral, setMoveToReferral] = useState(false);
	const [meds, setMeds] = useState([{
		drug: patient.dietType.includes("High Protein") ? "High-Protein ONS" : "Multivitamin & Zinc",
		dose: "1 scoop",
		frequency: "BD",
		duration: "Continue"
	}, {
		drug: "Calcium + Vit D3",
		dose: "1 tab",
		frequency: "OD",
		duration: "Continue"
	}]);
	const [labChecks, setLabChecks] = useState([
		{
			label: "Serum Albumin & Pre-Albumin",
			checked: true
		},
		{
			label: "HbA1c / Fasting Glucose",
			checked: true
		},
		{
			label: "Renal & Electrolytes",
			checked: false
		}
	]);
	const [radChecks, setRadChecks] = useState([
		{
			label: "Chest X-Ray (Feeding Tube)",
			checked: true
		},
		{
			label: "Bedside Lung POCUS",
			checked: false
		},
		{
			label: "Abdominal Ultrasound",
			checked: false
		}
	]);
	const [dietChecks, setDietChecks] = useState([
		{
			label: `${patient.dietType} Tray`,
			checked: true
		},
		{
			label: "Calorie Intake Charting",
			checked: true
		},
		{
			label: "Allergy Alert Tag",
			checked: patient.allergies[0] !== "None"
		}
	]);
	const [newLabInput, setNewLabInput] = useState("");
	const [showAddLab, setShowAddLab] = useState(false);
	const [newRadInput, setNewRadInput] = useState("");
	const [showAddRad, setShowAddRad] = useState(false);
	const handleAddMed = () => {
		setMeds((prev) => [...prev, {
			drug: "",
			dose: "1 tab",
			frequency: "OD",
			duration: "7 Days"
		}]);
	};
	const handleUpdateMed = (idx, field, value) => {
		setMeds((prev) => prev.map((m, i) => i === idx ? {
			...m,
			[field]: value
		} : m));
	};
	const handleSave = (e) => {
		e.preventDefault();
		const summaryParts = [
			`Consultation saved (${calories} kcal / ${protein}g protein)`,
			assessment.trim() ? `Assessment: ${assessment.trim()}` : null,
			advice.trim() ? `Advice: ${advice.trim()}` : null,
			moveToReferral ? "Referred for specialist review" : null
		].filter(Boolean);
		onSaveNote(summaryParts.join(" • "));
		onClose();
	};
	return <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-xs p-3 sm:p-5">
      <form onSubmit={handleSave} className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl flex flex-col max-h-[92vh] overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-slate-900">Today&apos;s consultation form</h2>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-slate-500 hidden sm:inline">
              {patient.lastScreened} • {patient.wardBed} • {patient.uhid}
            </span>
            <button type="button" onClick={onClose} className="w-7 h-7 rounded-full border border-slate-300 hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
          {/* Left Main Form */}
          <div className="lg:col-span-8 space-y-4">
            {/* Vitals Recorded Today */}
            <div>
              <label className="block text-[10.5px] font-extrabold tracking-wider text-slate-500 uppercase mb-1.5">
                Vitals Recorded Today (BP / Weight kg / kcal / Protein g)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <input value={bp} onChange={(e) => setBp(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800" />
                <input value={weight} onChange={(e) => setWeight(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800" />
                <input value={calories} onChange={(e) => setCalories(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800" />
                <input value={protein} onChange={(e) => setProtein(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800" />
              </div>
            </div>

            {/* Assessment / Diagnosis */}
            <div>
              <label className="block text-[10.5px] font-extrabold tracking-wider text-slate-500 uppercase mb-1.5">
                Assessment / Diagnosis
              </label>
              <textarea rows={2} value={assessment} onChange={(e) => setAssessment(e.target.value)} placeholder={`e.g., ${patient.diagnosis}. NRS-2002: ${patient.nrsScore}. Tolerating ${patient.dietType} well...`} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/30" />
            </div>

            {/* Medications & Supplements Prescribed Today */}
            <div>
              <label className="block text-[10.5px] font-extrabold tracking-wider text-slate-500 uppercase mb-1.5">
                Supplements &amp; Medications Prescribed Today
              </label>
              <div className="grid grid-cols-12 gap-2 text-[10px] font-bold text-slate-400 uppercase mb-1 px-1">
                <span className="col-span-5">Supplement / Drug</span>
                <span className="col-span-2">Dose</span>
                <span className="col-span-2">Freq</span>
                <span className="col-span-3">Duration</span>
              </div>
              <div className="space-y-2">
                {meds.map((m, idx) => <div key={idx} className="grid grid-cols-12 gap-2">
                    <input value={m.drug} onChange={(e) => handleUpdateMed(idx, "drug", e.target.value)} placeholder="Supplement / Drug" className="col-span-5 px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs font-mono text-slate-800" />
                    <input value={m.dose} onChange={(e) => handleUpdateMed(idx, "dose", e.target.value)} className="col-span-2 px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs font-mono text-slate-800" />
                    <input value={m.frequency} onChange={(e) => handleUpdateMed(idx, "frequency", e.target.value)} className="col-span-2 px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs font-mono text-slate-800" />
                    <input value={m.duration} onChange={(e) => handleUpdateMed(idx, "duration", e.target.value)} className="col-span-3 px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs font-mono text-slate-800" />
                  </div>)}
              </div>
              <div className="flex items-center gap-4 mt-2.5">
                <button type="button" onClick={handleAddMed} className="px-3 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-bold cursor-pointer">
                  + Add medication
                </button>
                <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 cursor-pointer">
                  <input type="checkbox" checked={moveToReferral} onChange={(e) => setMoveToReferral(e.target.checked)} className="rounded border-slate-300 accent-teal-700" />
                  Move to Referral
                </label>
              </div>
            </div>

            {/* Advice / Notes */}
            <div>
              <label className="block text-[10.5px] font-extrabold tracking-wider text-slate-500 uppercase mb-1.5">
                Advice / Notes
              </label>
              <textarea rows={2} value={advice} onChange={(e) => setAdvice(e.target.value)} placeholder="Calorie & protein targets, fluid restriction, allergy precautions, follow-up instructions..." className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/30" />
            </div>

            {/* Next Visit */}
            <div>
              <label className="block text-[10.5px] font-extrabold tracking-wider text-slate-500 uppercase mb-1.5">
                Next Visit
              </label>
              <input value={nextVisit} onChange={(e) => setNextVisit(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800" />
            </div>
          </div>

          {/* Right Orders Sidebar */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            <div className="p-4 rounded-2xl bg-teal-50/40 border border-teal-100 space-y-4">
              {/* Laboratory */}
              <div>
                <div className="text-[10.5px] font-extrabold tracking-wider text-slate-500 uppercase mb-2">
                  Laboratory
                </div>
                <div className="space-y-2 text-xs">
                  {labChecks.map((item, idx) => <label key={item.label} className="flex items-center gap-2 text-slate-700 font-medium cursor-pointer pb-1.5 border-b border-dashed border-slate-200 last:border-b-0">
                      <input type="checkbox" checked={item.checked} onChange={() => setLabChecks((prev) => prev.map((x, i) => i === idx ? {
		...x,
		checked: !x.checked
	} : x))} className="w-3.5 h-3.5 rounded accent-teal-700" />
                      <span>{item.label}</span>
                    </label>)}
                </div>
                {showAddLab ? <div className="flex gap-1.5 mt-2">
                    <input value={newLabInput} onChange={(e) => setNewLabInput(e.target.value)} placeholder="Test name..." className="flex-1 px-2 py-1 rounded-lg border border-slate-200 bg-white text-xs" />
                    <button type="button" onClick={() => {
		if (newLabInput.trim()) {
			setLabChecks((p) => [...p, {
				label: newLabInput.trim(),
				checked: true
			}]);
			setNewLabInput("");
			setShowAddLab(false);
		}
	}} className="px-2 py-1 rounded-lg bg-teal-700 text-white text-[11px] font-bold cursor-pointer">
                      Add
                    </button>
                  </div> : <button type="button" onClick={() => setShowAddLab(true)} className="mt-2 px-2.5 py-1 rounded-lg bg-teal-100/70 hover:bg-teal-100 text-teal-800 text-[11px] font-bold cursor-pointer">
                    + Add test
                  </button>}
              </div>

              {/* Radiology */}
              <div>
                <div className="text-[10.5px] font-extrabold tracking-wider text-slate-500 uppercase mb-2">
                  Radiology
                </div>
                <div className="space-y-2 text-xs">
                  {radChecks.map((item, idx) => <label key={item.label} className="flex items-center gap-2 text-slate-700 font-medium cursor-pointer pb-1.5 border-b border-dashed border-slate-200 last:border-b-0">
                      <input type="checkbox" checked={item.checked} onChange={() => setRadChecks((prev) => prev.map((x, i) => i === idx ? {
		...x,
		checked: !x.checked
	} : x))} className="w-3.5 h-3.5 rounded accent-teal-700" />
                      <span>{item.label}</span>
                    </label>)}
                </div>
                {showAddRad ? <div className="flex gap-1.5 mt-2">
                    <input value={newRadInput} onChange={(e) => setNewRadInput(e.target.value)} placeholder="Scan name..." className="flex-1 px-2 py-1 rounded-lg border border-slate-200 bg-white text-xs" />
                    <button type="button" onClick={() => {
		if (newRadInput.trim()) {
			setRadChecks((p) => [...p, {
				label: newRadInput.trim(),
				checked: true
			}]);
			setNewRadInput("");
			setShowAddRad(false);
		}
	}} className="px-2 py-1 rounded-lg bg-teal-700 text-white text-[11px] font-bold cursor-pointer">
                      Add
                    </button>
                  </div> : <button type="button" onClick={() => setShowAddRad(true)} className="mt-2 px-2.5 py-1 rounded-lg bg-teal-100/70 hover:bg-teal-100 text-teal-800 text-[11px] font-bold cursor-pointer">
                    + Add Radiology
                  </button>}
              </div>

              {/* Dietary Orders */}
              <div>
                <div className="text-[10.5px] font-extrabold tracking-wider text-slate-500 uppercase mb-2">
                  Dietary Orders
                </div>
                <div className="space-y-2 text-xs">
                  {dietChecks.map((item, idx) => <label key={item.label} className="flex items-center gap-2 text-slate-700 font-medium cursor-pointer pb-1.5 border-b border-dashed border-slate-200 last:border-b-0">
                      <input type="checkbox" checked={item.checked} onChange={() => setDietChecks((prev) => prev.map((x, i) => i === idx ? {
		...x,
		checked: !x.checked
	} : x))} className="w-3.5 h-3.5 rounded accent-teal-700" />
                      <span>{item.label}</span>
                    </label>)}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <button type="submit" className="flex-1 py-2.5 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shadow-xs cursor-pointer">
                  Save to record
                </button>
                <button type="button" onClick={() => window.print()} className="py-2.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer">
                  Print Rx
                </button>
              </div>
              <p className="text-[10px] text-slate-400 leading-snug">
                Saving updates this patient&apos;s Dietitian Notes in the current session.
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>;
};
export const HigherAlertsModal = ({ patient, alerts, onAddAlert, onToggleAck, onEscalate, onDismiss, onClose }) => {
	const [filter, setFilter] = useState("All");
	const [showForm, setShowForm] = useState(false);
	const [newTitle, setNewTitle] = useState("");
	const [newSeverity, setNewSeverity] = useState("Warning");
	const critCount = alerts.filter((a) => a.severity === "Critical").length;
	const warnCount = alerts.filter((a) => a.severity === "Warning").length;
	const infoCount = alerts.filter((a) => a.severity === "Info").length;
	const ackCount = alerts.filter((a) => a.acknowledged).length;
	const visible = filter === "All" ? alerts : alerts.filter((a) => a.severity === filter);
	const handleCreate = (e) => {
		e.preventDefault();
		if (!newTitle.trim()) return;
		onAddAlert(newTitle.trim(), newSeverity);
		setNewTitle("");
		setShowForm(false);
	};
	return <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-xs p-3 sm:p-5">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl flex flex-col max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center text-rose-500">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Higher Alerts</h2>
              <p className="text-xs text-slate-500">
                Nutritional red-flag warnings, allergy precautions &amp; clinical escalations
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setShowForm((s) => !s)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold cursor-pointer">
              <Plus className="w-3.5 h-3.5" />
              Add Alert
            </button>
            <button type="button" onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Summary Strip */}
        <div className="px-5 py-3 bg-slate-50/60 border-b border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="flex items-center gap-2">
            <UserRound className="w-4 h-4 text-slate-400" />
            <div>
              <div className="text-[10px] text-slate-400">Patient</div>
              <div className="font-bold text-slate-900">{patient.name}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-sky-600" />
            <div>
              <div className="text-[10px] text-slate-400">Primary Diagnosis</div>
              <div className="font-bold text-slate-900 truncate max-w-[160px]">{patient.diagnosis}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-500" />
            <div>
              <div className="text-[10px] text-slate-400">Critical Flags</div>
              <div className="font-bold text-rose-600">{critCount} Critical</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <div>
              <div className="text-[10px] text-slate-400">Reviewed</div>
              <div className="font-bold text-slate-900">
                {ackCount} / {alerts.length} Acknowledged
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-3 flex-1">
          {showForm && <form onSubmit={handleCreate} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input autoFocus value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Alert description (e.g., Strict fluid limit 1L)" className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-200 bg-white" />
                <select value={newSeverity} onChange={(e) => setNewSeverity(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 bg-white font-semibold">
                  <option value="Critical">Critical</option>
                  <option value="Warning">Warning</option>
                  <option value="Info">Info</option>
                </select>
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowForm(false)} className="px-3 py-1.5 rounded-lg text-slate-600 font-semibold hover:bg-slate-200/70 cursor-pointer">
                  Cancel
                </button>
                <button type="submit" className="px-3.5 py-1.5 rounded-lg bg-emerald-700 text-white font-bold cursor-pointer">
                  Add Alert
                </button>
              </div>
            </form>}

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {[
		{
			key: "All",
			label: `All (${alerts.length})`
		},
		{
			key: "Critical",
			label: `Critical (${critCount})`
		},
		{
			key: "Warning",
			label: `Warning (${warnCount})`
		},
		{
			key: "Info",
			label: `Info (${infoCount})`
		}
	].map((t) => <button key={t.key} type="button" onClick={() => setFilter(t.key)} className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${filter === t.key ? "bg-sky-500 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
                {t.label}
              </button>)}
          </div>

          {/* Alert Cards */}
          <div className="space-y-3">
            {visible.map((al) => {
		const style = al.severity === "Critical" ? {
			card: "bg-rose-50/70 border-rose-200",
			badge: "bg-rose-600 text-white",
			badgeText: "CRITICAL RED FLAG",
			icon: "text-rose-500 bg-rose-100"
		} : al.severity === "Warning" ? {
			card: "bg-amber-50/70 border-amber-200",
			badge: "bg-amber-500 text-white",
			badgeText: "WARNING MONITOR",
			icon: "text-amber-600 bg-amber-100"
		} : {
			card: "bg-emerald-50/60 border-emerald-200",
			badge: "bg-teal-600 text-white",
			badgeText: "CLINICAL PRECAUTION",
			icon: "text-teal-600 bg-teal-100"
		};
		return <div key={al.id} className={`p-4 rounded-2xl border ${style.card}`}>
                  <div className="flex items-start gap-3">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${style.icon}`}>
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-extrabold text-slate-900">{al.title}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${style.badge}`}>
                          {style.badgeText}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">{al.description}</p>

                      <div className="flex flex-wrap items-center justify-end gap-2 mt-3">
                        <button type="button" onClick={() => onToggleAck(al.id)} className={`inline-flex items-center gap-1 px-3 py-1 rounded-xl border text-xs font-bold cursor-pointer ${al.acknowledged ? "bg-emerald-600 border-emerald-600 text-white" : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"}`}>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {al.acknowledged ? "Acknowledged" : "Acknowledge"}
                        </button>
                        {al.severity !== "Critical" && <button type="button" onClick={() => onEscalate(al.id)} className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold cursor-pointer">
                            Escalate to Critical
                          </button>}
                        <button type="button" onClick={() => onDismiss(al.id)} className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-bold cursor-pointer">
                          <Trash2 className="w-3.5 h-3.5" />
                          Resolve &amp; Dismiss
                        </button>
                      </div>
                    </div>
                  </div>
                </div>;
	})}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-end gap-2">
          <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer">
            <Printer className="w-3.5 h-3.5" />
            Print Alerts
          </button>
          <button type="button" onClick={onClose} className="px-5 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold cursor-pointer">
            Close
          </button>
        </div>
      </div>
    </div>;
};
