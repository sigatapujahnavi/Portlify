import { Bell, ShieldCheck } from "lucide-react";

function AdminTopbar() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
      <div>
        <h2 className="text-lg font-semibold text-slate-800">
          Administration
        </h2>
        <p className="text-sm text-slate-500">
          Manage your Portlify platform
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100"
          aria-label="Notifications"
        >
          <Bell size={20} />
        </button>

        <div className="flex items-center gap-2 rounded-full bg-teal-50 px-3 py-2">
          <ShieldCheck size={18} className="text-teal-700" />
          <span className="text-sm font-medium text-teal-800">
            Administrator
          </span>
        </div>
      </div>
    </header>
  );
}

export default AdminTopbar;