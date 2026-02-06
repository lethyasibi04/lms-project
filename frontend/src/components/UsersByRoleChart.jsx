import { Pie } from "react-chartjs-2";

export default function UsersByRoleChart() {
  const data = {
    labels: ["Admin", "Trainer", "Learner"],
    datasets: [
      {
        data: [3, 1, 5],
        backgroundColor: ["#2563EB", "#16A34A", "#F59E0B"],
      },
    ],
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-2">Users by Role</h3>
      <Pie data={data} />
    </div>
  );
}
