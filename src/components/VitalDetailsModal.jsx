import React, { useState } from "react";
import { Activity, ArrowLeft, Calendar, Heart, HeartPulse, Scale, ShieldCheck, Thermometer, Wind, X } from "lucide-react";
const TrendComparisonChart = ({ title, prevVal, latestVal, prevVal2, latestVal2, prevDate, latestDate }) => {
	const allVals = [
		prevVal,
		latestVal,
		...prevVal2 !== undefined && latestVal2 !== undefined ? [prevVal2, latestVal2] : []
	];
	const min = Math.min(...allVals) - 2;
	const max = Math.max(...allVals) + 2;
	const range = Math.max(1, max - min);
	const toY = (v) => 56 - (v - min) / range * 40;
	const yPrev1 = toY(prevVal);
	const yLat1 = toY(latestVal);
	const yPrev2 = prevVal2 !== undefined ? toY(prevVal2) : undefined;
	const yLat2 = latestVal2 !== undefined ? toY(latestVal2) : undefined;
	return <div className="h-full flex flex-col justify-between">
      <div className="text-xs font-bold text-slate-800 mb-2">{title}</div>
      <div className="rounded-xl bg-slate-50/70 border border-slate-100 px-4 py-3 flex-1 flex flex-col justify-between">
        <svg viewBox="0 0 260 72" className="w-full h-20 overflow-visible">
          {[
		16,
		36,
		56
	].map((y) => <line key={y} x1="12" y1={y} x2="248" y2={y} stroke="#e2e8f0" strokeDasharray="3 3" strokeWidth="1" />)}
          <line x1="28" y1={yPrev1} x2="232" y2={yLat1} stroke="#0284c7" strokeWidth="2.5" />
          <circle cx="28" cy={yPrev1} r="4.5" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
          <circle cx="232" cy={yLat1} r="4.5" fill="#ffffff" stroke="#9333ea" strokeWidth="2.5" />

          {yPrev2 !== undefined && yLat2 !== undefined && <>
              <line x1="28" y1={yPrev2} x2="232" y2={yLat2} stroke="#e11d48" strokeWidth="2.5" />
              <circle cx="28" cy={yPrev2} r="4.5" fill="#ffffff" stroke="#e11d48" strokeWidth="2.5" />
              <circle cx="232" cy={yLat2} r="4.5" fill="#ffffff" stroke="#be123c" strokeWidth="2.5" />
            </>}
        </svg>
        <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium mt-1">
          <span>{prevDate}</span>
          <span>{latestDate}</span>
        </div>
      </div>
    </div>;
};
export const VitalDetailsModal = ({ patient, onClose }) => {
	const [mode, setMode] = useState("present");
	const initial = patient.name.replace(/^(Mr\.|Mrs\.|Ms\.|Dr\.|Baby)\s*/i, "")[0]?.toUpperCase() || "P";
	const latestDate = patient.lastScreened || "29 Dec 2026";
	const prevDate = "22 Dec 2026";
	const bpStr = patient.bp ?? (patient.ward === "ICU" ? "114/74" : "122/80");
	const [sys, dia] = bpStr.split("/").map(Number);
	const prevSys = sys - 4;
	const prevDia = dia - 2;
	const pulse = patient.pulse ?? (patient.ward === "NICU" ? 128 : 76);
	const prevPulse = pulse + 3;
	const weight = patient.weightKg ?? (patient.ward === "NICU" ? 3.2 : Number((patient.bmi * 2.8).toFixed(1)));
	const prevWeight = Number((weight + .6).toFixed(1));
	const temp = patient.tempF ?? 98.6;
	const prevTemp = Number((temp + .6).toFixed(1));
	const bmi = patient.bmi;
	const prevBmi = Number((bmi + .2).toFixed(1));
	const spo2 = patient.spo2 ?? 99;
	const prevSpo2 = Math.max(90, spo2 - 1);
	const vitals = [
		{
			key: "bp",
			title: "Blood Pressure (BP)",
			subtitle: "Recorded blood pressure measurement.",
			unit: "mmHg",
			latestDisplay: `${sys}/${dia}`,
			prevDisplay: `${prevSys}/${prevDia}`,
			latestNum: sys,
			prevNum: prevSys,
			latestNum2: dia,
			prevNum2: prevDia,
			changeText: `+4/+2 mmHg`,
			status: sys >= 130 ? "Elevated" : "Normal",
			icon: Heart,
			iconBg: "bg-rose-50",
			iconColor: "text-rose-500"
		},
		{
			key: "pulse",
			title: "Heart Rate (Pulse)",
			subtitle: "Recorded heart rate measurement.",
			unit: "bpm",
			latestDisplay: String(pulse),
			prevDisplay: String(prevPulse),
			latestNum: pulse,
			prevNum: prevPulse,
			changeText: `${pulse - prevPulse} bpm`,
			status: pulse > 100 && patient.ward !== "NICU" ? "Elevated" : "Normal",
			icon: HeartPulse,
			iconBg: "bg-sky-50",
			iconColor: "text-sky-600"
		},
		{
			key: "weight",
			title: "Weight",
			subtitle: "Recorded body weight measurement.",
			unit: "kg",
			latestDisplay: String(weight),
			prevDisplay: String(prevWeight),
			latestNum: weight,
			prevNum: prevWeight,
			changeText: `-0.6 kg`,
			status: "Normal",
			icon: Scale,
			iconBg: "bg-emerald-50",
			iconColor: "text-emerald-600"
		},
		{
			key: "temp",
			title: "Temperature",
			subtitle: "Recorded body temperature measurement.",
			unit: "°F",
			latestDisplay: String(temp),
			prevDisplay: String(prevTemp),
			latestNum: temp,
			prevNum: prevTemp,
			changeText: `-0.6 °F`,
			status: temp > 99.5 ? "Elevated" : "Normal",
			icon: Thermometer,
			iconBg: "bg-amber-50",
			iconColor: "text-amber-600"
		},
		{
			key: "bmi",
			title: "BMI",
			subtitle: "Body Mass Index calculated from recorded measurements.",
			unit: "kg/m²",
			latestDisplay: String(bmi),
			prevDisplay: String(prevBmi),
			latestNum: bmi,
			prevNum: prevBmi,
			changeText: `-0.2 kg/m²`,
			status: bmi >= 25 ? "Elevated" : bmi < 18.5 ? "Low" : "Normal",
			icon: Activity,
			iconBg: "bg-pink-50",
			iconColor: "text-pink-600"
		},
		{
			key: "spo2",
			title: "SpO2",
			subtitle: "Peripheral capillary oxygen saturation.",
			unit: "%",
			latestDisplay: String(spo2),
			prevDisplay: String(prevSpo2),
			latestNum: spo2,
			prevNum: prevSpo2,
			changeText: `+${spo2 - prevSpo2}%`,
			status: spo2 < 94 ? "Low" : "Normal",
			icon: Wind,
			iconBg: "bg-teal-50",
			iconColor: "text-teal-600"
		}
	];
	const statusPillClass = (s) => {
		if (s === "Elevated") return "bg-amber-100 text-amber-800";
		if (s === "Low") return "bg-rose-100 text-rose-700";
		return "bg-sky-100 text-sky-700";
	};
	return <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-xs p-3 sm:p-5">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl flex flex-col max-h-[90vh] overflow-hidden">
        {/* Top Header */}
        <div className="px-5 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Vital Details</h2>
              <p className="text-xs text-slate-500">
                Track and monitor all vital signs for this patient.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setMode("previous")} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${mode === "previous" ? "bg-sky-50 border-sky-300 text-sky-800" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
              <ArrowLeft className="w-3.5 h-3.5" />
              Previous
            </button>
            <button type="button" onClick={() => setMode("present")} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${mode === "present" ? "bg-sky-50 border-sky-300 text-sky-800" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
              <Activity className="w-3.5 h-3.5" />
              Present
            </button>
            <button type="button" onClick={() => setMode("compare")} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${mode === "compare" ? "bg-purple-50 border-purple-400 text-purple-800" : "bg-white border-slate-200 text-purple-700 hover:bg-purple-50/40"}`}>
              <Activity className="w-3.5 h-3.5" />
              Compare
            </button>
            <button type="button" onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer ml-1">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 overflow-y-auto space-y-4 bg-slate-50/40 flex-1">
          {/* Patient Info Strip */}
          <div className="bg-white rounded-2xl border border-slate-200/80 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-sm font-extrabold text-slate-700">
                {initial}
              </div>
              <div>
                <div className="text-sm font-extrabold text-slate-900">{patient.name}</div>
                <div className="text-xs text-slate-500">
                  UHID: {patient.uhid} | Age: {patient.age} Y | Gender: {patient.gender}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl border border-slate-200 bg-white font-semibold text-slate-700">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                Latest: {latestDate}
              </span>
              <span className="px-3 py-1 rounded-xl bg-emerald-100 text-emerald-800 font-bold">
                6 readings
              </span>
            </div>
          </div>

          {/* Mode Subtitle Strip */}
          <div className="bg-white rounded-xl border border-slate-200/80 px-4 py-2.5 flex items-center justify-between text-xs">
            <span className="font-bold text-teal-800">
              {mode === "present" && "Present visit – Current vital readings and latest trend."}
              {mode === "previous" && "Previous visit – Baseline vital readings recorded earlier."}
              {mode === "compare" && "Comparing previous record with latest record"}
            </span>
            {mode === "compare" && <div className="flex items-center gap-3 font-semibold">
                <span className="text-sky-600">— Previous</span>
                <span className="text-purple-600">— Latest</span>
              </div>}
          </div>

          {/* Vital Cards */}
          {vitals.map((v) => {
		const Icon = v.icon;
		return <div key={v.key} className="bg-white rounded-2xl border border-slate-200/80 p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center ${v.iconBg}`}>
                    <Icon className={`w-4 h-4 ${v.iconColor}`} />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-slate-900">{v.title}</div>
                    <div className="text-xs text-slate-500">{v.subtitle}</div>
                  </div>
                </div>

                {mode !== "compare" ? <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-xl bg-slate-50/70 border border-slate-100 p-4 text-center">
                      <div className="text-xs text-slate-500 font-medium">
                        {mode === "present" ? "Latest reading" : "Previous reading"}
                      </div>
                      <div className="text-2xl font-extrabold text-rose-600 mt-1">
                        {mode === "present" ? v.latestDisplay : v.prevDisplay}{" "}
                        <span className="text-xs font-semibold text-slate-500">{v.unit}</span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1">
                        {mode === "present" ? latestDate : prevDate}
                      </div>
                    </div>

                    <div className="rounded-xl bg-slate-50/70 border border-slate-100 p-4 text-center flex flex-col items-center justify-center">
                      <div className="text-xs text-slate-500 font-medium">Clinical status</div>
                      <span className={`mt-2 px-3 py-0.5 rounded-full text-xs font-bold ${statusPillClass(v.status)}`}>
                        {v.status}
                      </span>
                      <div className="text-[11px] text-slate-400 mt-1.5">
                        {mode === "present" ? latestDate : prevDate}
                      </div>
                    </div>
                  </div> : <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
                    <div className="lg:col-span-6 space-y-2.5">
                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="rounded-xl bg-slate-50/70 border border-slate-100 p-3 text-center">
                          <div className="text-[11px] text-slate-500">Latest reading</div>
                          <div className="text-lg font-extrabold text-rose-600 mt-0.5">
                            {v.latestDisplay}{" "}
                            <span className="text-[11px] font-medium text-slate-500">{v.unit}</span>
                          </div>
                          <div className="text-[10px] text-slate-400 mt-0.5">{latestDate}</div>
                        </div>

                        <div className="rounded-xl bg-slate-50/70 border border-slate-100 p-3 text-center">
                          <div className="text-[11px] text-slate-500">Previous reading</div>
                          <div className="text-lg font-extrabold text-sky-700 mt-0.5">
                            {v.prevDisplay}{" "}
                            <span className="text-[11px] font-medium text-slate-500">{v.unit}</span>
                          </div>
                          <div className="text-[10px] text-slate-400 mt-0.5">{prevDate}</div>
                        </div>
                      </div>

                      <div className="rounded-xl bg-emerald-50/80 border border-emerald-100 p-3 text-center">
                        <div className="text-[11px] text-slate-500">Change</div>
                        <div className="text-sm font-extrabold text-emerald-800 mt-0.5">
                          {v.changeText}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5">Latest vs previous</div>
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      <TrendComparisonChart title={`${v.title} Trend (${v.unit})`} prevVal={v.prevNum} latestVal={v.latestNum} prevVal2={v.prevNum2} latestVal2={v.latestNum2} prevDate={prevDate} latestDate={latestDate} />
                    </div>
                  </div>}
              </div>;
	})}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-slate-100 bg-white flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <ShieldCheck className="w-4 h-4 text-slate-400" />
            <span>
              {mode === "compare" ? "Blue: previous | Purple: latest" : "Present visit | Normal / Critical status"}
            </span>
          </div>
          <button type="button" onClick={onClose} className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs cursor-pointer">
            Done
          </button>
        </div>
      </div>
    </div>;
};
