"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

export default function DashboardChart({ expense, income }: any) {
  const data = {
    labels: ["Income", "Expense"],
    datasets: [
      {
        label: "Amount",
        data: [income, expense],
      },
    ],
  };

  return (
    <div className="bg-white border rounded-xl p-6 w-full">
      <h2 className="text-lg mb-4 text-black">Income vs Expense</h2>
      <Bar data={data} />
    </div>
  );
}
