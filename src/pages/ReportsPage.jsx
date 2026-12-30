import React from "react";
import { Award, BarChart3, CheckCircle2, ClipboardCheck, Download, Package, Trash2, Utensils } from "lucide-react";
import { AreaTrendChart, DonutChart, SingleBarChart } from "../components/Charts";
import { KpiCard } from "../components/KpiCard";
import { PageHeader } from "../components/PageHeader";
export const ReportsPage = ({ selectedWard, onWardChange, patients, dietPlans, wardMeals, onBack, backLabel }) => {
	const wardPatients = selectedWard === "All Wards" ? patients : patients.filter((p) => p.ward === selectedWard);
	const wardPlans = selectedWard === "All Wards" ? dietPlans : dietPlans.filter((d) => d.ward === selectedWard);
	const filteredWards = selectedWard === "All Wards" ? wardMeals : wardMeals.filter((w) => w.ward === selectedWard);
	const totalPatients = wardPatients.length;
	const activeCount = wardPlans.filter((d) => d.status === "Active").length;
	const compliancePct = wardPlans.length ? Math.round(activeCount / wardPlans.length * 100) : 0;
	const dailyMealsServed = filteredWards.reduce((s, w) => s + w.breakfast.served + w.lunch.served + w.snack.served + w.dinner.served, 0);
	const monthlyMealsServed = dailyMealsServed * 28;
	const bCount = filteredWards.reduce((s, w) => s + w.breakfast.served, 0);
	const lCount = filteredWards.reduce((s, w) => s + w.lunch.served, 0);
	const snCount = filteredWards.reduce((s, w) => s + w.snack.served, 0);
	const dCount = filteredWards.reduce((s, w) => s + w.dinner.served, 0);
	const mealDenom = bCount + lCount + snCount + dCount || 1;
	const bPct = Math.round(bCount / mealDenom * 100);
	const lPct = Math.round(lCount / mealDenom * 100);
	const snPct = Math.round(snCount / mealDenom * 100);
	const dPct = Math.max(0, 100 - bPct - lPct - snPct);
	const mealDistSegments = [
		{
			label: "Breakfast",
			value: bPct,
			color: "#60a5fa"
		},
		{
			label: "Lunch",
			value: lPct,
			color: "#34d399"
		},
		{
			label: "Evening Snack",
			value: snPct,
			color: "#fde047"
		},
		{
			label: "Dinner",
			value: dPct,
			color: "#93c5fd"
		}
	];
	const countCat = (cat) => wardPlans.filter((d) => d.category === cat).length;
	const hpCount = countCat("High Protein");
	const dmCount = countCat("Diabetic");
	const rnCount = countCat("Renal");
	const cdCount = countCat("Cardiac");
	const spCount = countCat("Special");
	const dietPlanUsage = [
		{
			label: "High Protein",
			value: hpCount,
			color: "#34d399"
		},
		{
			label: "Diabetic",
			value: dmCount,
			color: "#60a5fa"
		},
		{
			label: "Renal",
			value: rnCount,
			color: "#fde047"
		},
		{
			label: "Cardiac",
			value: cdCount,
			color: "#93c5fd"
		},
		{
			label: "Special",
			value: spCount,
			color: "#c4b5fd"
		}
	];
	const monthlyMealsTrend = [
		{
			label: "Aug",
			value: Math.round(monthlyMealsServed * .88)
		},
		{
			label: "Sep",
			value: Math.round(monthlyMealsServed * .91)
		},
		{
			label: "Oct",
			value: Math.round(monthlyMealsServed * .94)
		},
		{
			label: "Nov",
			value: Math.round(monthlyMealsServed * .97)
		},
		{
			label: "Dec",
			value: monthlyMealsServed
		}
	];
	const topFoods = [
		{
			name: "Rice",
			qty: "820 kg",
			pct: "26%"
		},
		{
			name: "Chicken (Boneless)",
			qty: "480 kg",
			pct: "15%"
		},
		{
			name: "Milk",
			qty: "320 L",
			pct: "10%"
		},
		{
			name: "Egg",
			qty: "260 Nos",
			pct: "8%"
		},
		{
			name: "Spinach",
			qty: "180 kg",
			pct: "6%"
		}
	];
	const handleExportCsv = () => {
		const rows = [
			[
				"Metric",
				"Value",
				"Period",
				"Ward"
			],
			[
				"Total Patients",
				String(totalPatients),
				"01 Dec 2026 - 29 Dec 2026",
				selectedWard
			],
			[
				"Monthly Meals Served",
				String(monthlyMealsServed),
				"01 Dec 2026 - 29 Dec 2026",
				selectedWard
			],
			[
				"Diet Compliance",
				`${compliancePct}%`,
				"01 Dec 2026 - 29 Dec 2026",
				selectedWard
			],
			[
				"Food Wastage",
				"2.4%",
				"01 Dec 2026 - 29 Dec 2026",
				selectedWard
			],
			[
				"Service Efficiency",
				"98%",
				"01 Dec 2026 - 29 Dec 2026",
				selectedWard
			]
		];
		const csv = rows.map((r) => r.join(",")).join("\n");
		const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = "bloomlife-dietary-analytics-dec2026.csv";
		a.click();
		URL.revokeObjectURL(url);
	};
	return <div>
      <PageHeader title="Reports – Data Analytics" breadcrumb="Dietary & Nutrition > Reports > Analytics" selectedWard={selectedWard} onWardChange={onWardChange} ctaLabel="Export Report" ctaIcon={<Download className="w-4 h-4" />} onCtaClick={handleExportCsv} onBack={onBack} backLabel={backLabel} />

      {/* 5 KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-3.5">
        <KpiCard label="Total Patients" value={totalPatients} icon={<Package className="w-5 h-5 text-blue-600" />} iconBg="bg-blue-50" />
        <KpiCard label="Monthly Meals Served" value={monthlyMealsServed.toLocaleString()} trend="+12%" icon={<Utensils className="w-5 h-5 text-blue-600" />} iconBg="bg-blue-50" />
        <KpiCard label="Diet Compliance" value={`${compliancePct}%`} icon={<ClipboardCheck className="w-5 h-5 text-emerald-600" />} iconBg="bg-emerald-50" />
        <KpiCard label="Food Wastage" value="2.4%" trend="-0.8%" icon={<Trash2 className="w-5 h-5 text-rose-500" />} iconBg="bg-rose-50" />
        <KpiCard label="Service Efficiency" value="98%" icon={<Award className="w-5 h-5 text-emerald-600" />} iconBg="bg-emerald-50" />
      </div>

      {/* Middle Row: 2 Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 mb-3.5">
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-4">
          <h2 className="text-[15px] font-extrabold text-slate-900 mb-3">
            Meal Distribution by Type
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-around gap-4">
            <DonutChart segments={mealDistSegments} centerValue={monthlyMealsServed.toLocaleString()} centerLabel="Meals / Mo" size={168} strokeWidth={24} />
            <div className="space-y-2.5 w-full sm:flex-1 sm:max-w-[190px]">
              {mealDistSegments.map((s) => <div key={s.label} className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-2 font-semibold text-slate-700">
                    <span className="w-3 h-3 rounded-xs" style={{ backgroundColor: s.color }} />
                    {s.label}
                  </span>
                  <span className="font-extrabold text-slate-900">{s.value}%</span>
                </div>)}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-4">
          <h2 className="text-[15px] font-extrabold text-slate-900 mb-3">
            Diet Plan Usage ({wardPlans.length} Patients)
          </h2>
          <SingleBarChart data={dietPlanUsage} maxVal={Math.max(10, ...dietPlanUsage.map((d) => d.value + 2))} />
        </div>
      </div>

      {/* Bottom Row: 3 Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-4">
          <h2 className="text-[15px] font-extrabold text-slate-900 mb-2">
            Monthly Trend – Meals Served
          </h2>
          <AreaTrendChart data={monthlyMealsTrend} minVal={Math.round(monthlyMealsServed * .8)} maxVal={Math.round(monthlyMealsServed * 1.08)} yLabels={[
		String(Math.round(monthlyMealsServed * 1.08)),
		String(Math.round(monthlyMealsServed * .95)),
		String(Math.round(monthlyMealsServed * .8))
	]} badgeText={monthlyMealsServed.toLocaleString()} />
        </div>

        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-4">
          <h2 className="text-[15px] font-extrabold text-slate-900 mb-3">
            Top Consumed Food Items
          </h2>
          <div className="divide-y divide-slate-100 text-xs">
            {topFoods.map((f) => <div key={f.name} className="py-2.5 flex items-center justify-between gap-2">
                <span className="font-bold text-slate-800">{f.name}</span>
                <div className="flex items-center gap-6">
                  <span className="font-extrabold text-slate-900">{f.qty}</span>
                  <span className="font-bold text-slate-600 w-8 text-right">{f.pct}</span>
                </div>
              </div>)}
          </div>
        </div>

        <div className="lg:col-span-4 bg-emerald-50/75 rounded-2xl border border-emerald-200/70 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-4">
          <div className="flex items-center gap-2 mb-3">
            <BarChart3 className="w-4 h-4 text-emerald-700" />
            <h2 className="text-[15px] font-extrabold text-slate-900">Key Insights</h2>
          </div>
          <ul className="space-y-3 text-xs font-semibold text-slate-800">
            {[
		`Tracking ${totalPatients} inpatients across ${filteredWards.length} hospital wards.`,
		`Diet plan adherence rate is ${compliancePct}% (${activeCount} active of ${wardPlans.length} plans).`,
		"Food wastage reduced by 0.8% to 2.4%.",
		`High protein diet is the most prescribed (${hpCount} patients).`
	].map((insight) => <li key={insight} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{insight}</span>
              </li>)}
          </ul>
        </div>
      </div>
    </div>;
};
