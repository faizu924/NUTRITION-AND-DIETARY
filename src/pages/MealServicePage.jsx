import React, { useState } from "react";
import { AlertCircle, Apple, ArrowRight, Baby, BedDouble, BellRing, Building2, CheckCircle2, Coffee, ConciergeBell, Droplet, Dumbbell, HeartPulse, MoreHorizontal, Salad, ShoppingCart, TriangleAlert, Utensils } from "lucide-react";
import { KpiCard } from "../components/KpiCard";
import { PageHeader } from "../components/PageHeader";
export const MealServicePage = ({ selectedWard, onWardChange, wardMeals, dietPlans, alerts, onOpenCreateSchedule, onOpenFullMenu, onSelectPatient, onBack, backLabel }) => {
	const [mealFilter, setMealFilter] = useState("All Meals");
	const filteredWards = selectedWard === "All Wards" ? wardMeals : wardMeals.filter((w) => w.ward === selectedWard);
	const wardPlans = selectedWard === "All Wards" ? dietPlans : dietPlans.filter((d) => d.ward === selectedWard);
	const totalPatients = filteredWards.reduce((s, w) => s + w.patients, 0);
	const totalMealsPlanned = totalPatients * 4;
	const totalMealsDistributed = filteredWards.reduce((s, w) => s + w.breakfast.served + w.lunch.served + w.snack.served + w.dinner.served, 0);
	const pendingService = Math.max(0, totalMealsPlanned - totalMealsDistributed);
	const mealsPrepared = totalMealsPlanned;
	const mealsConsumed = Math.max(0, totalMealsDistributed - 1);
	const specialPlans = wardPlans.filter((d) => d.category !== "Standard");
	const specialDietMeals = specialPlans.length * 4;
	const countCat = (cat) => wardPlans.filter((d) => d.category === cat).length;
	const wardIcon = (ward) => {
		switch (ward) {
			case "ICU":
			case "HDU": return <BedDouble className="w-4 h-4 text-blue-600" />;
			case "CCU": return <HeartPulse className="w-4 h-4 text-orange-600" />;
			case "NICU": return <Baby className="w-4 h-4 text-teal-600" />;
			default: return <Building2 className="w-4 h-4 text-indigo-600" />;
		}
	};
	const renderFraction = (cell) => {
		const complete = cell.served >= cell.total;
		return <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
        <span>
          {cell.served}/{cell.total}
        </span>
        {complete ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <span className="text-amber-500 font-bold text-xs">⏳</span>}
      </span>;
	};
	const pipelineStages = [
		{
			label: "Planning",
			count: totalMealsPlanned,
			bg: "bg-emerald-50 text-emerald-800",
			iconColor: "text-emerald-600"
		},
		{
			label: "Preparation",
			count: mealsPrepared,
			bg: "bg-emerald-50 text-emerald-800",
			iconColor: "text-emerald-600"
		},
		{
			label: "Packaging",
			count: mealsPrepared,
			bg: "bg-emerald-50 text-emerald-800",
			iconColor: "text-emerald-600"
		},
		{
			label: "Distribution",
			count: totalMealsDistributed,
			bg: "bg-sky-50 text-blue-800",
			iconColor: "text-blue-600"
		},
		{
			label: "Completed",
			count: mealsConsumed,
			bg: "bg-slate-100 text-slate-700",
			iconColor: "text-slate-500"
		}
	];
	const specialDiets = [
		{
			label: "High Protein Diet",
			count: countCat("High Protein"),
			icon: Dumbbell,
			color: "text-emerald-600"
		},
		{
			label: "Cardiac Diet",
			count: countCat("Cardiac"),
			icon: HeartPulse,
			color: "text-rose-500"
		},
		{
			label: "Diabetic Diet",
			count: countCat("Diabetic"),
			icon: Droplet,
			color: "text-rose-500"
		},
		{
			label: "Special / Low Na",
			count: countCat("Special"),
			icon: ConciergeBell,
			color: "text-slate-600"
		},
		{
			label: "Renal Diet",
			count: countCat("Renal"),
			icon: Salad,
			color: "text-rose-400"
		},
		{
			label: "Standard Diet",
			count: countCat("Standard"),
			icon: MoreHorizontal,
			color: "text-slate-500"
		}
	];
	return <div>
      <PageHeader title="Meal Service - Nutrition Management" breadcrumb="Dietary & Nutrition > Meal Service" selectedWard={selectedWard} onWardChange={onWardChange} ctaLabel="Create Meal Schedule" onCtaClick={onOpenCreateSchedule} onBack={onBack} backLabel={backLabel} />

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-3.5">
        <KpiCard label="Total Meals (Today)" value={totalMealsPlanned} trend="+12%" icon={<ConciergeBell className="w-5 h-5 text-amber-600" />} iconBg="bg-amber-50" />
        <KpiCard label="Meals Prepared" value={mealsPrepared} icon={<Utensils className="w-5 h-5 text-blue-600" />} iconBg="bg-blue-50" />
        <KpiCard label="Meals Distributed" value={totalMealsDistributed} icon={<ShoppingCart className="w-5 h-5 text-indigo-600" />} iconBg="bg-indigo-50" />
        <KpiCard label="Meals Consumed" value={mealsConsumed} icon={<CheckCircle2 className="w-5 h-5 text-emerald-600" />} iconBg="bg-emerald-50" />
        <KpiCard label="Pending Service" value={pendingService} icon={<TriangleAlert className="w-5 h-5 text-rose-600" />} iconBg="bg-rose-50" />
        <KpiCard label="Special Diet Meals" value={specialDietMeals} icon={<ConciergeBell className="w-5 h-5 text-sky-600" />} iconBg="bg-sky-50" />
      </div>

      {/* Middle Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 mb-3.5">
        {/* Left: Today's Meal Service Table */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-4 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-base font-extrabold text-slate-900">Today's Meal Service</h2>
              <div className="flex flex-wrap items-center gap-1">
                {[
		"All Meals",
		"Breakfast",
		"Lunch",
		"Evening Snack",
		"Dinner"
	].map((f) => <button key={f} type="button" onClick={() => setMealFilter(f)} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${mealFilter === f ? "bg-teal-600/85 text-white" : "bg-slate-100/80 text-slate-700 hover:bg-slate-200/70"}`}>
                      {f}
                    </button>)}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-bold text-slate-600">
                    <th className="py-2.5 px-3 rounded-l-lg">Ward / Unit</th>
                    <th className="py-2.5 px-2">Patients</th>
                    {(mealFilter === "All Meals" || mealFilter === "Breakfast") && <th className="py-2.5 px-2">Breakfast</th>}
                    {(mealFilter === "All Meals" || mealFilter === "Lunch") && <th className="py-2.5 px-2">Lunch</th>}
                    {(mealFilter === "All Meals" || mealFilter === "Evening Snack") && <th className="py-2.5 px-2">Snack</th>}
                    {(mealFilter === "All Meals" || mealFilter === "Dinner") && <th className="py-2.5 px-2">Dinner</th>}
                    <th className="py-2.5 px-3 rounded-r-lg text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filteredWards.map((row) => <tr key={row.ward} onClick={() => onWardChange(selectedWard === row.ward ? "All Wards" : row.ward)} title="Click to filter by this ward" className="hover:bg-emerald-50/50 cursor-pointer transition-colors">
                      <td className="py-3 px-3 font-bold text-slate-900">
                        <span className="inline-flex items-center gap-2">
                          <span className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center">
                            {wardIcon(row.ward)}
                          </span>
                          {row.ward}
                        </span>
                      </td>
                      <td className="py-3 px-2 font-bold text-slate-800">{row.patients}</td>
                      {(mealFilter === "All Meals" || mealFilter === "Breakfast") && <td className="py-3 px-2">{renderFraction(row.breakfast)}</td>}
                      {(mealFilter === "All Meals" || mealFilter === "Lunch") && <td className="py-3 px-2">{renderFraction(row.lunch)}</td>}
                      {(mealFilter === "All Meals" || mealFilter === "Evening Snack") && <td className="py-3 px-2">{renderFraction(row.snack)}</td>}
                      {(mealFilter === "All Meals" || mealFilter === "Dinner") && <td className="py-3 px-2">{renderFraction(row.dinner)}</td>}
                      <td className="py-3 px-3 text-right">
                        <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${row.status === "Completed" ? "bg-emerald-100 text-emerald-800" : "bg-sky-100 text-blue-800"}`}>
                          {row.status}
                        </span>
                      </td>
                    </tr>)}
                </tbody>
              </table>
            </div>
          </div>

          <div className="pt-3 mt-2 border-t border-slate-100 text-xs text-slate-500 font-medium">
            Showing {filteredWards.length} of {wardMeals.length} wards ({totalPatients} patients)
          </div>
        </div>

        {/* Right: Today's Menu & Special Diet Service */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-[15px] font-extrabold text-slate-900">Today's Menu</h2>
              <button type="button" onClick={onOpenFullMenu} className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[11px] font-bold cursor-pointer">
                View Full Menu
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
		{
			title: "Breakfast",
			time: "7:00 – 8:00 AM",
			items: "Oats, Boiled Egg, Milk",
			bg: "bg-sky-50/70",
			icon: Coffee,
			iconColor: "text-sky-600"
		},
		{
			title: "Lunch",
			time: "12:00 – 1:00 PM",
			items: "Brown Rice, Dal, Vegetables, Curd",
			bg: "bg-amber-50/70",
			icon: Salad,
			iconColor: "text-emerald-600"
		},
		{
			title: "Evening Snack",
			time: "4:00 – 4:30 PM",
			items: "Fruit, Protein Drink",
			bg: "bg-rose-50/70",
			icon: Apple,
			iconColor: "text-rose-500"
		},
		{
			title: "Dinner",
			time: "7:00 – 8:00 PM",
			items: "Chapati, Vegetable, Soup",
			bg: "bg-slate-50",
			icon: ConciergeBell,
			iconColor: "text-teal-700"
		}
	].map((m) => {
		const Icon = m.icon;
		return <button key={m.title} type="button" onClick={onOpenFullMenu} className={`p-2.5 rounded-xl text-center hover:ring-1 hover:ring-emerald-300 transition-all cursor-pointer ${m.bg}`}>
                    <Icon className={`w-5 h-5 mx-auto mb-1 ${m.iconColor}`} />
                    <div className="text-[11px] font-extrabold text-slate-900">{m.title}</div>
                    <div className="text-[10px] font-semibold text-slate-600 mt-0.5">{m.time}</div>
                    <div className="text-[10px] text-slate-500 mt-1 leading-snug">{m.items}</div>
                  </button>;
	})}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-4 flex-1">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-[15px] font-extrabold text-slate-900">
                Diet Breakdown ({wardPlans.length} Patients)
              </h2>
              <button type="button" onClick={onOpenFullMenu} className="text-xs font-bold text-blue-700 hover:underline cursor-pointer">
                View All
              </button>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {specialDiets.map((s) => {
		const Icon = s.icon;
		return <div key={s.label} className="flex items-center justify-between py-1.5 border-b border-slate-100 text-xs">
                    <span className="inline-flex items-center gap-2 font-semibold text-slate-700">
                      <Icon className={`w-4 h-4 ${s.color}`} />
                      <span>{s.label}</span>
                    </span>
                    <span className="font-extrabold text-slate-900">{s.count}</span>
                  </div>;
	})}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Meal Preparation Status Pipeline */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-4">
          <h2 className="text-[15px] font-extrabold text-slate-900 mb-4">
            Meal Preparation Status
          </h2>
          <div className="flex flex-wrap items-center justify-between gap-2">
            {pipelineStages.map((st, idx) => <React.Fragment key={st.label}>
                <div className="flex flex-col items-center">
                  <span className="text-xs font-bold text-slate-700 mb-1.5 inline-flex items-center gap-1">
                    <CheckCircle2 className={`w-3.5 h-3.5 ${st.iconColor}`} />
                    {st.label}
                  </span>
                  <div className={`px-5 py-2 rounded-full text-base font-extrabold ${st.bg}`}>
                    {st.count}
                  </div>
                </div>
                {idx < pipelineStages.length - 1 && <ArrowRight className="w-4 h-4 text-slate-400 hidden sm:block mt-5" />}
              </React.Fragment>)}
          </div>
        </div>

        {/* Alerts & Tasks */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <BellRing className="w-4 h-4 text-slate-700" />
              <h2 className="text-[15px] font-extrabold text-slate-900">Alerts &amp; Tasks</h2>
            </div>
            <span className="text-xs font-bold text-blue-700">Live</span>
          </div>
          <div className="divide-y divide-slate-100">
            {alerts.map((al) => <button key={al.id} type="button" onClick={() => {
		if (al.patientUhid) {
			onSelectPatient(al.patientUhid);
		} else {
			onOpenCreateSchedule();
		}
	}} className="w-full py-2.5 px-1.5 -mx-1.5 rounded-xl flex items-center justify-between gap-3 text-xs text-left hover:bg-emerald-50/50 cursor-pointer">
                <span className="inline-flex items-center gap-2.5 font-semibold text-slate-800">
                  {al.type === "urgent" ? <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" /> : <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                  <span>{al.title}</span>
                </span>
                <span className="font-bold text-slate-600 whitespace-nowrap">{al.time}</span>
              </button>)}
          </div>
        </div>
      </div>
    </div>;
};
