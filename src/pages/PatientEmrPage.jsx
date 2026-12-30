import React, { useState } from "react";
import { Activity, AlertTriangle, ArrowLeft, Calendar, CheckCircle2, Clock, Droplets, FileText, FlaskConical, Heart, MessageSquare, Mic, Pill, Plus, Send, Stethoscope, UserRound, Utensils } from "lucide-react";
import { ConsultationFormModal, HigherAlertsModal, LaboratoryTestModal } from "../components/PatientEmrModals";
import { RadiologyModal } from "../components/RadiologyModal";
import { VitalDetailsModal } from "../components/VitalDetailsModal";
export const PatientEmrPage = ({ patient, dietPlan, backLabel, onBack, onViewFullPlan }) => {
	const initial = patient.name.replace(/^(Mr\.|Mrs\.|Ms\.|Dr\.|Baby)\s*/i, "")[0]?.toUpperCase() || "P";
	const [detailedAlerts, setDetailedAlerts] = useState(() => {
		const list = [];
		if (patient.nutritionRisk === "High") {
			list.push({
				id: "da-1",
				title: `High Nutrition Risk (NRS-2002: ${patient.nrsScore})`,
				description: "Daily calorie intake & weight monitoring required; escalate if intake < 60%.",
				severity: "Critical",
				acknowledged: false
			});
		}
		if (patient.allergies[0] !== "None") {
			list.push({
				id: "da-2",
				title: `Food Allergy: ${patient.allergies.join(", ")}`,
				description: `Strict avoidance of ${patient.allergies.join(", ")} in all inpatient meal trays & supplements.`,
				severity: "Warning",
				acknowledged: false
			});
		}
		list.push({
			id: "da-3",
			title: "Therapeutic Diet Adherence Check",
			description: `Verify ${patient.dietType} tray compliance and hydration targets during ward rounds.`,
			severity: "Info",
			acknowledged: false
		});
		return list;
	});
	const [showVitalDetails, setShowVitalDetails] = useState(false);
	const [showRadiology, setShowRadiology] = useState(false);
	const [showLabsModal, setShowLabsModal] = useState(false);
	const [showConsultationForm, setShowConsultationForm] = useState(false);
	const [showHigherAlerts, setShowHigherAlerts] = useState(false);
	const [messages, setMessages] = useState([{
		sender: patient.dietitian,
		text: `Prescribed ${patient.dietType} (${patient.calorieTarget.toLocaleString()} kcal / ${patient.proteinTarget}g protein) via ${patient.feedingRoute}.`,
		time: "09:30 AM"
	}]);
	const [draftMsg, setDraftMsg] = useState("");
	const handleAddDetailedAlert = (title, severity) => {
		setDetailedAlerts((prev) => [{
			id: `da-${Date.now()}`,
			title,
			description: "Added by Clinical Dietary team for inpatient monitoring.",
			severity,
			acknowledged: false
		}, ...prev]);
	};
	const handleSendMsg = (e) => {
		e.preventDefault();
		if (!draftMsg.trim()) return;
		const nowTime = new Date().toLocaleTimeString("en-US", {
			hour: "2-digit",
			minute: "2-digit",
			hour12: true
		});
		setMessages((prev) => [...prev, {
			sender: "Dietary Supervisor (DS)",
			text: draftMsg.trim(),
			time: nowTime
		}]);
		setDraftMsg("");
	};
	const bp = patient.bp ?? (patient.ward === "ICU" ? "114/74" : "122/80");
	const pulse = patient.pulse ?? (patient.ward === "NICU" ? 128 : 78);
	const weightKg = patient.weightKg ?? (patient.ward === "NICU" ? 3.2 : Math.round(patient.bmi * 2.8));
	const tempF = patient.tempF ?? 98.6;
	const spo2 = patient.spo2 ?? 98;
	const bloodGroup = patient.bloodGroup ?? "O Positive";
	const phone = patient.phone ?? "+91 98401 45210";
	const labs = [
		{
			name: "Serum Albumin",
			desc: patient.nutritionRisk === "High" ? "3.1 g/dL (Low — Monitor protein)" : "4.0 g/dL (Normal)",
			iconColor: "text-amber-600"
		},
		{
			name: "Blood Glucose / HbA1c",
			desc: patient.dietType.includes("Diabetic") ? "Fasting 148 mg/dL • HbA1c 7.4%" : "Fasting 96 mg/dL • HbA1c 5.5%",
			iconColor: "text-rose-500"
		},
		{
			name: "Renal & Electrolytes",
			desc: patient.dietType.includes("Renal") ? "K+ 5.1 mEq/L • Creatinine 1.9 mg/dL" : "K+ 4.2 mEq/L • Na+ 139 mEq/L",
			iconColor: "text-blue-600"
		}
	];
	const supplements = [
		{
			name: patient.feedingRoute.includes("ONS") || patient.dietType.includes("High Protein") ? "High-Protein ONS (2 scoops BD)" : "Multivitamin & Mineral Daily",
			desc: "Supports lean body mass and wound healing."
		},
		{
			name: "Vitamin D3 (1,000 IU)",
			desc: "Daily micronutrient supplementation."
		},
		{
			name: patient.dietType.includes("Renal") ? "Renal-Specific B-Complex" : "Omega-3 / Zinc Supplement",
			desc: "Adjunct clinical nutrition support."
		}
	];
	const timeline = [
		{
			date: "24 Dec 2026",
			title: "Admission Screen",
			sub: `NRS-2002: ${patient.nrsScore}`,
			status: "Completed",
			border: "border-teal-200",
			badge: "bg-emerald-50 text-emerald-700",
			dot: "bg-teal-400",
			icon: UserRound
		},
		{
			date: "25 Dec 2026",
			title: "Diet Prescribed",
			sub: patient.dietType,
			status: "Completed",
			border: "border-rose-200",
			badge: "bg-rose-50 text-rose-600",
			dot: "bg-rose-400",
			icon: Heart
		},
		{
			date: "26 Dec 2026",
			title: "Lab Review",
			sub: "Albumin & Sugar",
			status: "Completed",
			border: "border-purple-200",
			badge: "bg-purple-50 text-purple-600",
			dot: "bg-purple-400",
			icon: FlaskConical
		},
		{
			date: "27 Dec 2026",
			title: "Intake Check",
			sub: `${patient.calorieTarget} kcal`,
			status: "Reviewed",
			border: "border-amber-200",
			badge: "bg-amber-50 text-amber-700",
			dot: "bg-amber-400",
			icon: FileText
		},
		{
			date: "29 Dec 2026",
			title: "Active Plan",
			sub: patient.feedingRoute,
			status: dietPlan?.status ?? "Active",
			border: "border-sky-200",
			badge: "bg-sky-50 text-sky-700",
			dot: "bg-sky-400",
			icon: Utensils
		},
		{
			date: "31 Dec 2026",
			title: "Next Review",
			sub: "Reassessment",
			status: "Upcoming",
			border: "border-emerald-200",
			badge: "bg-emerald-50 text-emerald-700",
			dot: "bg-emerald-400",
			icon: Calendar
		}
	];
	return <div className="space-y-2.5">
      {/* Back Link */}
      <div className="flex items-center justify-between">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{backLabel}</span>
        </button>
      </div>

      {/* Patient Banner Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)] px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-base font-extrabold text-slate-700 shrink-0">
            {initial}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-lg font-extrabold text-slate-900 leading-tight">{patient.name}</h1>
              <span className={`px-2 py-0.5 rounded-full text-[10.5px] font-bold ${patient.nutritionRisk === "High" ? "bg-rose-100 text-rose-700" : patient.nutritionRisk === "Moderate" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}>
                {patient.nutritionRisk} Nutrition Risk
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-0.5 text-[11px] text-slate-500 mt-0.5">
              <span>{patient.age} yrs • {patient.gender}</span>
              <span>UHID <strong className="text-slate-800">{patient.uhid}</strong></span>
              <span>Blood group <strong className="text-slate-800">{bloodGroup}</strong></span>
              <span>Ward <strong className="text-blue-800">{patient.wardBed}</strong></span>
              <span className="font-semibold text-slate-700">{phone}</span>
            </div>
          </div>
        </div>

        {dietPlan && onViewFullPlan && <button type="button" onClick={() => onViewFullPlan(dietPlan)} className="px-3.5 py-1.5 rounded-xl bg-teal-600/90 hover:bg-teal-600 text-white text-xs font-bold shadow-xs cursor-pointer shrink-0">
            View Full Meal Plan
          </button>}
      </div>

      {/* 3-Column Clinical Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
        {/* Left Column */}
        <div className="lg:col-span-3 flex flex-col gap-2.5">
          {/* Vitals - Today */}
          <button type="button" onClick={() => setShowVitalDetails(true)} title="Click to open Vital Details" className="w-full text-left bg-white rounded-2xl border border-slate-200/80 hover:border-indigo-300 hover:shadow-md shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3 transition-all cursor-pointer group">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-[10.5px] font-extrabold tracking-wider text-slate-600 uppercase group-hover:text-indigo-700 transition-colors">
                Vitals – Today
              </h2>
              <span className="text-[10.5px] text-slate-400 font-semibold">{patient.lastScreened}</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="p-2 rounded-xl bg-slate-50/80 border border-slate-100">
                <div className="text-[10px] text-slate-500">Blood pressure</div>
                <div className="text-sm font-extrabold text-slate-900">{bp} <span className="text-[10px] font-normal text-slate-400">mmHg</span></div>
              </div>
              <div className="p-2 rounded-xl bg-slate-50/80 border border-slate-100">
                <div className="text-[10px] text-slate-500">Pulse</div>
                <div className="text-sm font-extrabold text-slate-900">
                  {pulse} <span className="text-[10px] font-medium text-slate-500">bpm</span>
                </div>
              </div>
              <div className="p-2 rounded-xl bg-slate-50/80 border border-slate-100">
                <div className="text-[10px] text-slate-500">Weight</div>
                <div className="text-sm font-extrabold text-slate-900">
                  {weightKg} <span className="text-[10px] font-medium text-slate-500">kg</span>
                </div>
              </div>
              <div className="p-2 rounded-xl bg-slate-50/80 border border-slate-100">
                <div className="text-[10px] text-slate-500">Temperature</div>
                <div className="text-sm font-extrabold text-slate-900">
                  {tempF} <span className="text-[10px] font-medium text-slate-500">°F</span>
                </div>
              </div>
              <div className="p-2 rounded-xl bg-slate-50/80 border border-slate-100">
                <div className="text-[10px] text-slate-500">BMI</div>
                <div className="text-sm font-extrabold text-slate-900">{patient.bmi}</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-50/80 border border-slate-100">
                <div className="text-[10px] text-slate-500">SpO2</div>
                <div className="text-sm font-extrabold text-slate-900">
                  {spo2} <span className="text-[10px] font-medium text-slate-500">%</span>
                </div>
              </div>
            </div>
          </button>

          {/* Laboratory (Clickable) */}
          <button type="button" onClick={() => setShowLabsModal(true)} title="Click to open Laboratory Test details" className="w-full text-left bg-white rounded-2xl border border-slate-200/80 hover:border-sky-300 hover:shadow-md shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3 transition-all cursor-pointer group">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-[10.5px] font-extrabold tracking-wider text-slate-600 uppercase group-hover:text-sky-700 transition-colors">
                Nutrition Labs
              </h2>
              <span className="text-[10px] font-bold text-sky-600">9 Params</span>
            </div>
            <div className="space-y-2">
              {labs.map((l) => <div key={l.name} className="flex items-start gap-2">
                  <Droplets className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${l.iconColor}`} />
                  <div>
                    <div className="text-[11.5px] font-bold text-slate-900 leading-tight">{l.name}</div>
                    <div className="text-[10.5px] text-slate-500 leading-snug">{l.desc}</div>
                  </div>
                </div>)}
            </div>
          </button>

          {/* Supplements & Prescription (Clickable) */}
          <button type="button" onClick={() => setShowConsultationForm(true)} title="Click to update Supplements & Prescriptions" className="w-full text-left bg-white rounded-2xl border border-slate-200/80 hover:border-amber-300 hover:shadow-md shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3 flex-1 flex flex-col justify-between transition-all cursor-pointer group">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-[10.5px] font-extrabold tracking-wider text-slate-600 uppercase group-hover:text-amber-700 transition-colors">
                  Supplements &amp; Rx
                </h2>
                <span className="text-[10px] font-bold text-amber-600">Edit</span>
              </div>
              <div className="space-y-2">
                {supplements.map((s) => <div key={s.name} className="flex items-start gap-2">
                    <Pill className="w-3.5 h-3.5 text-amber-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-[11.5px] font-bold text-slate-900 leading-tight">{s.name}</div>
                      <div className="text-[10.5px] text-slate-500 leading-snug">{s.desc}</div>
                    </div>
                  </div>)}
              </div>
            </div>
          </button>
        </div>

        {/* Center Column */}
        <div className="lg:col-span-6 flex flex-col gap-2.5">
          {/* Today Nutrition Consultation Form (Clickable) */}
          <button type="button" onClick={() => setShowConsultationForm(true)} title="Click to open Today's consultation form" className="w-full text-left bg-white rounded-2xl border border-slate-200/80 hover:border-teal-400 hover:shadow-md shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3 transition-all cursor-pointer group">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <h2 className="text-[10.5px] font-extrabold tracking-wider text-slate-600 uppercase">
                Today Nutrition Consultation
              </h2>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/85 hover:bg-sky-500 text-white text-[10.5px] font-bold shadow-xs transition-colors">
                <Mic className="w-3 h-3" />
                <span>Today&apos;s Consultation</span>
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <div className="flex items-start gap-2">
                <span className="w-7 h-7 rounded-full bg-sky-50 flex items-center justify-center shrink-0">
                  <UserRound className="w-3.5 h-3.5 text-sky-600" />
                </span>
                <div>
                  <div className="text-[10px] text-slate-500">Patient</div>
                  <div className="font-bold text-slate-900 text-[11.5px]">{patient.name}</div>
                  <div className="text-[10px] text-slate-400">UHID: {patient.uhid}</div>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <span className="w-7 h-7 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                  <Stethoscope className="w-3.5 h-3.5 text-emerald-600" />
                </span>
                <div>
                  <div className="text-[10px] text-slate-500">Dietitian</div>
                  <div className="font-bold text-slate-900 text-[11.5px]">{patient.dietitian}</div>
                  <div className="text-[10px] text-slate-400">Clinical Nutrition</div>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <span className="w-7 h-7 rounded-full bg-purple-50 flex items-center justify-center shrink-0">
                  <Clock className="w-3.5 h-3.5 text-purple-600" />
                </span>
                <div>
                  <div className="text-[10px] text-slate-500">Ward / Route</div>
                  <div className="font-bold text-slate-900 text-[11.5px]">{patient.wardBed}</div>
                  <div className="text-[10px] text-slate-400">{patient.feedingRoute}</div>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <span className="w-7 h-7 rounded-full bg-amber-50 flex items-center justify-center shrink-0">
                  <Activity className="w-3.5 h-3.5 text-amber-600" />
                </span>
                <div>
                  <div className="text-[10px] text-slate-500">Prescribed Diet</div>
                  <div className="font-bold text-slate-900 text-[11.5px]">{patient.dietType}</div>
                  <div className="text-[10px] text-slate-400">{patient.calorieTarget} kcal/day</div>
                </div>
              </div>
            </div>
          </button>

          {/* Consultation & Diet Timeline */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h2 className="text-[10.5px] font-extrabold tracking-wider text-slate-600 uppercase">
                  Nutrition &amp; Diet Timeline
                </h2>
                <p className="text-[10.5px] text-slate-400">
                  Patient nutritional screening, diet adjustments, and follow-up history
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 mb-2.5">
              {timeline.map((step) => {
		const Icon = step.icon;
		return <div key={step.title} className="flex flex-col items-center">
                    <div className={`w-full p-2 rounded-xl border ${step.border} bg-white text-center flex-1 flex flex-col justify-between`}>
                      <div className="text-[9.5px] font-semibold text-slate-400">{step.date}</div>
                      <div className="text-[10.5px] font-extrabold text-slate-900 mt-0.5 leading-tight">
                        {step.title}
                      </div>
                      <div className="text-[9.5px] text-slate-500 mt-0.5 truncate">{step.sub}</div>
                      <span className={`mt-1.5 inline-block px-1.5 py-0.5 rounded-full text-[9px] font-bold ${step.badge}`}>
                        {step.status}
                      </span>
                    </div>
                    <div className={`w-6 h-6 rounded-full ${step.dot} text-white flex items-center justify-center mt-1.5 shadow-xs`}>
                      <Icon className="w-3 h-3" />
                    </div>
                  </div>;
	})}
            </div>

            {/* Bottom Summary Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 pt-2 border-t border-slate-100">
              <div className="p-2 rounded-xl bg-slate-50 text-center">
                <div className="text-xs font-extrabold text-slate-900">06</div>
                <div className="text-[9.5px] text-slate-500">Total Reviews</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-50 text-center">
                <div className="text-xs font-extrabold text-slate-900">02</div>
                <div className="text-[9.5px] text-slate-500">Diet Updates</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-50 text-center">
                <div className="text-xs font-extrabold text-slate-900">03</div>
                <div className="text-[9.5px] text-slate-500">Lab Checks</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-50 text-center">
                <div className="text-xs font-extrabold text-slate-900">{detailedAlerts.length}</div>
                <div className="text-[9.5px] text-slate-500">Active Alerts</div>
              </div>
              <div className="p-2 rounded-xl bg-emerald-50/80 text-center flex items-center justify-center gap-1 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span className="text-[9.5px] font-semibold text-emerald-800 leading-tight text-left">
                  Nutritional care on track
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Split: Next Follow-up + Messenger */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
            <button type="button" onClick={() => setShowConsultationForm(true)} title="Click to schedule or update follow-up" className="w-full text-left bg-white rounded-2xl border border-slate-200/80 hover:border-teal-300 hover:shadow-md shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3 flex flex-col justify-between transition-all cursor-pointer group">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-[10.5px] font-extrabold tracking-wider text-slate-600 uppercase group-hover:text-teal-700 transition-colors">
                  Next Follow-Up
                </h2>
                <span className="text-[10px] font-bold text-teal-600">Edit</span>
              </div>
              <div className="flex-1 w-full rounded-xl bg-slate-50/80 border border-slate-100 p-3 flex flex-col items-center justify-center text-center">
                <div className="text-sm font-extrabold text-slate-900">Thu, 31 Dec</div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Reassessment – 10:00 AM • {patient.wardBed}
                </div>
                <span className="mt-2 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10.5px] font-bold">
                  • Calorie &amp; Albumin Recheck
                </span>
              </div>
            </button>

            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3 flex flex-col">
              <div className="flex items-center gap-1.5 mb-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-slate-500" />
                <h2 className="text-[10.5px] font-extrabold tracking-wider text-slate-600 uppercase">
                  Dietitian Notes
                </h2>
              </div>
              <div className="flex-1 space-y-1.5 max-h-24 overflow-y-auto mb-2 pr-1">
                {messages.map((m, idx) => <div key={idx} className="p-2 rounded-xl bg-slate-50 border border-slate-100 text-[11px]">
                    <div className="flex items-center justify-between text-[9.5px] text-slate-400 font-semibold">
                      <span className="text-slate-700">{m.sender}</span>
                      <span>{m.time}</span>
                    </div>
                    <p className="text-slate-700 mt-0.5 leading-snug">{m.text}</p>
                  </div>)}
              </div>
              <form onSubmit={handleSendMsg} className="flex items-center gap-1.5">
                <input value={draftMsg} onChange={(e) => setDraftMsg(e.target.value)} placeholder="Add clinical nutrition note..." className="flex-1 px-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] focus:outline-none focus:ring-2 focus:ring-emerald-500/30" />
                <button type="submit" className="p-1.5 rounded-xl bg-teal-600/90 hover:bg-teal-600 text-white cursor-pointer">
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-3 flex flex-col gap-2.5">
          {/* Higher Alerts (Clickable) */}
          <div role="button" tabIndex={0} onClick={() => setShowHigherAlerts(true)} onKeyDown={(e) => {
		if (e.key === "Enter" || e.key === " ") setShowHigherAlerts(true);
	}} title="Click to manage Higher Alerts" className="bg-white rounded-2xl border border-slate-200/80 hover:border-rose-300 hover:shadow-md shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3 transition-all cursor-pointer group">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h2 className="text-[10.5px] font-extrabold tracking-wider text-slate-600 uppercase group-hover:text-rose-600 transition-colors">
                Higher Alerts ({detailedAlerts.length})
              </h2>
              <button type="button" onClick={(e) => {
		e.stopPropagation();
		setShowHigherAlerts(true);
	}} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sky-500/85 hover:bg-sky-500 text-white text-[10.5px] font-bold cursor-pointer">
                <Plus className="w-3 h-3" />
                Add Alert
              </button>
            </div>

            <div className="space-y-1.5">
              {detailedAlerts.slice(0, 2).map((al) => <div key={al.id} className={`p-2 rounded-xl border text-[11px] ${al.severity === "Critical" ? "bg-rose-50/80 border-rose-200/80" : "bg-amber-50/90 border-amber-200/70"}`}>
                  <div className="flex items-start gap-2">
                    <AlertTriangle className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${al.severity === "Critical" ? "text-rose-500" : "text-amber-600"}`} />
                    <span className="font-semibold text-slate-800 leading-snug">{al.title}</span>
                  </div>
                </div>)}
            </div>
          </div>

          {/* Diet Plan Summary (Clickable) */}
          <button type="button" onClick={() => {
		if (dietPlan && onViewFullPlan) onViewFullPlan(dietPlan);
	}} title="Click to view full meal plan" className="w-full text-left bg-white rounded-2xl border border-slate-200/80 hover:border-emerald-300 hover:shadow-md shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3 transition-all cursor-pointer group">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-[10.5px] font-extrabold tracking-wider text-slate-600 uppercase group-hover:text-emerald-700 transition-colors">
                Diet Plan Summary
              </h2>
              {dietPlan && <span className="text-[10px] font-bold text-emerald-700">Full Plan</span>}
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs mb-2">
              <div className="p-2 rounded-xl bg-rose-50/70">
                <div className="text-[10px] font-bold text-rose-600">Target Calories</div>
                <div className="text-sm font-extrabold text-slate-900">
                  {patient.calorieTarget.toLocaleString()} kcal
                </div>
              </div>
              <div className="p-2 rounded-xl bg-sky-50/70">
                <div className="text-[10px] font-bold text-blue-600">Target Protein</div>
                <div className="text-sm font-extrabold text-slate-900">{patient.proteinTarget} g</div>
              </div>
            </div>
            <p className="text-[11px] text-slate-600 leading-snug">
              {dietPlan?.clinicalNotes ?? "Balanced therapeutic diet tailored to inpatient clinical diagnosis."}
            </p>
          </button>

          {/* Radiology (Clickable) */}
          <button type="button" onClick={() => setShowRadiology(true)} title="Click to open Radiology & Imaging viewer" className="w-full flex-1 text-left bg-white rounded-2xl border border-slate-200/80 hover:border-sky-300 hover:shadow-md shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3 transition-all cursor-pointer group flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-[10.5px] font-extrabold tracking-wider text-slate-600 uppercase group-hover:text-sky-700 transition-colors">
                  Radiology
                </h2>
                <span className="text-[10px] font-bold text-sky-600">4 Scans</span>
              </div>
              <div className="space-y-2 text-[11px]">
                <div>
                  <div className="font-bold text-slate-800">Feeding Tube X-Ray</div>
                  <div className="text-slate-600 leading-snug">
                    Tip in gastric fundus; safe for enteral feeding.
                  </div>
                </div>
                <div>
                  <div className="font-bold text-slate-800">Gastric / GI Ultrasound</div>
                  <div className="text-slate-500">GRV &lt; 50 ml • Normal peristalsis</div>
                </div>
                <div>
                  <div className="font-bold text-slate-800">Abdo CT (L3 SMI)</div>
                  <div className="text-slate-500">SMI 41.2 cm²/m² • Visceral fat 112 cm²</div>
                </div>
                <div>
                  <div className="font-bold text-slate-800">DEXA Body Composition</div>
                  <div className="text-slate-500">Lean mass 18.4 kg • T-score -1.4</div>
                </div>
              </div>
            </div>
            <div className="pt-2 mt-2 border-t border-slate-100 flex items-center justify-between text-[10.5px] text-slate-500">
              <span className="truncate"><strong className="text-slate-700">Dx:</strong> {patient.diagnosis}</span>
              <span className="text-sky-600 font-bold shrink-0 ml-2">View →</span>
            </div>
          </button>
        </div>
      </div>

      {showVitalDetails && <VitalDetailsModal patient={patient} onClose={() => setShowVitalDetails(false)} />}

      {showRadiology && <RadiologyModal patient={patient} onClose={() => setShowRadiology(false)} />}

      {showLabsModal && <LaboratoryTestModal patient={patient} onClose={() => setShowLabsModal(false)} />}

      {showConsultationForm && <ConsultationFormModal patient={patient} onSaveNote={(noteText) => {
		const nowTime = new Date().toLocaleTimeString("en-US", {
			hour: "2-digit",
			minute: "2-digit",
			hour12: true
		});
		setMessages((prev) => [...prev, {
			sender: "Dietary Supervisor (DS)",
			text: noteText,
			time: nowTime
		}]);
	}} onClose={() => setShowConsultationForm(false)} />}

      {showHigherAlerts && <HigherAlertsModal patient={patient} alerts={detailedAlerts} onAddAlert={handleAddDetailedAlert} onToggleAck={(id) => setDetailedAlerts((prev) => prev.map((a) => a.id === id ? {
		...a,
		acknowledged: !a.acknowledged
	} : a))} onEscalate={(id) => setDetailedAlerts((prev) => prev.map((a) => a.id === id ? {
		...a,
		severity: "Critical"
	} : a))} onDismiss={(id) => setDetailedAlerts((prev) => prev.filter((a) => a.id !== id))} onClose={() => setShowHigherAlerts(false)} />}
    </div>;
};
