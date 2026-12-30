import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { AddInventoryModal, AddPatientModal, CreateDietPlanModal, CreateMealScheduleModal, FullMenuModal, QuickSearchModal, ViewDietPlanModal } from "./components/DietaryModals";
import { DASHBOARD_ALERTS, INITIAL_DIET_PLANS, INITIAL_INVENTORY, INITIAL_PATIENTS, INITIAL_PATIENT_SCHEDULES, INITIAL_WARD_MEALS, MEAL_SERVICE_ALERTS } from "./data/DietaryData";
import { DashboardPage } from "./pages/DashboardPage";
import { DietPlansPage } from "./pages/DietPlansPage";
import { InventoryPage } from "./pages/InventoryPage";
import { MealServicePage } from "./pages/MealServicePage";
import { PatientEmrPage } from "./pages/PatientEmrPage";
import { PatientsPage } from "./pages/PatientsPage";
import { ReportsPage } from "./pages/ReportsPage";
const VALID_TABS = [
	"dashboard",
	"patients",
	"diet-plans",
	"meal-service",
	"inventory",
	"reports"
];
function parseRoute(pathname) {
	const clean = pathname.replace(/\/+$/, "") || "/dashboard";
	const parts = clean.split("/").filter(Boolean);
	if (parts[0] === "patients" && parts[1]) {
		return {
			tab: "patients",
			uhid: decodeURIComponent(parts[1])
		};
	}
	const candidate = parts[0];
	if (VALID_TABS.includes(candidate)) {
		return {
			tab: candidate,
			uhid: null
		};
	}
	return {
		tab: "dashboard",
		uhid: null
	};
}
export function App() {
	const initialRoute = parseRoute(window.location.pathname);
	const [activeTab, setActiveTab] = useState(initialRoute.tab);
	const [prevTab, setPrevTab] = useState("dashboard");
	const [selectedWard, setSelectedWard] = useState("All Wards");
	const [selectedPatientUhid, setSelectedPatientUhid] = useState(initialRoute.uhid);
	useEffect(() => {
		if (window.location.pathname === "/" || window.location.pathname === "") {
			window.history.replaceState(null, "", "/dashboard");
		}
		const handlePopState = () => {
			const next = parseRoute(window.location.pathname);
			setActiveTab(next.tab);
			setSelectedPatientUhid(next.uhid);
		};
		window.addEventListener("popstate", handlePopState);
		return () => window.removeEventListener("popstate", handlePopState);
	}, []);
	const navigateToTab = (tab) => {
		if (tab !== activeTab) {
			setPrevTab(activeTab);
		}
		setSelectedPatientUhid(null);
		setActiveTab(tab);
		const targetPath = `/${tab}`;
		if (window.location.pathname !== targetPath) {
			window.history.pushState(null, "", targetPath);
		}
	};
	const navigateToPatient = (uhid) => {
		setSelectedPatientUhid(uhid);
		const targetPath = `/patients/${encodeURIComponent(uhid)}`;
		if (window.location.pathname !== targetPath) {
			window.history.pushState(null, "", targetPath);
		}
	};
	const [patients, setPatients] = useState(INITIAL_PATIENTS);
	const [schedules, setSchedules] = useState(INITIAL_PATIENT_SCHEDULES);
	const [dietPlans, setDietPlans] = useState(INITIAL_DIET_PLANS);
	const [wardMeals, setWardMeals] = useState(INITIAL_WARD_MEALS);
	const [inventory, setInventory] = useState(INITIAL_INVENTORY);
	const [orders, setOrders] = useState([
		{
			id: "po-1",
			poNumber: "PO-1041",
			orderDate: "29 Dec 2026",
			itemId: "inv-1",
			itemName: "Chicken (Boneless)",
			quantity: 150,
			unit: "kg",
			unitPrice: 280,
			totalAmount: 42e3,
			supplier: "FreshHarvest Hospital Supplies",
			expectedDate: "30 Dec 2026",
			status: "In Transit"
		},
		{
			id: "po-2",
			poNumber: "PO-1042",
			orderDate: "29 Dec 2026",
			itemId: "inv-3",
			itemName: "Paneer",
			quantity: 40,
			unit: "kg",
			unitPrice: 360,
			totalAmount: 14400,
			supplier: "DairyPure Clinical Foods",
			expectedDate: "30 Dec 2026",
			status: "Ordered"
		},
		{
			id: "po-3",
			poNumber: "PO-1040",
			orderDate: "24 Dec 2026",
			itemId: "inv-5",
			itemName: "Sona Masoori / Brown Rice",
			quantity: 600,
			unit: "kg",
			unitPrice: 72,
			totalAmount: 43200,
			supplier: "NutriCore Wholesale",
			expectedDate: "25 Dec 2026",
			deliveredDate: "25 Dec 2026",
			status: "Delivered"
		},
		{
			id: "po-4",
			poNumber: "PO-1039",
			orderDate: "19 Dec 2026",
			itemId: "inv-6",
			itemName: "Skim Milk",
			quantity: 350,
			unit: "L",
			unitPrice: 58,
			totalAmount: 20300,
			supplier: "DairyPure Clinical Foods",
			expectedDate: "20 Dec 2026",
			deliveredDate: "20 Dec 2026",
			status: "Delivered"
		},
		{
			id: "po-5",
			poNumber: "PO-1038",
			orderDate: "12 Dec 2026",
			itemId: "inv-7",
			itemName: "Farm Eggs",
			quantity: 600,
			unit: "Nos",
			unitPrice: 7,
			totalAmount: 4200,
			supplier: "FreshHarvest Hospital Supplies",
			expectedDate: "13 Dec 2026",
			deliveredDate: "13 Dec 2026",
			status: "Delivered"
		}
	]);
	const [showAddPatient, setShowAddPatient] = useState(false);
	const [showCreateDietPlan, setShowCreateDietPlan] = useState(false);
	const [viewingPlan, setViewingPlan] = useState(null);
	const [showCreateMealSchedule, setShowCreateMealSchedule] = useState(false);
	const [showFullMenu, setShowFullMenu] = useState(false);
	const [showAddInventory, setShowAddInventory] = useState(false);
	const [showQuickSearch, setShowQuickSearch] = useState(false);
	const [toast, setToast] = useState(null);
	const notify = (msg) => {
		setToast(msg);
		setTimeout(() => {
			setToast((prev) => prev === msg ? null : prev);
		}, 3200);
	};
	const handleToggleScheduleStatus = (id) => {
		setSchedules((prev) => prev.map((s) => s.id === id ? {
			...s,
			status: s.status === "Served" ? "Pending" : "Served"
		} : s));
	};
	const handleAddPatient = (newPatient) => {
		setPatients((prev) => [newPatient, ...prev]);
		setSchedules((prev) => [{
			id: `ps-${Date.now()}`,
			uhid: newPatient.uhid,
			patientName: newPatient.name,
			wardBed: newPatient.wardBed,
			ward: newPatient.ward,
			dietType: newPatient.dietType,
			mealPlan: `${newPatient.calorieTarget.toLocaleString()} kcal`,
			calories: newPatient.calorieTarget,
			status: "Pending"
		}, ...prev]);
		const catMap = {
			"High Protein": "High Protein",
			"Diabetic Diet": "Diabetic",
			"Renal Diet": "Renal",
			"Cardiac Diet": "Cardiac",
			"Low Sodium": "Special",
			"Standard Diet": "Standard"
		};
		const category = catMap[newPatient.dietType] ?? "Special";
		const initial = newPatient.name.replace(/^(Mr\.|Mrs\.|Ms\.|Dr\.|Baby)\s*/i, "")[0]?.toUpperCase() || "P";
		setDietPlans((prev) => [{
			id: `dp-${Date.now()}`,
			uhid: newPatient.uhid,
			patientName: newPatient.name,
			initial,
			avatarBg: "bg-emerald-100",
			avatarText: "text-emerald-700",
			dietPlan: newPatient.dietType,
			category,
			description: `Clinical ${newPatient.dietType.toLowerCase()} plan for ${newPatient.diagnosis}`,
			calories: newPatient.calorieTarget,
			protein: newPatient.proteinTarget,
			carbs: Math.round(newPatient.calorieTarget * .5 / 4),
			fats: Math.round(newPatient.calorieTarget * .25 / 9),
			duration: "7 Days",
			status: "Active",
			ward: newPatient.ward,
			meals: {
				breakfast: "Oats porridge, boiled egg whites, skim milk",
				midMorning: "Seasonal fruit + oral nutrition supplement",
				lunch: "Brown rice / chapati, dal, lean protein, steamed vegetables",
				eveningSnack: "Roasted makhana + herbal tea",
				dinner: "2 multigrain rotis, soft vegetable curry, clear soup"
			},
			clinicalNotes: `NRS-2002 Score: ${newPatient.nrsScore} (${newPatient.nutritionRisk} Risk). Route: ${newPatient.feedingRoute}.`
		}, ...prev]);
		setWardMeals((prev) => prev.map((w) => w.ward === newPatient.ward ? {
			...w,
			patients: w.patients + 1,
			breakfast: {
				...w.breakfast,
				total: w.breakfast.total + 1
			},
			lunch: {
				...w.lunch,
				total: w.lunch.total + 1
			},
			snack: {
				...w.snack,
				total: w.snack.total + 1
			},
			dinner: {
				...w.dinner,
				total: w.dinner.total + 1
			},
			status: "In Progress"
		} : w));
		notify(`Added ${newPatient.name} (${newPatient.uhid}) to ${newPatient.ward}`);
	};
	const handleCreateDietPlan = (newPlan) => {
		setDietPlans((prev) => [newPlan, ...prev]);
		notify(`Diet plan created for ${newPlan.patientName}`);
	};
	const handleTogglePlanStatus = (id) => {
		setDietPlans((prev) => prev.map((p) => p.id === id ? {
			...p,
			status: p.status === "Active" ? "Review" : "Active"
		} : p));
		notify("Diet plan status updated");
	};
	const handleDispatchMealBatch = (ward, mealType) => {
		setWardMeals((prev) => prev.map((w) => {
			if (w.ward !== ward) return w;
			return {
				...w,
				snack: mealType === "Evening Snack" ? {
					served: w.patients,
					total: w.patients
				} : w.snack,
				status: "Completed"
			};
		}));
		notify(`Dispatched ${mealType} batch to ${ward}`);
	};
	const handleRestockItem = (id, amount = 50) => {
		setInventory((prev) => prev.map((item) => {
			if (item.id !== id) return item;
			const updated = item.currentStock + amount;
			return {
				...item,
				currentStock: updated,
				status: updated > item.minLevel ? "Optimal" : "Low Stock"
			};
		}));
		notify(`Restocked +${amount} units in kitchen inventory`);
	};
	const handleSetStockLevel = (id, newStock) => {
		const safeStock = Math.max(0, newStock);
		setInventory((prev) => prev.map((item) => item.id === id ? {
			...item,
			currentStock: safeStock,
			status: safeStock <= item.minLevel ? "Low Stock" : "Optimal"
		} : item));
		notify(`Updated stock availability to ${safeStock}`);
	};
	const handlePlaceOrder = (item, quantity, unitPrice, supplier) => {
		const todayStr = new Date().toLocaleDateString("en-GB", {
			day: "2-digit",
			month: "short",
			year: "numeric"
		});
		const newPo = {
			id: `po-${Date.now()}`,
			poNumber: `PO-${1038 + orders.length}`,
			orderDate: todayStr,
			itemId: item.id,
			itemName: item.name,
			quantity,
			unit: item.unit,
			unitPrice,
			totalAmount: quantity * unitPrice,
			supplier,
			expectedDate: "30 Dec 2026",
			status: "Ordered"
		};
		setOrders((prev) => [newPo, ...prev]);
		notify(`Placed ${newPo.poNumber} for ${quantity} ${item.unit} of ${item.name} (₹${newPo.totalAmount.toLocaleString()})`);
	};
	const handleReceiveOrder = (orderId) => {
		const target = orders.find((o) => o.id === orderId);
		if (!target || target.status === "Delivered") return;
		const todayStr = new Date().toLocaleDateString("en-GB", {
			day: "2-digit",
			month: "short",
			year: "numeric"
		});
		setOrders((prev) => prev.map((o) => o.id === orderId ? {
			...o,
			status: "Delivered",
			deliveredDate: todayStr
		} : o));
		handleRestockItem(target.itemId, target.quantity);
		notify(`Received ${target.poNumber}: +${target.quantity} ${target.unit} ${target.itemName}`);
	};
	const handleRevertOrder = (orderId) => {
		const target = orders.find((o) => o.id === orderId);
		if (!target || target.status !== "Delivered") return;
		setOrders((prev) => prev.map((o) => o.id === orderId ? {
			...o,
			status: "Ordered",
			deliveredDate: undefined
		} : o));
		setInventory((prev) => prev.map((item) => {
			if (item.id !== target.itemId) return item;
			const updated = Math.max(0, item.currentStock - target.quantity);
			return {
				...item,
				currentStock: updated,
				status: updated <= item.minLevel ? "Low Stock" : "Optimal"
			};
		}));
		notify(`Reverted ${target.poNumber} to Ordered (-${target.quantity} ${target.unit})`);
	};
	const handleAddInventoryItem = (item) => {
		setInventory((prev) => [item, ...prev]);
		notify(`Added ${item.name} to inventory`);
	};
	const selectedPatient = selectedPatientUhid ? patients.find((p) => p.uhid === selectedPatientUhid) ?? null : null;
	const selectedPatientPlan = selectedPatient ? dietPlans.find((d) => d.uhid === selectedPatient.uhid) : undefined;
	const tabBackLabel = {
		dashboard: "Dashboard",
		patients: "Patients",
		"diet-plans": "Diet Plans",
		"meal-service": "Meal Service",
		inventory: "Inventory",
		reports: "Reports"
	};
	return <div className="min-h-screen flex flex-col">
      <Header activeTab={activeTab} onTabChange={navigateToTab} onOpenSearch={() => setShowQuickSearch(true)} onSelectPatient={navigateToPatient} alerts={DASHBOARD_ALERTS} />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-5 pt-3 pb-20">
        {selectedPatient ? <PatientEmrPage patient={selectedPatient} dietPlan={selectedPatientPlan} backLabel={tabBackLabel[activeTab]} onBack={() => navigateToTab(activeTab)} onViewFullPlan={(plan) => setViewingPlan(plan)} /> : <>
            {activeTab === "dashboard" && <DashboardPage selectedWard={selectedWard} onWardChange={setSelectedWard} patients={patients} dietPlans={dietPlans} wardMeals={wardMeals} schedules={schedules} onToggleScheduleStatus={handleToggleScheduleStatus} alerts={DASHBOARD_ALERTS} onNavigate={navigateToTab} onOpenCreateDietPlan={() => setShowCreateDietPlan(true)} onSelectPatient={navigateToPatient} />}

            {activeTab === "patients" && <PatientsPage selectedWard={selectedWard} onWardChange={setSelectedWard} patients={patients} dietPlans={dietPlans} onOpenAddPatient={() => setShowAddPatient(true)} onSelectPatient={navigateToPatient} onBack={() => navigateToTab(prevTab === "patients" ? "dashboard" : prevTab)} backLabel={tabBackLabel[prevTab === "patients" ? "dashboard" : prevTab]} />}

            {activeTab === "diet-plans" && <DietPlansPage selectedWard={selectedWard} onWardChange={setSelectedWard} dietPlans={dietPlans} onOpenCreate={() => setShowCreateDietPlan(true)} onViewPlan={(plan) => setViewingPlan(plan)} onTogglePlanStatus={handleTogglePlanStatus} onSelectPatient={navigateToPatient} onBack={() => navigateToTab(prevTab === "diet-plans" ? "dashboard" : prevTab)} backLabel={tabBackLabel[prevTab === "diet-plans" ? "dashboard" : prevTab]} />}

            {activeTab === "meal-service" && <MealServicePage selectedWard={selectedWard} onWardChange={setSelectedWard} wardMeals={wardMeals} dietPlans={dietPlans} alerts={MEAL_SERVICE_ALERTS} onOpenCreateSchedule={() => setShowCreateMealSchedule(true)} onOpenFullMenu={() => setShowFullMenu(true)} onSelectPatient={navigateToPatient} onBack={() => navigateToTab(prevTab === "meal-service" ? "dashboard" : prevTab)} backLabel={tabBackLabel[prevTab === "meal-service" ? "dashboard" : prevTab]} />}

            {activeTab === "inventory" && <InventoryPage selectedWard={selectedWard} onWardChange={setSelectedWard} inventory={inventory} orders={orders} onRestockItem={handleRestockItem} onSetStockLevel={handleSetStockLevel} onPlaceOrder={handlePlaceOrder} onReceiveOrder={handleReceiveOrder} onRevertOrder={handleRevertOrder} onOpenAddItem={() => setShowAddInventory(true)} onBack={() => navigateToTab(prevTab === "inventory" ? "dashboard" : prevTab)} backLabel={tabBackLabel[prevTab === "inventory" ? "dashboard" : prevTab]} />}

            {activeTab === "reports" && <ReportsPage selectedWard={selectedWard} onWardChange={setSelectedWard} patients={patients} dietPlans={dietPlans} wardMeals={wardMeals} onBack={() => navigateToTab(prevTab === "reports" ? "dashboard" : prevTab)} backLabel={tabBackLabel[prevTab === "reports" ? "dashboard" : prevTab]} />}
          </>}
      </main>

      {/* Modals */}
      {showAddPatient && <AddPatientModal nextUhid={`BLH${String(patients.length + 1).padStart(4, "0")}`} onClose={() => setShowAddPatient(false)} onAdd={handleAddPatient} />}
      {showCreateDietPlan && <CreateDietPlanModal onClose={() => setShowCreateDietPlan(false)} onCreate={handleCreateDietPlan} />}

      {viewingPlan && <ViewDietPlanModal plan={viewingPlan} onClose={() => setViewingPlan(null)} />}

      {showCreateMealSchedule && <CreateMealScheduleModal onClose={() => setShowCreateMealSchedule(false)} onConfirm={handleDispatchMealBatch} />}

      {showFullMenu && <FullMenuModal onClose={() => setShowFullMenu(false)} />}

      {showAddInventory && <AddInventoryModal onClose={() => setShowAddInventory(false)} onAdd={handleAddInventoryItem} />}

      {showQuickSearch && <QuickSearchModal onClose={() => setShowQuickSearch(false)} patients={patients} dietPlans={dietPlans} inventory={inventory} onNavigate={navigateToTab} onSelectPatient={navigateToPatient} />}

      {/* Toast Notification */}
      {toast && <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg border border-slate-700">
          {toast}
        </div>}
    </div>;
}
export default App;
