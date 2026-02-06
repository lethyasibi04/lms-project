import CompletionChart from "./CompletionChart";
import UsersByRoleChart from "./UsersByRoleChart";
import UserActivityBarChart from "./UserActivityBarChart";
import ErrorBoundary from "../ErrorBoundary";

const AdminCharts = ({ completionData, roleData, activityData }) => {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-slate-900">Analytics Overview</h3>

      <ErrorBoundary>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <CompletionChart data={completionData} />
          </div>

          <div>
            <UsersByRoleChart data={roleData} />
          </div>
        </div>

        <div className="mt-4">
          <UserActivityBarChart data={activityData} />
        </div>
      </ErrorBoundary>
    </div>
  );
};

export default AdminCharts;
