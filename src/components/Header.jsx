import React, { useEffect, useState } from "react";
import { Bell, CalendarClock, ClipboardList, FileBarChart2, LayoutGrid, Menu, Package, Search, Users, UtensilsCrossed, X } from "lucide-react";
const NAV_ITEMS = [
	{
		id: "dashboard",
		label: "Dashboard",
		icon: LayoutGrid
	},
	{
		id: "patients",
		label: "Patients",
		icon: Users
	},
	{
		id: "diet-plans",
		label: "Diet Plans",
		icon: ClipboardList
	},
	{
		id: "meal-service",
		label: "Meal Service",
		icon: UtensilsCrossed
	},
	{
		id: "inventory",
		label: "Inventory",
		icon: Package
	},
	{
		id: "reports",
		label: "Reports",
		icon: FileBarChart2
	}
];
export const Header = ({ activeTab, onTabChange, onOpenSearch, onSelectPatient, alerts }) => {
	const [showNotif, setShowNotif] = useState(false);
	const [showProfile, setShowProfile] = useState(false);
	const [showMobileMenu, setShowMobileMenu] = useState(false);
	const [now, setNow] = useState(() => new Date());
	const [isScrolled, setIsScrolled] = useState(false);
	useEffect(() => {
		const timer = setInterval(() => setNow(new Date()), 1e3);
		return () => clearInterval(timer);
	}, []);
	useEffect(() => {
		const onScroll = () => {
			setIsScrolled(window.scrollY > 24);
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	const dayStr = now.toLocaleDateString("en-US", { weekday: "short" });
	const dateStr = now.toLocaleDateString("en-GB", {
		day: "2-digit",
		month: "short",
		year: "numeric"
	});
	const timeStr = now.toLocaleTimeString("en-US", {
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hour12: true
	});
	return <>
      <header className="relative z-40 bg-white/95 backdrop-blur border-b border-slate-200/80 shadow-[0_1px_8px_rgba(15,23,42,0.04)]">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-4">
          {/* BloomLife Hospital Brand Logo */}
          <button type="button" onClick={() => onTabChange("dashboard")} className="flex flex-col items-start justify-center text-left focus:outline-none shrink-0 cursor-pointer">
            <img src="/bloomlife-logo.png" alt="BloomLife Hospital" className="h-7 sm:h-8 w-auto object-contain" />
            <span className="text-[9px] sm:text-[10px] font-bold tracking-wide text-emerald-700 leading-none mt-0.5 whitespace-nowrap">
              Nutrition &amp; Dietary Dashboard
            </span>
          </button>

          {/* Center Navigation (visible at top when not scrolled) */}
          {!isScrolled && <nav className="hidden lg:flex items-center gap-1.5">
              {NAV_ITEMS.map((item) => {
		const Icon = item.icon;
		const isActive = activeTab === item.id;
		return <button key={item.id} type="button" onClick={() => onTabChange(item.id)} className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap cursor-pointer ${isActive ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80 shadow-xs" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"}`}>
                    <Icon className={`w-4 h-4 ${isActive ? "text-emerald-600" : "text-slate-500"}`} />
                    <span>{item.label}</span>
                  </button>;
	})}
            </nav>}

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 relative">
          {/* Live Day, Date & Time (no box) */}
          <div className="hidden md:flex items-center gap-1.5 text-xs mr-1">
            <CalendarClock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="font-bold text-slate-800">{dayStr}, {dateStr}</span>
              <span className="text-slate-300">•</span>
              <span className="font-semibold text-emerald-700 tabular-nums">{timeStr}</span>
            </div>
          </div>

          <button type="button" onClick={onOpenSearch} title="Quick Search (Patients, Diet Plans, Inventory)" className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200/80 flex items-center justify-center text-slate-600 transition-colors cursor-pointer">
            <Search className="w-4 h-4" />
          </button>

          <div className="relative">
            <button type="button" onClick={() => setShowNotif((prev) => !prev)} title="Notifications" className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200/80 flex items-center justify-center text-slate-600 transition-colors cursor-pointer relative">
              <Bell className="w-4 h-4" />
              {alerts.length > 0 && <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-rose-400 text-white text-[10px] font-bold flex items-center justify-center">
                  {alerts.length}
                </span>}
            </button>

            {showNotif && <div className="fixed sm:absolute right-3 sm:right-0 left-3 sm:left-auto top-16 sm:top-auto sm:mt-2 sm:w-80 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 z-50">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                  <span className="text-sm font-bold text-slate-900">Dietary Alerts</span>
                  <button type="button" onClick={() => setShowNotif(false)} className="text-xs font-medium text-emerald-700 hover:underline cursor-pointer">
                    Close
                  </button>
                </div>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {alerts.map((a) => <button key={a.id} type="button" onClick={() => {
		if (a.patientUhid) {
			onSelectPatient(a.patientUhid);
			setShowNotif(false);
		}
	}} className={`w-full text-left p-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50/70 transition-colors ${a.patientUhid ? "cursor-pointer" : ""}`}>
                      <p className="text-xs font-semibold text-slate-800">{a.title}</p>
                      <div className="flex items-center justify-between mt-1 text-[11px] text-slate-500">
                        <span>{a.ward ?? "All Wards"}</span>
                        <span>{a.time}</span>
                      </div>
                    </button>)}
                </div>
              </div>}
          </div>

          <div className="relative">
            <button type="button" onClick={() => {
		setShowProfile((p) => !p);
		setShowNotif(false);
	}} title="Dietary Supervisor (DS)" className="w-9 h-9 rounded-full bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold flex items-center justify-center select-none shadow-xs cursor-pointer">
              DS
            </button>
            {showProfile && <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-3.5 z-50 text-xs">
                <div className="font-extrabold text-slate-900">Dietary Supervisor (DS)</div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Dr. S. Meenakshi • Clinical Nutrition
                </div>
                <div className="mt-2.5 pt-2.5 border-t border-slate-100 space-y-1 text-[11px] text-slate-600">
                  <div>Unit: Central Dietary Kitchen</div>
                  <div>Shift: 07:00 AM – 03:00 PM</div>
                </div>
                <div className="mt-3 flex gap-2">
                  <button type="button" onClick={() => {
		onTabChange("reports");
		setShowProfile(false);
	}} className="flex-1 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold cursor-pointer">
                    Reports
                  </button>
                  <button type="button" onClick={() => {
		onTabChange("inventory");
		setShowProfile(false);
	}} className="flex-1 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer">
                    Inventory
                  </button>
                </div>
              </div>}
          </div>

          {/* Mobile Three-Line (Hamburger) Menu Button */}
          <button
            type="button"
            onClick={() => {
              setShowMobileMenu((prev) => !prev);
              setShowNotif(false);
              setShowProfile(false);
            }}
            aria-label={showMobileMenu ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={showMobileMenu}
            className="md:hidden w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200/80 flex items-center justify-center text-slate-700 transition-colors cursor-pointer"
          >
            {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation Menu (only visible on mobile < 768px) */}
      {showMobileMenu && <nav className="md:hidden border-t border-slate-100 bg-white/98 backdrop-blur px-3 py-2.5 space-y-1 shadow-lg">
          {NAV_ITEMS.map((item) => {
		const Icon = item.icon;
		const isActive = activeTab === item.id;
		return <button key={item.id} type="button" onClick={() => {
			onTabChange(item.id);
			setShowMobileMenu(false);
		}} className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${isActive ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80" : "text-slate-700 hover:bg-slate-100/80"}`}>
                  <Icon className={`w-4 h-4 ${isActive ? "text-emerald-600" : "text-slate-500"}`} />
                  <span>{item.label}</span>
                </button>;
	})}
          <div className="pt-2 mt-2 border-t border-slate-100 px-3.5 flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 tabular-nums">
            <CalendarClock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>{dayStr}, {dateStr} • {timeStr}</span>
          </div>
        </nav>}

      {/* Tablet Nav & Compact Clock (hidden on mobile, visible on tablet md..lg when at top) */}
      {!isScrolled && <div className="hidden md:flex lg:hidden border-t border-slate-100 px-3 py-1.5 items-center justify-between gap-2 overflow-x-auto">
          <div className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
		const Icon = item.icon;
		const isActive = activeTab === item.id;
		return <button key={item.id} type="button" onClick={() => onTabChange(item.id)} className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer ${isActive ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200" : "text-slate-600 hover:bg-slate-100"}`}>
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>;
	})}
          </div>
          <div className="md:hidden text-[10.5px] font-bold text-emerald-700 whitespace-nowrap pl-2 border-l border-slate-200 tabular-nums">
            {dayStr}, {dateStr} • {timeStr}
          </div>
        </div>}
      </header>

      {/* Bottom Floating Navigation Dock (tablet & desktop when scrolled down, hidden on mobile) */}
      {isScrolled && <nav className="hidden md:flex fixed bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-1rem)] overflow-x-auto items-center gap-1 sm:gap-1.5 bg-white/95 backdrop-blur border border-slate-200/90 shadow-[0_8px_30px_rgba(15,23,42,0.12)] rounded-2xl px-2 py-1.5">
          {NAV_ITEMS.map((item) => {
		const Icon = item.icon;
		const isActive = activeTab === item.id;
		return <button key={item.id} type="button" onClick={() => onTabChange(item.id)} className={`inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer ${isActive ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80 shadow-xs" : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"}`}>
                <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isActive ? "text-emerald-600" : "text-slate-500"}`} />
                <span>{item.label}</span>
              </button>;
	})}
        </nav>}
    </>;
};
