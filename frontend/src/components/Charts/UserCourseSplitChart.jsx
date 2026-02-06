import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function UserCourseSplitChart() {
  const data = {
    labels: ["Completed", "In Progress", "Not Started"],
    datasets: [
      {
        data: [5, 2, 1],
        backgroundColor: ["#16a34a", "#f59e0b", "#e5e7eb"],
      },
    ],
  };

  return <Doughnut data={data} />;
}
