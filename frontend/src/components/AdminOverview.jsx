import StatCard from "./StatCard";
import AdminCharts from "./AdminCharts";

export default function AdminOverview() {
  return (
    <>
      <h2 className="text-3xl font-bold text-blue-700 mb-6">
        Admin Dashboard
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
        <StatCard title="Total Users" value="45" />
        <StatCard title="Trainers" value="6" />
        <StatCard title="Learners" value="39" />
        <StatCard title="Courses" value="12" />
        <StatCard title="Completion %" value="68%" />
      </div>

      <AdminCharts />
    </>
  );
}
