import React, { useState } from "react";
import { Building2, CalendarClock, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, FileText, Layers, Package, PackagePlus, RefreshCw, Search, ShoppingCart, TriangleAlert, Utensils, X } from "lucide-react";
import { AreaTrendChart, DonutChart, GroupedBarChart } from "../components/Charts";
import { InvoiceModal } from "../components/InvoiceModal";
import { KpiCard } from "../components/KpiCard";
import { PageHeader } from "../components/PageHeader";
export const InventoryPage = ({ selectedWard, onWardChange, inventory, orders, onRestockItem, onSetStockLevel, onPlaceOrder, onReceiveOrder, onRevertOrder, onOpenAddItem, onBack, backLabel }) => {
	const [stockTab, setStockTab] = useState("all");
	const [search, setSearch] = useState("");
	const [stockPage, setStockPage] = useState(1);
	const [orderingItem, setOrderingItem] = useState(null);
	const [orderQty, setOrderQty] = useState(100);
	const [unitPrice, setUnitPrice] = useState(120);
	const [supplier, setSupplier] = useState("FreshHarvest Hospital Supplies");
	const [editingStockId, setEditingStockId] = useState(null);
	const [editingStockVal, setEditingStockVal] = useState(0);
	const [selectedSupplier, setSelectedSupplier] = useState("All");
	const [orderPhaseFilter, setOrderPhaseFilter] = useState("all");
	const [poSearch, setPoSearch] = useState("");
	const [poPage, setPoPage] = useState(1);
	const [invoiceOrder, setInvoiceOrder] = useState(null);
	const totalItems = inventory.length;
	const totalStock = inventory.reduce((s, i) => s + i.currentStock, 0);
	const lowStockItems = inventory.filter((i) => i.status === "Low Stock");
	const expiringSoonCount = inventory.filter((i) => i.expiryDays <= 7).length;
	const pendingOrdersCount = orders.filter((o) => o.status !== "Delivered").length;
	const catSum = (cat) => inventory.filter((i) => i.category === cat).reduce((s, i) => s + i.currentStock, 0);
	const stockDenominator = totalStock || 1;
	const catPct = (cat) => Math.round(catSum(cat) / stockDenominator * 100);
	const grainsPct = catPct("Grains");
	const proteinPct = catPct("Protein");
	const dairyPct = catPct("Dairy");
	const vegPct = catPct("Vegetables");
	const fruitsPct = Math.max(0, 100 - grainsPct - proteinPct - dairyPct - vegPct);
	const stockSegments = [
		{
			label: "Grains",
			value: grainsPct,
			color: "#34d399",
			displayValue: `${catSum("Grains")} kg`
		},
		{
			label: "Protein",
			value: proteinPct,
			color: "#60a5fa",
			displayValue: `${catSum("Protein")}`
		},
		{
			label: "Dairy",
			value: dairyPct,
			color: "#fbbf24",
			displayValue: `${catSum("Dairy")}`
		},
		{
			label: "Vegetables",
			value: vegPct,
			color: "#2dd4bf",
			displayValue: `${catSum("Vegetables")} kg`
		},
		{
			label: "Fruits",
			value: fruitsPct,
			color: "#fb7185",
			displayValue: `${catSum("Fruits")} kg`
		}
	];
	const exp3 = inventory.filter((i) => i.expiryDays <= 3).length;
	const exp7 = inventory.filter((i) => i.expiryDays > 3 && i.expiryDays <= 7).length;
	const exp15 = inventory.filter((i) => i.expiryDays > 7 && i.expiryDays <= 15).length;
	const expOver = inventory.filter((i) => i.expiryDays > 15).length;
	const expirySegments = [
		{
			label: "≤ 3 Days",
			value: exp3,
			color: "#fb7185",
			displayValue: String(exp3)
		},
		{
			label: "4–7 Days",
			value: exp7,
			color: "#fbbf24",
			displayValue: String(exp7)
		},
		{
			label: "8–15 Days",
			value: exp15,
			color: "#7dd3fc",
			displayValue: String(exp15)
		},
		{
			label: "> 15 Days",
			value: expOver,
			color: "#6ee7b7",
			displayValue: String(expOver)
		}
	];
	const purchaseVsConsumption = [
		{
			label: "Aug",
			primary: 1450,
			secondary: 1280
		},
		{
			label: "Sep",
			primary: 1500,
			secondary: 1380
		},
		{
			label: "Oct",
			primary: 1750,
			secondary: 1600
		},
		{
			label: "Nov",
			primary: 2050,
			secondary: 1850
		},
		{
			label: "Dec",
			primary: 3420,
			secondary: 3128
		}
	];
	const stockTrend = [
		{
			label: "29 Nov",
			value: 4100
		},
		{
			label: "06 Dec",
			value: 4350
		},
		{
			label: "13 Dec",
			value: 4620
		},
		{
			label: "20 Dec",
			value: 4480
		},
		{
			label: "29 Dec",
			value: totalStock
		}
	];
	const topConsumed = [
		{
			name: "Rice",
			amount: "820 kg",
			pct: 92
		},
		{
			name: "Chicken",
			amount: "480 kg",
			pct: 64
		},
		{
			name: "Milk",
			amount: "320 L",
			pct: 48
		},
		{
			name: "Egg",
			amount: "260 Nos",
			pct: 38
		},
		{
			name: "Spinach",
			amount: "180 kg",
			pct: 26
		}
	];
	const q = search.trim().toLowerCase();
	const filteredInventory = inventory.filter((item) => {
		const tabOk = stockTab === "all" || stockTab === "low" && item.status === "Low Stock" || stockTab === "expiring" && item.expiryDays <= 7;
		const qOk = !q || item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
		return tabOk && qOk;
	});
	const stockPageSize = 3;
	const totalStockPages = Math.max(1, Math.ceil(filteredInventory.length / stockPageSize));
	const currentStockPage = Math.min(stockPage, totalStockPages);
	const paginatedInventory = filteredInventory.slice((currentStockPage - 1) * stockPageSize, currentStockPage * stockPageSize);
	const handleOpenOrder = (item) => {
		setOrderingItem(item);
		setOrderQty(Math.max(50, item.minLevel));
		setUnitPrice(item.category === "Protein" ? 260 : item.category === "Dairy" ? 95 : 75);
	};
	const handleSubmitOrder = (e) => {
		e.preventDefault();
		if (!orderingItem || orderQty <= 0) return;
		onPlaceOrder(orderingItem, orderQty, unitPrice, supplier);
		setOrderingItem(null);
		setStockTab("orders");
	};
	return <div>
      <PageHeader title="Inventory - Dietary & Nutrition" breadcrumb="Dietary & Nutrition > Inventory" selectedWard={selectedWard} onWardChange={onWardChange} ctaLabel="Add Item" onCtaClick={onOpenAddItem} onBack={onBack} backLabel={backLabel} />

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-2.5">
        <KpiCard label="Total Items" value={totalItems} icon={<Package className="w-5 h-5 text-blue-500" />} iconBg="bg-blue-50" />
        <KpiCard label="Total Stock Units" value={totalStock.toLocaleString()} icon={<Layers className="w-5 h-5 text-rose-400" />} iconBg="bg-rose-50" />
        <KpiCard label="This Month Purchase" value="3,420 kg" icon={<ShoppingCart className="w-5 h-5 text-sky-500" />} iconBg="bg-sky-50" />
        <KpiCard label="This Month Consumption" value="3,128 kg" icon={<Utensils className="w-5 h-5 text-teal-500" />} iconBg="bg-teal-50" />
        <KpiCard label="Low Stock" value={lowStockItems.length} valueColor="text-rose-500" icon={<TriangleAlert className="w-5 h-5 text-rose-500" />} iconBg="bg-rose-50" />
        <KpiCard label="Expiring ≤ 7 Days" value={expiringSoonCount} icon={<CalendarClock className="w-5 h-5 text-amber-500" />} iconBg="bg-amber-50" />
      </div>

      {/* Middle Row: 3 Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 mb-2.5">
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3.5">
          <h2 className="text-[15px] font-extrabold text-slate-800 mb-3">Stock by Category</h2>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <DonutChart segments={stockSegments} centerValue={totalStock.toLocaleString()} centerLabel="Total Units" size={156} strokeWidth={22} />
            <div className="space-y-2 w-full sm:flex-1">
              {stockSegments.map((s) => <div key={s.label} className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-2 font-semibold text-slate-700">
                    <span className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: s.color }} />
                    {s.label}
                  </span>
                  <span className="font-extrabold text-slate-800">{s.value}%</span>
                </div>)}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3.5">
          <h2 className="text-[15px] font-extrabold text-slate-800 mb-2">
            Purchase vs Consumption
          </h2>
          <GroupedBarChart data={purchaseVsConsumption} primaryLabel="Purchase" secondaryLabel="Consumption" />
        </div>

        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3.5">
          <h2 className="text-[15px] font-extrabold text-slate-800 mb-2">
            Stock Trend (Last 30 Days)
          </h2>
          <AreaTrendChart data={stockTrend} minVal={3800} maxVal={Math.max(5500, totalStock + 400)} yLabels={[
		"5,500",
		"5,000",
		"4,500",
		"4,000"
	]} badgeText={`${totalStock.toLocaleString()} u`} />
        </div>
      </div>

      {/* Bottom Row: Top Consumed + Expiry Status */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 mb-2.5">
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3.5">
          <h2 className="text-[15px] font-extrabold text-slate-800 mb-3">
            Top Consumed Items (This Month)
          </h2>
          <div className="space-y-2.5">
            {topConsumed.map((item) => <div key={item.name} className="flex items-center gap-3 text-xs relative group cursor-pointer hover:bg-slate-50/80 rounded-lg px-1.5 py-0.5 -mx-1.5 transition-colors">
                <span className="w-16 font-bold text-slate-800">{item.name}</span>
                <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-emerald-400 group-hover:bg-emerald-500 transition-all duration-200" style={{ width: `${item.pct}%` }} />
                </div>
                <span className="w-14 text-right font-extrabold text-slate-800">{item.amount}</span>
                <div className="hidden group-hover:block absolute -top-7 left-1/2 -translate-x-1/2 z-20 bg-slate-800 text-white text-[10.5px] font-semibold px-2.5 py-1 rounded-lg shadow-lg whitespace-nowrap pointer-events-none">
                  {item.name}: {item.amount} ({item.pct}% of monthly peak)
                </div>
              </div>)}
          </div>
        </div>

        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3.5">
          <h2 className="text-[15px] font-extrabold text-slate-800 mb-2">Expiry Status</h2>
          <div className="flex flex-col sm:flex-row items-center justify-around gap-4">
            <DonutChart segments={expirySegments} centerValue={String(totalItems)} centerLabel="Items" size={136} strokeWidth={18} />
            <div className="space-y-2 w-full sm:flex-1 sm:max-w-[220px] text-xs">
              {expirySegments.map((e) => <div key={e.label} className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                    <span className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: e.color }} />
                    {e.label}
                  </span>
                  <span className="font-extrabold text-slate-800">{e.value} items</span>
                </div>)}
            </div>
          </div>
        </div>
      </div>

      {/* Stock Management: Order & Restock Console */}
      <div className="bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] p-3.5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
          <div>
            <h2 className="text-[15px] font-extrabold text-slate-800">
              Stock Management — Order &amp; Restock
            </h2>
            <p className="text-xs text-slate-500">
              Place supplier purchase orders, receive deliveries, or restock kitchen items directly
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {stockTab !== "orders" && <div className="relative w-full sm:w-52">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2" />
                <input value={search} onChange={(e) => {
		setSearch(e.target.value);
		setStockPage(1);
	}} placeholder="Search stock item..." className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs w-full focus:outline-none focus:ring-2 focus:ring-teal-500/30" />
              </div>}

            {[
		{
			id: "all",
			label: `All Stock (${inventory.length})`
		},
		{
			id: "low",
			label: `Low Stock (${lowStockItems.length})`
		},
		{
			id: "expiring",
			label: `Expiring (${expiringSoonCount})`
		},
		{
			id: "orders",
			label: `PO History (${orders.length} • ${pendingOrdersCount} active)`
		}
	].map((t) => <button key={t.id} type="button" onClick={() => {
		setStockTab(t.id);
		setStockPage(1);
	}} className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${stockTab === t.id ? "bg-teal-600/85 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
                {t.label}
              </button>)}
          </div>
        </div>

        {/* Inline Order Form Banner */}
        {orderingItem && <form onSubmit={handleSubmitOrder} className="mb-3 p-3.5 rounded-2xl bg-teal-50/50 border border-teal-200/80 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-xs">
            <div>
              <div className="font-extrabold text-slate-800 flex items-center gap-1.5">
                <ShoppingCart className="w-4 h-4 text-teal-600" />
                <span>New Purchase Order: {orderingItem.name}</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Current: {orderingItem.currentStock} {orderingItem.unit} • Min. Level: {orderingItem.minLevel}{" "}
                {orderingItem.unit}
              </div>
            </div>

            <div className="flex flex-wrap items-end gap-2.5">
              <div>
                <label className="block text-[10.5px] font-bold text-slate-600 mb-1">
                  Order Qty ({orderingItem.unit})
                </label>
                <input type="number" min={1} value={orderQty} onChange={(e) => setOrderQty(Number(e.target.value))} className="w-24 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white font-bold" />
              </div>
              <div>
                <label className="block text-[10.5px] font-bold text-slate-600 mb-1">
                  Unit Price (₹)
                </label>
                <input type="number" min={1} value={unitPrice} onChange={(e) => setUnitPrice(Number(e.target.value))} className="w-24 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white font-bold" />
              </div>
              <div>
                <label className="block text-[10.5px] font-bold text-slate-600 mb-1">Supplier</label>
                <select value={supplier} onChange={(e) => setSupplier(e.target.value)} className="px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white font-semibold">
                  <option value="FreshHarvest Hospital Supplies">FreshHarvest Hospital Supplies</option>
                  <option value="DairyPure Clinical Foods">DairyPure Clinical Foods</option>
                  <option value="NutriCore Wholesale">NutriCore Wholesale</option>
                </select>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-white border border-teal-200 font-extrabold text-teal-800">
                Total: ₹{(orderQty * unitPrice).toLocaleString()}
              </div>
              <button type="submit" className="px-3.5 py-1.5 rounded-xl bg-teal-600/90 hover:bg-teal-600 text-white font-bold cursor-pointer">
                Place Order
              </button>
              <button type="button" onClick={() => setOrderingItem(null)} className="p-1.5 rounded-lg hover:bg-slate-200/70 text-slate-500 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
          </form>}

        {/* Inventory Table vs Purchase Orders Table */}
        {stockTab !== "orders" ? <div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 text-[11px] font-bold text-slate-600">
                    <th className="py-2 px-3 rounded-l-xl">Item</th>
                    <th className="py-2 px-2">Category</th>
                    <th className="py-2 px-2">Current Stock</th>
                    <th className="py-2 px-2">Min. Level</th>
                    <th className="py-2 px-2">Expiry</th>
                    <th className="py-2 px-2">Status</th>
                    <th className="py-2 px-3 rounded-r-xl text-right">Order &amp; Restock</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paginatedInventory.map((item) => <tr key={item.id} className="hover:bg-slate-50/70">
                      <td className="py-2 px-3 font-bold text-slate-800">{item.name}</td>
                    <td className="py-2.5 px-2 text-slate-600">{item.category}</td>
                    <td className="py-2.5 px-2 font-bold text-slate-800">
                      {editingStockId === item.id ? <div className="inline-flex items-center gap-1">
                          <input type="number" min={0} autoFocus value={editingStockVal} onChange={(e) => setEditingStockVal(Number(e.target.value))} onKeyDown={(e) => {
		if (e.key === "Enter") {
			onSetStockLevel(item.id, editingStockVal);
			setEditingStockId(null);
		}
	}} className="w-20 px-2 py-1 rounded-lg border border-teal-300 bg-white text-xs font-bold" />
                          <button type="button" onClick={() => {
		onSetStockLevel(item.id, editingStockVal);
		setEditingStockId(null);
	}} className="px-2 py-1 rounded-lg bg-teal-600 text-white text-[10.5px] font-bold cursor-pointer">
                            Save
                          </button>
                        </div> : <div className="inline-flex items-center gap-1.5">
                          <button type="button" onClick={() => onSetStockLevel(item.id, item.currentStock - 10)} title="Decrease by 10" className="w-5 h-5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center cursor-pointer">
                            -
                          </button>
                          <button type="button" onClick={() => {
		setEditingStockId(item.id);
		setEditingStockVal(item.currentStock);
	}} title="Click to set exact stock availability" className="px-1.5 py-0.5 rounded hover:bg-teal-50 hover:text-teal-700 cursor-pointer">
                            {item.currentStock} {item.unit}
                          </button>
                          <button type="button" onClick={() => onSetStockLevel(item.id, item.currentStock + 10)} title="Increase by 10" className="w-5 h-5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center cursor-pointer">
                            +
                          </button>
                        </div>}
                    </td>
                    <td className="py-2.5 px-2 text-slate-600">
                      {item.minLevel} {item.unit}
                    </td>
                    <td className="py-2.5 px-2 text-slate-600">{item.expiryDays} days</td>
                    <td className="py-2.5 px-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${item.status === "Low Stock" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-700"}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button type="button" onClick={() => handleOpenOrder(item)} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 text-[11px] font-bold cursor-pointer">
                          <ShoppingCart className="w-3 h-3" />
                          Order
                        </button>
                        <button type="button" onClick={() => onRestockItem(item.id, 50)} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[11px] font-bold cursor-pointer">
                          <RefreshCw className="w-3 h-3" />
                          +50 Restock
                        </button>
                      </div>
                    </td>
                  </tr>)}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between pt-2.5 mt-2 border-t border-slate-100 text-xs">
            <span className="text-slate-500 font-medium">
              Showing {filteredInventory.length === 0 ? 0 : (currentStockPage - 1) * stockPageSize + 1}–
              {Math.min(currentStockPage * stockPageSize, filteredInventory.length)} of{" "}
              {filteredInventory.length} items
            </span>
            <div className="flex items-center gap-1">
              <button type="button" disabled={currentStockPage <= 1} onClick={() => setStockPage((p) => Math.max(1, p - 1))} className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 disabled:opacity-40 cursor-pointer">
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              {Array.from({ length: totalStockPages }, (_, i) => i + 1).map((n) => <button key={n} type="button" onClick={() => setStockPage(n)} className={`w-7 h-7 rounded-lg text-xs font-bold cursor-pointer ${currentStockPage === n ? "bg-teal-600/90 text-white" : "text-slate-700 hover:bg-slate-100"}`}>
                  {n}
                </button>)}
              <button type="button" disabled={currentStockPage >= totalStockPages} onClick={() => setStockPage((p) => Math.min(totalStockPages, p + 1))} className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 disabled:opacity-40 cursor-pointer">
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          </div> : <div className="space-y-3">
            {/* Scalable Company Selector + Single-Row Company Analysis Strip */}
            {(() => {
		const suppliers = Array.from(new Set(orders.map((o) => o.supplier))).sort();
		const scopedOrders = selectedSupplier === "All" ? orders : orders.filter((o) => o.supplier === selectedSupplier);
		const activeList = scopedOrders.filter((o) => o.status !== "Delivered");
		const prevList = scopedOrders.filter((o) => o.status === "Delivered");
		const activeAmt = activeList.reduce((s, o) => s + o.totalAmount, 0);
		const prevAmt = prevList.reduce((s, o) => s + o.totalAmount, 0);
		const totalAmt = activeAmt + prevAmt;
		const pq = poSearch.trim().toLowerCase();
		const filteredOrders = scopedOrders.filter((po) => {
			const phaseOk = orderPhaseFilter === "all" || orderPhaseFilter === "current" && po.status !== "Delivered" || orderPhaseFilter === "previous" && po.status === "Delivered";
			const searchOk = !pq || po.poNumber.toLowerCase().includes(pq) || po.itemName.toLowerCase().includes(pq) || po.supplier.toLowerCase().includes(pq);
			return phaseOk && searchOk;
		});
		const pageSize = 5;
		const totalPoPages = Math.max(1, Math.ceil(filteredOrders.length / pageSize));
		const currentPoPage = Math.min(poPage, totalPoPages);
		const paginatedOrders = filteredOrders.slice((currentPoPage - 1) * pageSize, currentPoPage * pageSize);
		return <>
                  {/* Controls Row: Company Dropdown + PO Search + Phase Filter */}
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 p-3 rounded-2xl bg-slate-50/80 border border-slate-200/70">
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="relative inline-flex items-center">
                        <Building2 className="w-3.5 h-3.5 text-teal-600 absolute left-3 pointer-events-none" />
                        <select aria-label="Filter by Company" value={selectedSupplier} onChange={(e) => {
			setSelectedSupplier(e.target.value);
			setPoPage(1);
		}} className="appearance-none pl-8 pr-8 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500/30 cursor-pointer">
                          <option value="All">All Companies ({suppliers.length})</option>
                          {suppliers.map((sup) => <option key={sup} value={sup}>
                              {sup}
                            </option>)}
                        </select>
                        <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 pointer-events-none" />
                      </div>

                      <div className="relative w-full sm:w-56">
                        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2" />
                        <input value={poSearch} onChange={(e) => {
			setPoSearch(e.target.value);
			setPoPage(1);
		}} placeholder="Search PO#, item, company..." className="pl-8 pr-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs w-full focus:outline-none focus:ring-2 focus:ring-teal-500/30" />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {[
			{
				id: "all",
				label: `All (${scopedOrders.length})`
			},
			{
				id: "current",
				label: `Current (${activeList.length})`
			},
			{
				id: "previous",
				label: `Previous (${prevList.length})`
			}
		].map((f) => <button key={f.id} type="button" onClick={() => {
			setOrderPhaseFilter(f.id);
			setPoPage(1);
		}} className={`px-3 py-1.5 rounded-xl text-[11px] font-bold cursor-pointer ${orderPhaseFilter === f.id ? "bg-sky-500/85 text-white" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"}`}>
                          {f.label}
                        </button>)}
                    </div>
                  </div>

                  {/* Compact Single-Row Company Summary Strip */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                    <div className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
                      <div className="text-[10.5px] font-semibold text-slate-500">Selected Scope</div>
                      <div className="font-extrabold text-slate-800 truncate mt-0.5">
                        {selectedSupplier === "All" ? `All (${suppliers.length} Companies)` : selectedSupplier}
                      </div>
                    </div>
                    <div className="px-3.5 py-2.5 rounded-xl bg-amber-50/60 border border-amber-200/60">
                      <div className="text-[10.5px] font-semibold text-amber-700">Current Orders</div>
                      <div className="font-extrabold text-slate-800 mt-0.5">
                        {activeList.length} POs • ₹{activeAmt.toLocaleString()}
                      </div>
                    </div>
                    <div className="px-3.5 py-2.5 rounded-xl bg-emerald-50/60 border border-emerald-200/60">
                      <div className="text-[10.5px] font-semibold text-emerald-700">Previous History</div>
                      <div className="font-extrabold text-slate-800 mt-0.5">
                        {prevList.length} POs • ₹{prevAmt.toLocaleString()}
                      </div>
                    </div>
                    <div className="px-3.5 py-2.5 rounded-xl bg-teal-50/60 border border-teal-200/60">
                      <div className="text-[10.5px] font-semibold text-teal-700">Total Spend</div>
                      <div className="font-extrabold text-teal-800 mt-0.5">
                        {scopedOrders.length} POs • ₹{totalAmt.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {/* PO History Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50 text-[11px] font-bold text-slate-600">
                          <th className="py-2 px-3 rounded-l-xl">PO Number</th>
                          <th className="py-2 px-2">Order Date</th>
                          <th className="py-2 px-2">Item</th>
                          <th className="py-2 px-2">Quantity</th>
                          <th className="py-2 px-2">Amount</th>
                          <th className="py-2 px-2">Supplier</th>
                          <th className="py-2 px-2">Delivery / Expected</th>
                          <th className="py-2 px-3 rounded-r-xl text-right">Invoice &amp; Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {paginatedOrders.map((po) => <tr key={po.id} className="hover:bg-slate-50/70">
                            <td className="py-2.5 px-3 font-bold text-slate-800 whitespace-nowrap">
                              <button type="button" onClick={() => setInvoiceOrder(po)} className="hover:text-teal-700 hover:underline cursor-pointer">
                                {po.poNumber}
                              </button>
                            </td>
                            <td className="py-2.5 px-2 text-slate-600 whitespace-nowrap">
                              {po.orderDate}
                            </td>
                            <td className="py-2.5 px-2 font-semibold text-slate-800">{po.itemName}</td>
                            <td className="py-2.5 px-2 font-bold text-teal-700 whitespace-nowrap">
                              +{po.quantity} {po.unit}
                            </td>
                            <td className="py-2.5 px-2 font-extrabold text-slate-800 whitespace-nowrap">
                              ₹{po.totalAmount.toLocaleString()}
                            </td>
                            <td className="py-2.5 px-2 text-slate-600">{po.supplier}</td>
                            <td className="py-2.5 px-2 text-slate-600 whitespace-nowrap">
                              {po.deliveredDate ?? po.expectedDate}
                            </td>
                            <td className="py-2.5 px-3 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                <button type="button" onClick={() => setInvoiceOrder(po)} title="View full invoice" className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold cursor-pointer">
                                  <FileText className="w-3 h-3" />
                                  Invoice
                                </button>
                                {po.status !== "Delivered" ? <button type="button" onClick={() => onReceiveOrder(po.id)} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-600/90 hover:bg-teal-600 text-white text-[11px] font-bold cursor-pointer">
                                    <PackagePlus className="w-3 h-3" />
                                    Receive Stock
                                  </button> : <button type="button" onClick={() => onRevertOrder(po.id)} title="Click to mark as Not Delivered" className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-[11px] cursor-pointer transition-colors">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    <span>Delivered</span>
                                  </button>}
                              </div>
                            </td>
                          </tr>)}
                      </tbody>
                    </table>
                  </div>

                  {/* Pagination */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                    <span className="text-slate-500 font-medium">
                      Showing {filteredOrders.length === 0 ? 0 : (currentPoPage - 1) * pageSize + 1}–
                      {Math.min(currentPoPage * pageSize, filteredOrders.length)} of{" "}
                      {filteredOrders.length} orders
                    </span>
                    <div className="flex items-center gap-1">
                      <button type="button" disabled={currentPoPage <= 1} onClick={() => setPoPage((p) => Math.max(1, p - 1))} className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 disabled:opacity-40 cursor-pointer">
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      {Array.from({ length: totalPoPages }, (_, i) => i + 1).map((n) => <button key={n} type="button" onClick={() => setPoPage(n)} className={`w-7 h-7 rounded-lg text-xs font-bold cursor-pointer ${currentPoPage === n ? "bg-teal-600/90 text-white" : "text-slate-700 hover:bg-slate-100"}`}>
                          {n}
                        </button>)}
                      <button type="button" disabled={currentPoPage >= totalPoPages} onClick={() => setPoPage((p) => Math.min(totalPoPages, p + 1))} className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 disabled:opacity-40 cursor-pointer">
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </>;
	})()}
          </div>}
      </div>

      {invoiceOrder && <InvoiceModal order={invoiceOrder} onClose={() => setInvoiceOrder(null)} />}
    </div>;
};
