import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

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

  return <Doughnut data={data} />;
}
