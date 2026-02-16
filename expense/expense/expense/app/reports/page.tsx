"use client";

import { useEffect, useState } from "react";
import DashboardChart from "../components/DashboardChart";

export default function ReportsPage() {
  const [data, setData] = useState({ income: 0, expense: 0 });

  useEffect(() => {
    fetch("/api/dashboard")
      .then(res => res.json())
      .then(setData);
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Reports</h1>

      <div className="grid grid-cols-2 gap-4">
        <div className="border p-4 rounded-xl">
          <p>Total Income</p>
          <h2 className="text-2xl">₹ {data.income}</h2>
        </div>

        <div className="border p-4 rounded-xl">
          <p>Total Expense</p>
          <h2 className="text-2xl">₹ {data.expense}</h2>
        </div>
      </div>

      <DashboardChart
        income={data.income}
        expense={data.expense}
      />
    </div>
  );
}
