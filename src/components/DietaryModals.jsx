import React, { useState } from "react";
import { Check, Search, X } from "lucide-react";
const ModalShell = ({ title, subtitle, onClose, children, maxWidth = "max-w-lg" }) => <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
  <div className={`bg-white rounded-2xl shadow-2xl border border-slate-200 w-full ${maxWidth} overflow-hidden`}>
    <div className="px-5 py-4 border-b border-slate-100 flex items-start justify-between gap-4">
      <div>
        <h3 className="text-base font-extrabold text-slate-900">{title}</h3>
        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      <button type="button" onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer">
        <X className="w-4 h-4" />
      </button>
    </div>
    <div className="p-5 max-h-[80vh] overflow-y-auto">{children}</div>
  </div>
</div>;
export const CreateDietPlanModal = ({ onClose, onCreate }) => {
  const [patientName, setPatientName] = useState("");
  const [uhid, setUhid] = useState("BLH0008");
  const [category, setCategory] = useState("High Protein");
  const [ward, setWard] = useState("ICU");
  const [calories, setCalories] = useState(2e3);
  const [protein, setProtein] = useState(110);
  const [duration, setDuration] = useState("7 Days");
  const [notes, setNotes] = useState("Monitor tolerance and daily intake.");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!patientName.trim()) return;
    const initial = patientName.trim().replace(/^(Mr\.|Mrs\.|Ms\.|Dr\.)\s*/i, "")[0]?.toUpperCase() || "P";
    onCreate({
      id: `dp-${Date.now()}`,
      uhid: uhid.trim() || "BLH0008",
      patientName: patientName.trim(),
      initial,
      avatarBg: "bg-emerald-100",
      avatarText: "text-emerald-700",
      dietPlan: category === "Standard" ? "Standard Diet" : `${category} Diet`,
      category,
      description: `Custom ${category.toLowerCase()} clinical nutrition plan`,
      calories,
      protein,
      carbs: Math.round(calories * .5 / 4),
      fats: Math.round(calories * .25 / 9),
      duration,
      status: "Active",
      ward,
      meals: {
        breakfast: "Oats porridge, boiled egg whites, skim milk",
        midMorning: "Seasonal fruit + oral nutrition supplement",
        lunch: "Brown rice / chapati, dal, lean protein, steamed vegetables",
        eveningSnack: "Roasted makhana + herbal tea",
        dinner: "2 multigrain rotis, soft vegetable curry, clear soup"
      },
      clinicalNotes: notes
    });
    onClose();
  };
  return <ModalShell title="Create Clinical Diet Plan" subtitle="Prescribe a therapeutic nutrition plan for an inpatient" onClose={onClose}>
    <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Patient Name *</label>
          <input required value={patientName} onChange={(e) => setPatientName(e.target.value)} placeholder="e.g., Mr. Rajesh Menon" className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/30" />
        </div>
        <div>
          <label className="block font-semibold text-slate-700 mb-1">UHID</label>
          <input value={uhid} onChange={(e) => setUhid(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/30" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Diet Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
            <option value="High Protein">High Protein</option>
            <option value="Diabetic">Diabetic</option>
            <option value="Renal">Renal</option>
            <option value="Cardiac">Cardiac</option>
            <option value="Standard">Standard</option>
            <option value="Special">Special</option>
          </select>
        </div>
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Ward / Unit</label>
          <select value={ward} onChange={(e) => setWard(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
            <option value="ICU">ICU</option>
            <option value="HDU">HDU</option>
            <option value="CCU">CCU</option>
            <option value="NICU">NICU</option>
            <option value="General Ward">General Ward</option>
            <option value="Ward - 07">Ward - 07</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Calories (kcal)</label>
          <input type="number" value={calories} onChange={(e) => setCalories(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200" />
        </div>
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Protein (g)</label>
          <input type="number" value={protein} onChange={(e) => setProtein(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200" />
        </div>
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Duration</label>
          <select value={duration} onChange={(e) => setDuration(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
            <option value="5 Days">5 Days</option>
            <option value="7 Days">7 Days</option>
            <option value="14 Days">14 Days</option>
            <option value="30 Days">30 Days</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block font-semibold text-slate-700 mb-1">Clinical Notes</label>
        <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200" />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-slate-200 font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer">
          Cancel
        </button>
        <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold cursor-pointer">
          Save Diet Plan
        </button>
      </div>
    </form>
  </ModalShell>;
};
export const ViewDietPlanModal = ({ plan, onClose }) => <ModalShell title={`${plan.dietPlan} — ${plan.patientName}`} subtitle={`${plan.uhid} • ${plan.ward} • ${plan.duration}`} onClose={onClose} maxWidth="max-w-xl">
  <div className="space-y-4">
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
      <div className="p-3 rounded-xl bg-rose-50/70 border border-rose-100 text-center">
        <div className="text-[11px] font-semibold text-rose-600">Calories</div>
        <div className="text-sm font-extrabold text-slate-900 mt-0.5">{plan.calories.toLocaleString()} kcal</div>
      </div>
      <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-100 text-center">
        <div className="text-[11px] font-semibold text-blue-600">Protein</div>
        <div className="text-sm font-extrabold text-slate-900 mt-0.5">{plan.protein} g</div>
      </div>
      <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-100 text-center">
        <div className="text-[11px] font-semibold text-amber-600">Carbs</div>
        <div className="text-sm font-extrabold text-slate-900 mt-0.5">{plan.carbs} g</div>
      </div>
      <div className="p-3 rounded-xl bg-orange-50/70 border border-orange-100 text-center">
        <div className="text-[11px] font-semibold text-orange-600">Fats</div>
        <div className="text-sm font-extrabold text-slate-900 mt-0.5">{plan.fats} g</div>
      </div>
    </div>

    <div className="space-y-2">
      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
        Daily Meal Schedule
      </h4>
      {[
        {
          label: "Breakfast (7:00 – 8:00 AM)",
          text: plan.meals.breakfast
        },
        {
          label: "Mid-Morning (10:30 AM)",
          text: plan.meals.midMorning
        },
        {
          label: "Lunch (12:00 – 1:00 PM)",
          text: plan.meals.lunch
        },
        {
          label: "Evening Snack (4:00 – 4:30 PM)",
          text: plan.meals.eveningSnack
        },
        {
          label: "Dinner (7:00 – 8:00 PM)",
          text: plan.meals.dinner
        }
      ].map((m) => <div key={m.label} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
        <div className="text-xs font-bold text-slate-800">{m.label}</div>
        <div className="text-xs text-slate-600 mt-0.5">{m.text}</div>
      </div>)}
    </div>

    <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/70">
      <div className="text-xs font-bold text-emerald-800">Clinical Dietitian Notes</div>
      <div className="text-xs text-emerald-900/80 mt-0.5">{plan.clinicalNotes}</div>
    </div>
  </div>
</ModalShell>;
export const FullMenuModal = ({ onClose }) => <ModalShell title="Today's Therapeutic Hospital Menu" subtitle="26 Dec 2026 • Central Dietary Kitchen" onClose={onClose} maxWidth="max-w-2xl">
  <div className="space-y-3 text-xs">
    {[
      {
        meal: "Breakfast (7:00 – 8:00 AM)",
        standard: "Oats porridge, boiled egg, skim milk",
        diabetic: "Ragi dosa (2), sambar, sugar-free tea",
        renal: "Idli (2), leached vegetable sambar"
      },
      {
        meal: "Lunch (12:00 – 1:00 PM)",
        standard: "Brown rice, dal, mixed vegetables, curd",
        diabetic: "Millet khichdi, methi dal, cucumber salad, curd",
        renal: "White rice, leached lauki curry, egg white bhurji"
      },
      {
        meal: "Evening Snack (4:00 – 4:30 PM)",
        standard: "Seasonal fruit, protein drink",
        diabetic: "Roasted chana (30 g), green tea",
        renal: "Arrowroot biscuits (3), herbal tea"
      },
      {
        meal: "Dinner (7:00 – 8:00 PM)",
        standard: "Chapati (2), vegetable curry, clear soup",
        diabetic: "Phulka (2), bottle gourd curry, grilled tofu",
        renal: "Phulka (2), tinda sabzi, paneer (50 g)"
      }
    ].map((row) => <div key={row.meal} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60">
      <div className="font-bold text-slate-900 mb-2">{row.meal}</div>
      <div className="grid sm:grid-cols-3 gap-2">
        <div className="bg-white p-2.5 rounded-lg border border-slate-100">
          <span className="font-bold text-emerald-700 block mb-0.5">Standard / High Protein</span>
          <span className="text-slate-600">{row.standard}</span>
        </div>
        <div className="bg-white p-2.5 rounded-lg border border-slate-100">
          <span className="font-bold text-blue-700 block mb-0.5">Diabetic / Cardiac</span>
          <span className="text-slate-600">{row.diabetic}</span>
        </div>
        <div className="bg-white p-2.5 rounded-lg border border-slate-100">
          <span className="font-bold text-purple-700 block mb-0.5">Renal / Low Sodium</span>
          <span className="text-slate-600">{row.renal}</span>
        </div>
      </div>
    </div>)}
  </div>
</ModalShell>;
export const AddInventoryModal = ({ onClose, onAdd }) => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Protein");
  const [currentStock, setCurrentStock] = useState(100);
  const [minLevel, setMinLevel] = useState(50);
  const [unit, setUnit] = useState("kg");
  const [expiryDays, setExpiryDays] = useState(14);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    const status = currentStock <= minLevel ? "Low Stock" : "Optimal";
    onAdd({
      id: `inv-${Date.now()}`,
      name: name.trim(),
      category,
      currentStock,
      minLevel,
      unit,
      expiryDays,
      status
    });
    onClose();
  };
  return <ModalShell title="Add Dietary Inventory Item" subtitle="Register fresh produce, grains, dairy, or clinical supplements" onClose={onClose}>
    <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
      <div>
        <label className="block font-semibold text-slate-700 mb-1">Item Name *</label>
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Rolled Oats / Whey Isolate" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
            <option value="Grains">Grains</option>
            <option value="Protein">Protein</option>
            <option value="Dairy">Dairy</option>
            <option value="Vegetables">Vegetables</option>
            <option value="Fruits">Fruits</option>
          </select>
        </div>
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Unit</label>
          <select value={unit} onChange={(e) => setUnit(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
            <option value="kg">kg</option>
            <option value="L">L</option>
            <option value="Nos">Nos</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Current Stock</label>
          <input type="number" value={currentStock} onChange={(e) => setCurrentStock(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200" />
        </div>
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Min. Level</label>
          <input type="number" value={minLevel} onChange={(e) => setMinLevel(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200" />
        </div>
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Expiry (Days)</label>
          <input type="number" value={expiryDays} onChange={(e) => setExpiryDays(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200" />
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-slate-200 font-semibold text-slate-600 cursor-pointer">
          Cancel
        </button>
        <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold cursor-pointer">
          Add Item
        </button>
      </div>
    </form>
  </ModalShell>;
};
export const QuickSearchModal = ({ onClose, patients, dietPlans, inventory, onNavigate, onSelectPatient }) => {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const matchedPatients = patients.filter((p) => p.name.toLowerCase().includes(q) || p.uhid.toLowerCase().includes(q) || p.dietType.toLowerCase().includes(q));
  const matchedPlans = dietPlans.filter((d) => d.patientName.toLowerCase().includes(q) || d.dietPlan.toLowerCase().includes(q));
  const matchedInv = inventory.filter((i) => i.name.toLowerCase().includes(q));
  return <ModalShell title="Quick Search" subtitle="Search patients, diet plans, or kitchen inventory" onClose={onClose}>
    <div className="relative mb-4">
      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
      <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Type patient name, UHID (BLH0001), diet type, or item..." className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/30" />
    </div>

    <div className="space-y-3 text-xs max-h-72 overflow-y-auto">
      {matchedPatients.length > 0 && <div>
        <div className="font-bold text-slate-500 uppercase text-[10px] mb-1">Patients</div>
        {matchedPatients.slice(0, 3).map((p) => <button key={p.id} type="button" onClick={() => {
          onSelectPatient(p.uhid);
          onClose();
        }} className="w-full text-left p-2 rounded-xl hover:bg-slate-50 flex items-center justify-between cursor-pointer">
          <div>
            <span className="font-bold text-slate-800">{p.name}</span>
            <span className="text-slate-500 ml-2">{p.uhid} • {p.wardBed}</span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold">
            {p.dietType}
          </span>
        </button>)}
      </div>}

      {matchedPlans.length > 0 && <div>
        <div className="font-bold text-slate-500 uppercase text-[10px] mb-1">Diet Plans</div>
        {matchedPlans.slice(0, 3).map((d) => <button key={d.id} type="button" onClick={() => {
          onNavigate("diet-plans");
          onClose();
        }} className="w-full text-left p-2 rounded-xl hover:bg-slate-50 flex items-center justify-between cursor-pointer">
          <span className="font-bold text-slate-800">{d.dietPlan} — {d.patientName}</span>
          <span className="text-slate-500">{d.calories} kcal</span>
        </button>)}
      </div>}

      {matchedInv.length > 0 && <div>
        <div className="font-bold text-slate-500 uppercase text-[10px] mb-1">Inventory</div>
        {matchedInv.slice(0, 3).map((i) => <button key={i.id} type="button" onClick={() => {
          onNavigate("inventory");
          onClose();
        }} className="w-full text-left p-2 rounded-xl hover:bg-slate-50 flex items-center justify-between cursor-pointer">
          <span className="font-bold text-slate-800">{i.name}</span>
          <span className="text-slate-500">{i.currentStock} {i.unit}</span>
        </button>)}
      </div>}
    </div>
  </ModalShell>;
};
export const CreateMealScheduleModal = ({ onClose, onConfirm }) => {
  const [ward, setWard] = useState("ICU");
  const [mealType, setMealType] = useState("Evening Snack");
  return <ModalShell title="Create / Update Meal Schedule" subtitle="Dispatch meal tray batch to ward pantry" onClose={onClose}>
    <div className="space-y-3.5 text-xs">
      <div>
        <label className="block font-semibold text-slate-700 mb-1">Target Ward</label>
        <select value={ward} onChange={(e) => setWard(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
          <option value="ICU">ICU</option>
          <option value="HDU">HDU</option>
          <option value="CCU">CCU</option>
          <option value="NICU">NICU</option>
          <option value="General Ward">General Ward</option>
        </select>
      </div>
      <div>
        <label className="block font-semibold text-slate-700 mb-1">Meal Session</label>
        <select value={mealType} onChange={(e) => setMealType(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
          <option value="Breakfast">Breakfast (7:00 – 8:00 AM)</option>
          <option value="Lunch">Lunch (12:00 – 1:00 PM)</option>
          <option value="Evening Snack">Evening Snack (4:00 – 4:30 PM)</option>
          <option value="Dinner">Dinner (7:00 – 8:00 PM)</option>
        </select>
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-slate-200 font-semibold text-slate-600 cursor-pointer">
          Cancel
        </button>
        <button type="button" onClick={() => {
          onConfirm(ward, mealType);
          onClose();
        }} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold cursor-pointer">
          <Check className="w-3.5 h-3.5" />
          <span>Dispatch Batch</span>
        </button>
      </div>
    </div>
  </ModalShell>;
};
export const AddPatientModal = ({ nextUhid, onClose, onAdd }) => {
  const [name, setName] = useState("");
  const [age, setAge] = useState(45);
  const [gender, setGender] = useState("Male");
  const [ward, setWard] = useState("General Ward");
  const [bedNo, setBedNo] = useState("16");
  const [diagnosis, setDiagnosis] = useState("");
  const [nutritionRisk, setNutritionRisk] = useState("Moderate");
  const [nrsScore, setNrsScore] = useState(2);
  const [bmi, setBmi] = useState(22.4);
  const [feedingRoute, setFeedingRoute] = useState("Oral");
  const [dietType, setDietType] = useState("High Protein");
  const [calorieTarget, setCalorieTarget] = useState(1900);
  const [proteinTarget, setProteinTarget] = useState(95);
  const [allergiesText, setAllergiesText] = useState("None");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !diagnosis.trim()) return;
    const wardPrefix = ward === "General Ward" ? "General" : ward;
    const allergies = allergiesText.split(",").map((s) => s.trim()).filter(Boolean);
    onAdd({
      id: `pat-${Date.now()}`,
      uhid: nextUhid,
      name: name.trim(),
      age,
      gender,
      wardBed: ward === "Ward - 07" ? "Ward - 07" : `${wardPrefix} - ${bedNo.padStart(2, "0")}`,
      ward,
      diagnosis: diagnosis.trim(),
      nutritionRisk,
      nrsScore,
      bmi,
      feedingRoute,
      dietType,
      calorieTarget,
      proteinTarget,
      allergies: allergies.length > 0 ? allergies : ["None"],
      lastScreened: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      }),
      dietitian: "Dr. S. Meenakshi"
    });
    onClose();
  };
  return <ModalShell title="Add New Inpatient (Nutrition Screening)" subtitle={`Register inpatient & assign initial diet plan • ${nextUhid}`} onClose={onClose} maxWidth="max-w-xl">
    <form onSubmit={handleSubmit} className="space-y-3 text-xs">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2">
          <label className="block font-semibold text-slate-700 mb-1">Patient Name *</label>
          <input required autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Mr. Ramesh Verma" className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/30" />
        </div>
        <div>
          <label className="block font-semibold text-slate-700 mb-1">UHID</label>
          <input readOnly value={nextUhid} className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-bold text-slate-700" />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Age (Yrs)</label>
          <input type="number" min={0} max={120} value={age} onChange={(e) => setAge(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200" />
        </div>
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Gender</label>
          <select value={gender} onChange={(e) => setGender(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Ward / Unit</label>
          <select value={ward} onChange={(e) => setWard(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
            <option value="ICU">ICU</option>
            <option value="HDU">HDU</option>
            <option value="CCU">CCU</option>
            <option value="NICU">NICU</option>
            <option value="General Ward">General Ward</option>
            <option value="Ward - 07">Ward - 07</option>
          </select>
        </div>
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Bed No.</label>
          <input value={bedNo} onChange={(e) => setBedNo(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200" />
        </div>
      </div>

      <div>
        <label className="block font-semibold text-slate-700 mb-1">Clinical Diagnosis *</label>
        <input required value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} placeholder="e.g., Post-Cholecystectomy / Type 2 Diabetes" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Nutrition Risk</label>
          <select value={nutritionRisk} onChange={(e) => setNutritionRisk(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
            <option value="High">High</option>
            <option value="Moderate">Moderate</option>
            <option value="Low">Low</option>
          </select>
        </div>
        <div>
          <label className="block font-semibold text-slate-700 mb-1">NRS-2002 Score</label>
          <input type="number" min={1} max={7} value={nrsScore} onChange={(e) => setNrsScore(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200" />
        </div>
        <div>
          <label className="block font-semibold text-slate-700 mb-1">BMI (kg/m²)</label>
          <input type="number" step="0.1" value={bmi} onChange={(e) => setBmi(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200" />
        </div>
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Feeding Route</label>
          <select value={feedingRoute} onChange={(e) => setFeedingRoute(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
            <option value="Oral">Oral</option>
            <option value="Oral + ONS">Oral + ONS</option>
            <option value="Enteral (RT)">Enteral (RT)</option>
            <option value="Parenteral (TPN)">Parenteral (TPN)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Diet Type</label>
          <select value={dietType} onChange={(e) => setDietType(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
            <option value="High Protein">High Protein</option>
            <option value="Diabetic Diet">Diabetic Diet</option>
            <option value="Renal Diet">Renal Diet</option>
            <option value="Cardiac Diet">Cardiac Diet</option>
            <option value="Low Sodium">Low Sodium</option>
            <option value="Standard Diet">Standard Diet</option>
          </select>
        </div>
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Calories (kcal)</label>
          <input type="number" value={calorieTarget} onChange={(e) => setCalorieTarget(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200" />
        </div>
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Protein (g)</label>
          <input type="number" value={proteinTarget} onChange={(e) => setProteinTarget(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200" />
        </div>
        <div>
          <label className="block font-semibold text-slate-700 mb-1">Allergies</label>
          <input value={allergiesText} onChange={(e) => setAllergiesText(e.target.value)} placeholder="None or Peanuts, Soy" className="w-full px-3 py-2 rounded-xl border border-slate-200" />
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-slate-200 font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer">
          Cancel
        </button>
        <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold cursor-pointer">
          Save Patient
        </button>
      </div>
    </form>
  </ModalShell>;
};
