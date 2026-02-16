"use client";

import { useEffect, useState } from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function CategoryWiseExpense() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/admin/category-expense")
      .then(res => res.json())
      .then(setData);
  }, []);

  return (
    <Pie
      data={{
        labels: data.map(d => d.category),
        datasets: [
          {
            data: data.map(d => d.total),
          },
        ],
      }}
    />
  );
}
