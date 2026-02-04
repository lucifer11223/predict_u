export default function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <StatCard title="Total Students" value="0" />
        <StatCard title="With Backlogs" value="0" />
        <StatCard title="Hostellers" value="0" />

      </div>
    </div>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <p className="text-sm text-gray-400">{title}</p>
      <p className="text-3xl font-bold text-cyan-400 mt-2">{value}</p>
    </div>
  );
}
