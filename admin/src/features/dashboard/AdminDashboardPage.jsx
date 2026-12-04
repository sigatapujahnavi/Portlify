import {
  Users,
  Layers,
  FileText,
  Activity,
} from "lucide-react";

const stats = [
  {
    title: "Total Users",
    value: "—",
    description: "Registered accounts",
    icon: Users,
  },
  {
    title: "Active Templates",
    value: "—",
    description: "Available portfolio designs",
    icon: Layers,
  },
  {
    title: "Resumes Uploaded",
    value: "—",
    description: "Total resume uploads",
    icon: FileText,
  },
  {
    title: "Platform Status",
    value: "Online",
    description: "Admin API connected",
    icon: Activity,
  },
];

function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Dashboard Overview
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Welcome to your Portlify administration dashboard.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <div className="rounded-xl bg-teal-50 p-3">
                  <Icon size={21} className="text-teal-700" />
                </div>
              </div>

              <h2 className="mt-5 text-3xl font-bold text-slate-800">
                {stat.value}
              </h2>

              <p className="mt-2 text-xs text-slate-500">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-800">
          Welcome to Portlify Admin
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          Manage portfolio templates and monitor your platform from one
          centralized administration panel. More platform analytics will
          be added as the backend management APIs are implemented.
        </p>
      </div>
    </div>
  );
}

export default AdminDashboardPage;