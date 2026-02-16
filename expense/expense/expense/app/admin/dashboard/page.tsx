"use client";
import MonthWiseExpense from "@/app/components/MonthWiseExpense";
import CategoryWiseExpense from "@/app/components/CategoryWiseExpense";
import ProjectWiseSummary from "@/app/components/ProjectWiseSummary";
import { useEffect, useState } from "react";
import StatCard from "@/app/dashboard/StatCard";

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then(res => res.json())
      .then(setStats);
  }, []);

  if (!stats) return <p>Loading...</p>;

  return (
    <div className="space-y-8">
      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Total Users" value={stats.user} />
        <StatCard title="Total Expenses" value={`₹ ${stats.expenses}`} />
        <StatCard title="Total Incomes" value={`₹ ${stats.incomes}`} />
        <StatCard title="Active Projects" value={stats.projects} />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="font-semibold mb-2">Month-wise Expense</h3>
          {/* 👉 TUMHARA EXISTING CHART COMPONENT */}
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="font-semibold mb-2">Category-wise Expense</h3>
          {/* 👉 Existing chart */}
        </div>

        <div className="bg-white p-4 rounded-xl shadow md:col-span-2">
          <h3 className="font-semibold mb-2">Project-wise Summary</h3>
          {/* 👉 Existing chart */}
        </div>
      </div>
    </div>
  );
}
