import React from "react";
export const KpiCard = ({ label, value, trend, trendPositive = true, valueColor = "text-slate-900", icon, iconBg }) => {
	return <div className="bg-white rounded-2xl border border-slate-200/75 shadow-[0_2px_10px_rgba(15,23,42,0.03)] px-3.5 py-2.5 flex items-center gap-3 hover:shadow-[0_6px_18px_rgba(15,23,42,0.06)] transition-shadow">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}>
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold text-slate-600 truncate">{label}</p>
        <div className="flex items-baseline gap-1.5 mt-0.5 flex-wrap">
          <span className={`text-xl font-extrabold leading-tight tracking-tight ${valueColor}`}>
            {value}
          </span>
          {trend && <span className={`text-[11px] font-bold inline-flex items-center gap-0.5 ${trendPositive ? "text-emerald-600" : "text-emerald-600"}`}>
              <span>{trend.startsWith("-") ? "▼" : "▲"}</span>
              <span>{trend}</span>
            </span>}
        </div>
      </div>
    </div>;
};
