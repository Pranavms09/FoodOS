export default function AdminHomePage() {
  return (
    <main className="min-h-screen p-8 max-w-7xl mx-auto">
      <div className="border-b pb-4 mb-6">
        <h1 className="text-3xl font-bold text-slate-900">FoodOS Enterprise Admin</h1>
        <p className="text-slate-500 text-sm mt-1">
          Production Multi-Tenant Vendor & Canteen Operating System
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
            Total Vendors
          </h2>
          <p className="text-3xl font-bold text-slate-900 mt-2">—</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
            Active Tokens
          </h2>
          <p className="text-3xl font-bold text-slate-900 mt-2">—</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
            Daily Gross Settlement
          </h2>
          <p className="text-3xl font-bold text-slate-900 mt-2">₹0.00</p>
        </div>
      </div>
    </main>
  );
}
