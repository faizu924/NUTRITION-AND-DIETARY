import React from "react";
import { AlertCircle, Apple, BedDouble, BellRing, CalendarClock, CheckCircle2, ClipboardList, Coffee, ConciergeBell, HeartPulse, Info, Salad, TriangleAlert, UserRound, Utensils } from "lucide-react";
import { DonutChart, ProgressRing } from "../components/Charts";
import { KpiCard } from "../components/KpiCard";
import { PageHeader } from "../components/PageHeader";
export const DashboardPage = ({ selectedWard, onWardChange, patients, dietPlans, wardMeals, schedules, onToggleScheduleStatus, alerts, onNavigate, onOpenCreateDietPlan, onSelectPatient }) => {
	const filteredPatients = selectedWard === "All Wards" ? patients : patients.filter((p) => p.ward === selectedWard);
	const filteredPlans = selectedWard === "All Wards" ? dietPlans : dietPlans.filter((d) => d.ward === selectedWard);
	const filteredWardMeals = selectedWard === "All Wards" ? wardMeals : wardMeals.filter((w) => w.ward === selectedWard);
	const filteredSchedules = selectedWard === "All Wards" ? schedules : schedules.filter((s) => s.ward === selectedWard);
	// Exact computed KPIs from patient & meal data
	const totalPatients = filteredPatients.length;
	const activeDietPlans = filteredPlans.filter((d) => d.status === "Active").length;
	const highNutritionRisk = filteredPatients.filter((p) => p.nutritionRisk === "High").length;
	const specialDiets = filteredPlans.filter((d) => d.category !== "Standard").length;
	const criticalCareInpatients = filteredPatients.filter((p) => [
		"ICU",
		"HDU",
		"CCU",
		"NICU"
	].includes(p.ward)).length;
	const bServed = filteredWardMeals.reduce((s, w) => s + w.breakfast.served, 0);
	const bTotal = filteredWardMeals.reduce((s, w) => s + w.breakfast.total, 0);
	const lServed = filteredWardMeals.reduce((s, w) => s + w.lunch.served, 0);
	const lTotal = filteredWardMeals.reduce((s, w) => s + w.lunch.total, 0);
	const sServed = filteredWardMeals.reduce((s, w) => s + w.snack.served, 0);
	const sTotal = filteredWardMeals.reduce((s, w) => s + w.snack.total, 0);
	const dServed = filteredWardMeals.reduce((s, w) => s + w.dinner.served, 0);
	const dTotal = filteredWardMeals.reduce((s, w) => s + w.dinner.total, 0);
	const totalMealsServed = bServed + lServed + sServed + dServed;
	const todayMeals = [
		{
			name: "Breakfast",
			served: bServed,
			total: bTotal,
			done: bServed >= bTotal && bTotal > 0,
			icon: Coffee,
			bg: "bg-emerald-50 text-emerald-600"
		},
		{
			name: "Lunch",
			served: lServed,
			total: lTotal,
			done: lServed >= lTotal && lTotal > 0,
			icon: Salad,
			bg: "bg-amber-50 text-amber-600"
		},
		{
			name: "Evening Snack",
			served: sServed,
			total: sTotal,
			done: sServed >= sTotal && sTotal > 0,
			icon: Apple,
			bg: "bg-rose-50 text-rose-500"
		},
		{
			name: "Dinner",
			served: dServed,
			total: dTotal,
			done: dServed >= dTotal && dTotal > 0,
			icon: ConciergeBell,
			bg: "bg-sky-50 text-sky-600"
		}
	];
	const pct = (served, total) => total ? Math.round(served / total * 100) : 0;
	const mealProgress = [
		{
			name: "Breakfast",
			served: bServed,
			total: bTotal,
			pct: pct(bServed, bTotal),
			color: "bg-emerald-400",
			icon: Coffee,
			bg: "bg-emerald-50 text-emerald-600"
		},
		{
			name: "Lunch",
			served: lServed,
			total: lTotal,
			pct: pct(lServed, lTotal),
			color: "bg-sky-400",
			icon: Salad,
			bg: "bg-amber-50 text-amber-600"
		},
		{
			name: "Evening Snack",
			served: sServed,
			total: sTotal,
			pct: pct(sServed, sTotal),
			color: "bg-amber-300",
			icon: Apple,
			bg: "bg-rose-50 text-rose-400"
		},
		{
			name: "Dinner",
			served: dServed,
			total: dTotal,
			pct: pct(dServed, dTotal),
			color: "bg-teal-400",
			icon: ConciergeBell,
			bg: "bg-sky-50 text-sky-600"
		}
	];
	// Exact Nutrition Summary donut from filteredPlans
	const planTotal = filteredPlans.length || 1;
	const countCat = (cat) => filteredPlans.filter((p) => p.category === cat).length;
	const hpCount = countCat("High Protein");
	const dmCount = countCat("Diabetic");
	const rnCount = countCat("Renal");
	const cdCount = countCat("Cardiac");
	const otherCount = filteredPlans.length - (hpCount + dmCount + rnCount + cdCount);
	const toPct = (n) => Math.round(n / planTotal * 100);
	const nutritionSegments = [
		{
			label: "High Protein",
			value: toPct(hpCount),
			color: "#34d399",
			displayValue: `${hpCount} pts`
		},
		{
			label: "Diabetic",
			value: toPct(dmCount),
			color: "#60a5fa",
			displayValue: `${dmCount} pts`
		},
		{
			label: "Cardiac",
			value: toPct(cdCount),
			color: "#fbbf24",
			displayValue: `${cdCount} pts`
		},
		{
			label: "Renal Diet",
			value: toPct(rnCount),
			color: "#38bdf8",
			displayValue: `${rnCount} pts`
		},
		{
			label: "Standard/Spec.",
			value: Math.max(0, 100 - toPct(hpCount) - toPct(dmCount) - toPct(cdCount) - toPct(rnCount)),
			color: "#cbd5e1",
			displayValue: `${otherCount} pts`
		}
	];
	const alertIcon = (type) => {
		switch (type) {
			case "urgent": return <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />;
			case "success": return <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />;
			case "info": return <Info className="w-5 h-5 text-blue-600 shrink-0" />;
			case "calendar": return <CalendarClock className="w-5 h-5 text-amber-500 shrink-0" />;
		}
	};
	return <div>
      <PageHeader title="Dietary & Nutrition Dashboard" breadcrumb="Dietary & Nutrition" selectedWard={selectedWard} onWardChange={onWardChange} ctaLabel="Create Diet Plan" onCtaClick={onOpenCreateDietPlan} />

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-2.5">
        <div onClick={() => onNavigate("patients")} className="cursor-pointer">
          <KpiCard label="Total Patients" value={totalPatients} trend="+8%" icon={<UserRound className="w-5 h-5 text-blue-600" />} iconBg="bg-blue-50" />
        </div>
        <div onClick={() => onNavigate("diet-plans")} className="cursor-pointer">
          <KpiCard label="Active Diet Plans" value={activeDietPlans} trend={`${Math.round(activeDietPlans / (filteredPlans.length || 1) * 100)}%`} icon={<Utensils className="w-5 h-5 text-sky-600" />} iconBg="bg-sky-50" />
        </div>
        <div onClick={() => onNavigate("meal-service")} className="cursor-pointer">
          <KpiCard label="Meals Served" value={totalMealsServed} trend="+12%" icon={<ConciergeBell className="w-5 h-5 text-amber-600" />} iconBg="bg-amber-50" />
        </div>
        <div onClick={() => onNavigate("patients")} className="cursor-pointer">
          <KpiCard label="High Nutrition Risk" value={highNutritionRisk} icon={<HeartPulse className="w-5 h-5 text-rose-600" />} iconBg="bg-rose-50" />
        </div>
        <div onClick={() => onNavigate("diet-plans")} className="cursor-pointer">
          <KpiCard label="Special Diet" value={specialDiets} icon={<TriangleAlert className="w-5 h-5 text-orange-600" />} iconBg="bg-orange-50" />
        </div>
        <div onClick={() => onNavigate("meal-service")} className="cursor-pointer">
          <KpiCard label="Critical Care Units" value={criticalCareInpatients} icon={<BedDouble className="w-5 h-5 text-indigo-600" />} iconBg="bg-indigo-50" />
        </div>
      </div>

      {/* Middle Row: 3 Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 mb-2.5">
        {/* Today's Meal Service */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-extrabold text-slate-900">Today's Meal Service</h2>
            <button type="button" onClick={() => onNavigate("meal-service")} className="text-xs font-bold text-blue-700 hover:underline cursor-pointer">
              View All
            </button>
          </div>

          <div className="divide-y divide-slate-100 flex-1 flex flex-col justify-between">
            {todayMeals.map((m) => {
		const Icon = m.icon;
		return <button key={m.name} type="button" onClick={() => onNavigate("meal-service")} className="w-full py-1.5 px-1 -mx-1 rounded-lg hover:bg-slate-50 flex items-center justify-between gap-2 cursor-pointer text-left transition-colors">
                  <div className="flex items-center gap-2">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${m.bg}`}>
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs font-semibold text-slate-800">{m.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-700">
                      {m.served} / {m.total}
                    </span>
                    {m.done ? <CheckCircle2 className="w-4 h-4 text-emerald-600 fill-emerald-600/15" /> : <ProgressRing value={m.served} total={m.total} size={20} />}
                  </div>
                </button>;
	})}
          </div>
        </div>

        {/* Patient Diet Schedule (Today) */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-extrabold text-slate-900">
              Patient Diet Schedule (Today)
            </h2>
            <button type="button" onClick={() => onNavigate("patients")} className="text-xs font-bold text-blue-700 hover:underline cursor-pointer">
              View All ({filteredSchedules.length})
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/90 text-[11px] font-bold text-slate-600 rounded-lg">
                  <th className="py-1.5 px-3 rounded-l-lg">Patient</th>
                  <th className="py-1.5 px-2">Ward/Bed</th>
                  <th className="py-1.5 px-2">Diet Type</th>
                  <th className="py-1.5 px-2">Meal Plan</th>
                  <th className="py-1.5 px-3 rounded-r-lg text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredSchedules.slice(0, 5).map((row) => <tr key={row.id} onClick={() => onSelectPatient(row.uhid)} className="hover:bg-emerald-50/50 transition-colors cursor-pointer">
                    <td className="py-1.5 px-3 font-bold text-slate-900 whitespace-nowrap">
                      <span className="hover:text-emerald-700 hover:underline">
                        {row.patientName}
                      </span>
                    </td>
                    <td className="py-1.5 px-2 font-semibold text-blue-800 whitespace-nowrap">
                      {row.wardBed}
                    </td>
                    <td className="py-1.5 px-2 font-semibold text-slate-700 whitespace-nowrap">
                      {row.dietType}
                    </td>
                    <td className="py-1.5 px-2 font-semibold text-slate-700 whitespace-nowrap">
                      {row.mealPlan}
                    </td>
                    <td className="py-1.5 px-3 text-right" onClick={(e) => e.stopPropagation()}>
                      <button type="button" onClick={() => onToggleScheduleStatus(row.id)} title="Click to toggle meal status" className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold cursor-pointer transition-colors ${row.status === "Served" ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200" : "bg-amber-100 text-amber-800 hover:bg-amber-200"}`}>
                        {row.status}
                      </button>
                    </td>
                  </tr>)}
              </tbody>
            </table>
          </div>
        </div>

        {/* Nutrition Summary (Today) */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3 flex flex-col justify-between">
          <h2 className="text-sm font-extrabold text-slate-900 mb-2">
            Nutrition Summary (Today)
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 flex-1">
            <DonutChart segments={nutritionSegments} centerValue={String(totalMealsServed)} centerLabel="Meals" size={130} strokeWidth={20} />
            <div className="space-y-1.5 w-full sm:flex-1 min-w-0">
              {nutritionSegments.map((s) => <div key={s.label} className="flex items-center justify-between gap-1.5 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700 truncate">
                    <span className="w-2.5 h-2.5 rounded-xs shrink-0" style={{ backgroundColor: s.color }} />
                    <span className="truncate">{s.label}</span>
                  </span>
                  <span className="font-bold text-slate-900 shrink-0">{s.value}%</span>
                </div>)}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: 2 Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5">
        {/* Meal Preparation Status */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3">
          <div className="flex items-center gap-2 mb-2">
            <ClipboardList className="w-4 h-4 text-slate-700" />
            <h2 className="text-sm font-extrabold text-slate-900">Meal Preparation Status</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {mealProgress.map((item) => {
		const Icon = item.icon;
		return <button key={item.name} type="button" onClick={() => onNavigate("meal-service")} className="w-full text-left py-1.5 flex items-center gap-3.5 relative group cursor-pointer hover:bg-slate-50/70 rounded-lg px-1 -mx-1 transition-colors">
                  <div className="flex items-center gap-2 w-28 sm:w-32 shrink-0">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${item.bg}`}>
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs font-bold text-slate-800">{item.name}</span>
                  </div>
                  <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden relative">
                    <div className={`h-full rounded-full ${item.color} transition-all duration-300 group-hover:brightness-110`} style={{ width: `${item.pct}%` }} />
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-bold w-11 text-center">
                    {item.pct}%
                  </span>
                  <div className="hidden group-hover:block absolute -top-7 left-1/2 -translate-x-1/2 z-20 bg-slate-900 text-white text-[10.5px] font-semibold px-2.5 py-1 rounded-lg shadow-lg whitespace-nowrap pointer-events-none">
                    {item.name}: {item.served} / {item.total} meals ({item.pct}%)
                  </div>
                </button>;
	})}
          </div>
        </div>

        {/* Alerts & Follow-ups */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <BellRing className="w-4 h-4 text-slate-700" />
              <h2 className="text-sm font-extrabold text-slate-900">Alerts &amp; Follow-ups</h2>
            </div>
            <button type="button" onClick={() => onNavigate("patients")} className="text-xs font-bold text-blue-700 hover:underline cursor-pointer">
              View All
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {alerts.map((al) => <button key={al.id} type="button" onClick={() => {
		if (al.patientUhid) onSelectPatient(al.patientUhid);
	}} className={`w-full py-1.5 px-1.5 -mx-1.5 rounded-xl flex items-center justify-between gap-3 text-left ${al.patientUhid ? "hover:bg-emerald-50/50 cursor-pointer" : ""}`}>
                <div className="flex items-center gap-2 min-w-0">
                  {alertIcon(al.type)}
                  <span className="text-xs font-semibold text-slate-800 truncate">{al.title}</span>
                </div>
                <span className="text-xs font-bold text-slate-600 whitespace-nowrap">{al.time}</span>
              </button>)}
          </div>
        </div>
      </div>
    </div>;
};
