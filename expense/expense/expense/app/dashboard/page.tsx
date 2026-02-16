"use client";
import { useEffect, useState } from "react";
import DashboardChart from "../components/DashboardChart";

export default function Dashboard() {
  const [summary, setSummary] = useState({ income: 0, expense: 0 });
useEffect(() => {
  fetch("/api/dashboard")
    .then(async (res) => {
      if (!res.ok) {
        return { expense: 0, income: 0 };
      }
      return res.json();
    })
    .then((data) => {
      setSummary(data);
    })
    .catch(() => {
      setSummary({ expense: 0, income: 0 });
    });
}, []);


  return (
    <div className="space-y-6">
      <h1 className="text-2xl">Dashboard</h1>

      <div className="grid grid-cols-2 gap-4">
        <div className="border p-4 rounded-xl">
          <p>Total Income</p>
          <h2 className="text-2xl font-semibold">₹ {summary.income}</h2>
        </div>

        <div className="border p-4 rounded-xl">
          <p>Total Expense</p>
          <h2 className="text-2xl font-semibold">₹ {summary.expense}</h2>
        </div>
      </div>

      <DashboardChart
        income={summary.income}
        expense={summary.expense}
      />
    </div>
  );
}
