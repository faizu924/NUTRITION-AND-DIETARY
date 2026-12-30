import React from "react";
import { Building2, Download, FileText, Printer, X } from "lucide-react";
const SUPPLIER_META = {
	"FreshHarvest Hospital Supplies": {
		gstin: "33AAACF4821M1Z4",
		address: "Plot 14, Agro Cold-Chain Park, Chennai 600058",
		phone: "+91 44 2685 4410",
		email: "billing@freshharvestsupplies.in"
	},
	"DairyPure Clinical Foods": {
		gstin: "33AABCD9104K1Z9",
		address: "22 Dairy Industrial Estate, Ambattur, Chennai 600053",
		phone: "+91 44 2624 8820",
		email: "accounts@dairypurefoods.in"
	},
	"NutriCore Wholesale": {
		gstin: "33AAACN7732P1Z2",
		address: "88 Grain & Staple Hub, Koyambedu, Chennai 600107",
		phone: "+91 44 2479 3305",
		email: "invoices@nutricorewholesale.in"
	}
};
export const InvoiceModal = ({ order, onClose }) => {
	const meta = SUPPLIER_META[order.supplier] ?? {
		gstin: "33AABCB1234F1Z5",
		address: "Central Supply Hub, Chennai",
		phone: "+91 44 2200 1100",
		email: "billing@supplier.in"
	};
	const invoiceNo = `INV-${order.poNumber}`;
	const subtotal = order.totalAmount;
	const cgst = Math.round(subtotal * .025);
	const sgst = Math.round(subtotal * .025);
	const grandTotal = subtotal + cgst + sgst;
	const handleDownloadCsv = () => {
		const rows = [
			["Invoice No", invoiceNo],
			["PO Number", order.poNumber],
			["Order Date", order.orderDate],
			["Delivery / Expected", order.deliveredDate ?? order.expectedDate],
			["Supplier", order.supplier],
			["Supplier GSTIN", meta.gstin],
			["Status", order.status],
			[],
			[
				"Item",
				"Quantity",
				"Unit",
				"Unit Price (INR)",
				"Subtotal (INR)",
				"GST 5% (INR)",
				"Grand Total (INR)"
			],
			[
				order.itemName,
				String(order.quantity),
				order.unit,
				String(order.unitPrice),
				String(subtotal),
				String(cgst + sgst),
				String(grandTotal)
			]
		];
		const csv = rows.map((r) => r.join(",")).join("\n");
		const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `${invoiceNo}-${order.itemName.replace(/\s+/g, "_")}.csv`;
		a.click();
		URL.revokeObjectURL(url);
	};
	return <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-xs p-3 sm:p-5">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl flex flex-col max-h-[92vh] overflow-hidden">
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-800">
                Purchase Order &amp; Tax Invoice
              </h2>
              <p className="text-xs text-slate-500">
                {invoiceNo} • {order.poNumber}
              </p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-4 text-xs">
          {/* Buyer & Supplier Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                Billed To (Hospital)
              </div>
              <div className="font-extrabold text-slate-800 text-sm">BloomLife Hospital</div>
              <div className="text-slate-600 mt-0.5">Central Dietary &amp; Nutrition Kitchen</div>
              <div className="text-slate-500 mt-0.5">GSTIN: 33AABCB9812D1Z7</div>
              <div className="text-slate-500">Authorized: Dietary Supervisor (DS)</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-teal-50/40 border border-teal-100">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-teal-700 mb-1 flex items-center gap-1">
                <Building2 className="w-3 h-3" />
                Supplier / Company
              </div>
              <div className="font-extrabold text-slate-800 text-sm">{order.supplier}</div>
              <div className="text-slate-600 mt-0.5">{meta.address}</div>
              <div className="text-slate-500 mt-0.5">GSTIN: {meta.gstin}</div>
              <div className="text-slate-500">
                {meta.phone} • {meta.email}
              </div>
            </div>
          </div>

          {/* Invoice Metadata */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 rounded-xl border border-slate-200/80 bg-white">
            <div>
              <div className="text-[10px] text-slate-400 font-semibold">Invoice No.</div>
              <div className="font-extrabold text-slate-800">{invoiceNo}</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-semibold">Order Date</div>
              <div className="font-bold text-slate-800">{order.orderDate}</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-semibold">
                {order.status === "Delivered" ? "Delivered Date" : "Expected Delivery"}
              </div>
              <div className="font-bold text-slate-800">
                {order.deliveredDate ?? order.expectedDate}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-semibold">Order Status</div>
              <span className={`inline-block mt-0.5 px-2 py-0.5 rounded-full text-[10.5px] font-bold ${order.status === "Delivered" ? "bg-emerald-100 text-emerald-700" : order.status === "In Transit" ? "bg-sky-100 text-sky-700" : "bg-amber-100 text-amber-800"}`}>
                {order.status}
              </span>
            </div>
          </div>

          {/* Itemized Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-200/80">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-bold text-slate-600">
                  <th className="py-2.5 px-3">#</th>
                  <th className="py-2.5 px-2">Item Description</th>
                  <th className="py-2.5 px-2">HSN</th>
                  <th className="py-2.5 px-2">Qty</th>
                  <th className="py-2.5 px-2">Rate (₹)</th>
                  <th className="py-2.5 px-3 text-right">Amount (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-3 px-3 font-semibold text-slate-500">01</td>
                  <td className="py-3 px-2 font-bold text-slate-800">{order.itemName}</td>
                  <td className="py-3 px-2 text-slate-500">2106</td>
                  <td className="py-3 px-2 font-semibold text-slate-800">
                    {order.quantity} {order.unit}
                  </td>
                  <td className="py-3 px-2 text-slate-700">
                    ₹{order.unitPrice.toLocaleString()}
                  </td>
                  <td className="py-3 px-3 text-right font-extrabold text-slate-800">
                    ₹{subtotal.toLocaleString()}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="flex justify-end">
            <div className="w-full sm:w-64 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
              <div className="flex justify-between text-slate-600">
                <span>Taxable Subtotal</span>
                <span className="font-bold">₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>CGST (2.5%)</span>
                <span className="font-bold">₹{cgst.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>SGST (2.5%)</span>
                <span className="font-bold">₹{sgst.toLocaleString()}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200 text-sm font-extrabold text-teal-800">
                <span>Grand Total</span>
                <span>₹{grandTotal.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] text-slate-400">
            Payment Terms: Net 15 Days • Computer-generated dietary PO invoice
          </span>
          <div className="flex items-center gap-2">
            <button type="button" onClick={handleDownloadCsv} className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer">
              <Download className="w-3.5 h-3.5" />
              Download
            </button>
            <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer">
              <Printer className="w-3.5 h-3.5" />
              Print Invoice
            </button>
            <button type="button" onClick={onClose} className="px-4 py-1.5 rounded-xl bg-teal-600/90 hover:bg-teal-600 text-white text-xs font-bold cursor-pointer">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>;
};
