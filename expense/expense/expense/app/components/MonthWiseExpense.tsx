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

export default function MonthWiseExpense() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/admin/monthly-expense")
      .then(res => res.json())
      .then(setData);
  }, []);

  return (
    <Bar
      data={{
        labels: data.map(d => d.month),
        datasets: [
          {
            label: "Expense",
            data: data.map(d => d.total),
          },
        ],
      }}
    />
  );
}
