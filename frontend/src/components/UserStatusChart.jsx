import { Pie } from "react-chartjs-2";

export default function UserStatusChart() {
  const data = {
    labels: ["Active", "Inactive"],
    datasets: [
      {
        data: [18, 6],
        backgroundColor: ["#22c55e", "#ef4444"],
      },
    ],
  };

  return (
    <div className="h-full">
      <Pie
        data={data}
        options={{
          maintainAspectRatio: false,
        }}
      />
    </div>
  );
}
