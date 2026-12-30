import React, { useState } from "react";
import { Activity, ChevronLeft, ChevronRight, ClipboardList, Droplet, Dumbbell, Eye, Flame, HeartPulse, Leaf, ListChecks, Pencil, RefreshCw, Search, SlidersHorizontal, Sparkles, TriangleAlert, Utensils } from "lucide-react";
import { KpiCard } from "../components/KpiCard";
import { PageHeader } from "../components/PageHeader";
const PAGE_SIZE = 6;
export const DietPlansPage = ({ selectedWard, onWardChange, dietPlans, onOpenCreate, onViewPlan, onTogglePlanStatus, onSelectPatient, onBack, backLabel }) => {
	const [activeCategory, setActiveCategory] = useState("All");
	const [search, setSearch] = useState("");
	const [selectedPlanId, setSelectedPlanId] = useState(dietPlans[0]?.id ?? "");
	const [page, setPage] = useState(1);
	const wardScoped = selectedWard === "All Wards" ? dietPlans : dietPlans.filter((d) => d.ward === selectedWard);
	const countByCat = (cat) => wardScoped.filter((d) => d.category === cat).length;
	const totalPlans = wardScoped.length;
	const activeCount = wardScoped.filter((d) => d.status === "Active").length;
	const reviewCount = wardScoped.filter((d) => d.status === "Review").length;
	const highProteinCount = countByCat("High Protein");
	const specialCount = countByCat("Special");
	const compliancePct = totalPlans ? Math.round(activeCount / totalPlans * 100) : 0;
	const categoryPills = [
		{
			label: "All",
			value: "All",
			count: totalPlans
		},
		{
			label: "Standard",
			value: "Standard",
			count: countByCat("Standard")
		},
		{
			label: "High Protein",
			value: "High Protein",
			count: highProteinCount
		},
		{
			label: "Diabetic",
			value: "Diabetic",
			count: countByCat("Diabetic")
		},
		{
			label: "Renal",
			value: "Renal",
			count: countByCat("Renal")
		},
		{
			label: "Cardiac",
			value: "Cardiac",
			count: countByCat("Cardiac")
		}
	];
	const filtered = wardScoped.filter((d) => {
		const catOk = activeCategory === "All" || d.category === activeCategory;
		const q = search.trim().toLowerCase();
		const qOk = !q || d.patientName.toLowerCase().includes(q) || d.uhid.toLowerCase().includes(q) || d.dietPlan.toLowerCase().includes(q);
		return catOk && qOk;
	});
	const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
	const currentPage = Math.min(page, totalPages);
	const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
	const selectedPlan = wardScoped.find((d) => d.id === selectedPlanId) ?? filtered[0] ?? wardScoped[0];
	const categoriesGrid = [
		{
			name: "Standard",
			value: "Standard",
			count: countByCat("Standard"),
			bg: "bg-slate-50",
			icon: Utensils,
			iconColor: "text-slate-700"
		},
		{
			name: "High Protein",
			value: "High Protein",
			count: highProteinCount,
			bg: "bg-emerald-50",
			icon: Dumbbell,
			iconColor: "text-emerald-600"
		},
		{
			name: "Diabetic",
			value: "Diabetic",
			count: countByCat("Diabetic"),
			bg: "bg-blue-50",
			icon: Droplet,
			iconColor: "text-blue-600"
		},
		{
			name: "Renal",
			value: "Renal",
			count: countByCat("Renal"),
			bg: "bg-purple-50",
			icon: Activity,
			iconColor: "text-purple-600"
		},
		{
			name: "Cardiac",
			value: "Cardiac",
			count: countByCat("Cardiac"),
			bg: "bg-rose-50",
			icon: HeartPulse,
			iconColor: "text-rose-500"
		},
		{
			name: "Special",
			value: "Special",
			count: specialCount,
			bg: "bg-amber-50",
			icon: Sparkles,
			iconColor: "text-amber-600"
		}
	];
	return <div>
      <PageHeader title="Diet Plans - Nutrition Management" breadcrumb="Dietary & Nutrition > Diet Plans" selectedWard={selectedWard} onWardChange={onWardChange} ctaLabel="Create Diet Plan" onCtaClick={onOpenCreate} onBack={onBack} backLabel={backLabel} />

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-3.5">
        <KpiCard label="Total Diet Plans" value={totalPlans} trend="+10%" icon={<ClipboardList className="w-5 h-5 text-blue-600" />} iconBg="bg-blue-50" />
        <KpiCard label="Active Plans" value={activeCount} icon={<Utensils className="w-5 h-5 text-sky-600" />} iconBg="bg-sky-50" />
        <KpiCard label="Plan Reviews Due" value={reviewCount} icon={<RefreshCw className="w-5 h-5 text-blue-600" />} iconBg="bg-blue-50" />
        <KpiCard label="High Protein Plans" value={highProteinCount} icon={<TriangleAlert className="w-5 h-5 text-orange-600" />} iconBg="bg-orange-50" />
        <KpiCard label="Special Diets" value={specialCount} icon={<Leaf className="w-5 h-5 text-emerald-600" />} iconBg="bg-emerald-50" />
        <KpiCard label="Plan Compliance" value={`${compliancePct}%`} icon={<ListChecks className="w-5 h-5 text-indigo-600" />} iconBg="bg-indigo-50" />
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Diet Plan List */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-4 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h2 className="text-base font-extrabold text-slate-900">
                Diet Plan List ({totalPlans})
              </h2>
              <div className="flex flex-wrap items-center gap-1.5">
                {categoryPills.map((pill) => {
		const active = activeCategory === pill.value;
		return <button key={pill.label} type="button" onClick={() => {
			setActiveCategory(pill.value);
			setPage(1);
		}} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${active ? "bg-teal-600/85 text-white" : "bg-slate-100/80 text-slate-700 hover:bg-slate-200/70"}`}>
                      {pill.label} ({pill.count})
                    </button>;
	})}
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex items-center gap-2 mb-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input value={search} onChange={(e) => {
		setSearch(e.target.value);
		setPage(1);
	}} placeholder="Search diet plan (patient / plan name)" className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/30" />
              </div>
              <button type="button" onClick={() => {
		setActiveCategory("All");
		setSearch("");
		setPage(1);
	}} title="Reset Filters" className="w-9 h-9 rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer">
                <SlidersHorizontal className="w-4 h-4" />
              </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-bold text-slate-600">
                    <th className="py-2.5 px-3 rounded-l-lg">Patient / ID</th>
                    <th className="py-2.5 px-2">Diet Plan</th>
                    <th className="py-2.5 px-2">Calories</th>
                    <th className="py-2.5 px-2">Protein</th>
                    <th className="py-2.5 px-2">Duration</th>
                    <th className="py-2.5 px-2">Status</th>
                    <th className="py-2.5 px-3 rounded-r-lg text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {paginated.map((plan) => {
		const isSelected = selectedPlan?.id === plan.id;
		return <tr key={plan.id} onClick={() => setSelectedPlanId(plan.id)} className={`cursor-pointer transition-colors ${isSelected ? "bg-emerald-50/50" : "hover:bg-slate-50/80"}`}>
                        <td className="py-2.5 px-3" onClick={(e) => {
			e.stopPropagation();
			onSelectPatient(plan.uhid);
		}}>
                          <div className="flex items-center gap-2.5 group cursor-pointer">
                            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ${plan.avatarBg} ${plan.avatarText}`}>
                              {plan.initial}
                            </span>
                            <div>
                              <div className="font-bold text-slate-900 group-hover:text-emerald-700 group-hover:underline">
                                {plan.patientName}
                              </div>
                              <div className="text-[11px] font-semibold text-blue-800/80">
                                {plan.uhid}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-2.5 px-2 font-bold text-slate-800">{plan.dietPlan}</td>
                        <td className="py-2.5 px-2 font-semibold text-slate-700">
                          {plan.calories.toLocaleString()} kcal
                        </td>
                        <td className="py-2.5 px-2 font-semibold text-slate-700">{plan.protein} g</td>
                        <td className="py-2.5 px-2 font-semibold text-slate-700">{plan.duration}</td>
                        <td className="py-2.5 px-2">
                          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${plan.status === "Active" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                            {plan.status}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-right">
                          <div className="inline-flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                            <button type="button" onClick={() => onViewPlan(plan)} title="View Full Plan" className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button type="button" onClick={() => onTogglePlanStatus(plan.id)} title="Toggle Active / Review" className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer">
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>;
	})}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-100 text-xs">
            <span className="text-slate-600 font-medium">
              Showing {filtered.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1}–
              {Math.min(currentPage * PAGE_SIZE, filtered.length)} of {filtered.length} diet plans
            </span>
            <div className="flex items-center gap-1">
              <button type="button" disabled={currentPage <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 disabled:opacity-40 cursor-pointer">
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => <button key={n} type="button" onClick={() => setPage(n)} className={`w-7 h-7 rounded-lg text-xs font-bold cursor-pointer ${currentPage === n ? "bg-emerald-700 text-white" : "text-slate-700 hover:bg-slate-100"}`}>
                  {n}
                </button>)}
              <button type="button" disabled={currentPage >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 disabled:opacity-40 cursor-pointer">
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Diet Plan Details & Categories */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          {selectedPlan && <div className="bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-[15px] font-extrabold text-slate-900">Diet Plan Details</h2>
                <button type="button" onClick={() => onViewPlan(selectedPlan)} className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[11px] font-bold cursor-pointer">
                  View Full Plan
                </button>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-sky-50 flex items-center justify-center shrink-0">
                  <Utensils className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-slate-900">
                    {selectedPlan.dietPlan}
                  </div>
                  <button type="button" onClick={() => onSelectPatient(selectedPlan.uhid)} className="text-xs font-bold text-emerald-700 hover:underline cursor-pointer">
                    {selectedPlan.patientName} ({selectedPlan.uhid})
                  </button>
                  <div className="text-xs text-slate-500 mt-0.5">{selectedPlan.description}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div className="p-2.5 rounded-xl bg-rose-50/70 text-center">
                  <div className="text-[11px] font-bold text-rose-600 inline-flex items-center gap-0.5">
                    <Flame className="w-3 h-3" />
                    Calories
                  </div>
                  <div className="text-xs font-extrabold text-slate-900 mt-1">
                    {selectedPlan.calories.toLocaleString()} kcal
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-sky-50/70 text-center">
                  <div className="text-[11px] font-bold text-blue-600">Protein</div>
                  <div className="text-xs font-extrabold text-slate-900 mt-1">
                    {selectedPlan.protein} g
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-amber-50/70 text-center">
                  <div className="text-[11px] font-bold text-amber-600">Carbs</div>
                  <div className="text-xs font-extrabold text-slate-900 mt-1">
                    {selectedPlan.carbs} g
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-orange-50/70 text-center">
                  <div className="text-[11px] font-bold text-orange-600">Fats</div>
                  <div className="text-xs font-extrabold text-slate-900 mt-1">
                    {selectedPlan.fats} g
                  </div>
                </div>
              </div>
            </div>}

          {/* Diet Plan Categories */}
          <div className="bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-4 flex-1">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-[15px] font-extrabold text-slate-900">Diet Plan Categories</h2>
              <button type="button" onClick={() => {
		setActiveCategory("All");
		setPage(1);
	}} className="text-xs font-bold text-blue-700 hover:underline cursor-pointer">
                View All
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {categoriesGrid.map((c) => {
		const Icon = c.icon;
		const active = activeCategory === c.value;
		return <button key={c.name} type="button" onClick={() => {
			setActiveCategory(active ? "All" : c.value);
			setPage(1);
		}} className={`p-3 rounded-xl flex flex-col items-center justify-center text-center transition-all cursor-pointer ${c.bg} ${active ? "ring-2 ring-emerald-600" : "hover:opacity-90"}`}>
                    <Icon className={`w-5 h-5 mb-1.5 ${c.iconColor}`} />
                    <span className="text-[11px] font-bold text-slate-800">{c.name}</span>
                    <span className="text-base font-extrabold text-slate-900 mt-0.5">
                      {c.count}
                    </span>
                  </button>;
	})}
            </div>
          </div>
        </div>
      </div>
    </div>;
};
