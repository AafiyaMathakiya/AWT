"use client";

import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function ProjectWiseSummary() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/admin/project-summary")
      .then(res => res.json())
      .then(setData);
  }, []);

  return (
    <Bar
      data={{
        labels: data.map(d => d.project),
        datasets: [
          {
            label: "Expense",
            data: data.map(d => d.expense),
          },
        ],
      }}
    />
  );
}
