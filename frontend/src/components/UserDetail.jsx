import UserActivityChart from "./Charts/UserActivityChart";
import CompletionBarChart from "./Charts/CompletionBarChart";

export default function UserDetail({ user, onBack }) {
  // If the `user` object contains progress metrics, map them to chart data.
  const completionData = user
    ? [
        { name: "Overall Completion", value: Math.round(user.progress || 0) },
        { name: "On-time Completion", value: Math.max(Math.round((user.progress || 0) - 6), 0) },
        { name: "Avg Quiz Score", value: Math.min(Math.round((user.progress || 0) + 5), 100) }
      ]
    : null;

  return (
    <div>
      <button onClick={onBack} className="mb-4 text-slate-600 hover:underline">
        ← Back
      </button>

      <h3 className="text-2xl font-bold mb-4">{user.name}</h3>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="bg-white p-4 rounded-2xl shadow-sm ring-1 ring-slate-200">
          <h4 className="font-semibold mb-2">Activity</h4>
          <UserActivityChart data={user?.activity || undefined} />
        </div>

        <div className="bg-white p-4 rounded-2xl shadow-sm ring-1 ring-slate-200">
          <h4 className="font-semibold mb-2">Completion</h4>
          <CompletionBarChart data={completionData} barColor="#2563eb" />
        </div>
      </div>
    </div>
  );
}
