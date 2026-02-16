"use client";

import { useEffect, useState } from "react";

type DashboardData = {
  totalExpense: number;
  totalIncome: number;
};

export default function UserDashboard() {
  const [data, setData] = useState<DashboardData>({
    totalExpense: 0,
    totalIncome: 0,
  });

  useEffect(() => {
    fetch("/api/user/dashboard")
      .then((res) => res.json())
      .then(setData);
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-black">Welcome 👋</h1>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">My Total Expense</p>
          <h2 className="text-2xl font-bold text-red-600">
            ₹ {data.totalExpense}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">My Total Income</p>
          <h2 className="text-2xl font-bold text-green-600">
            ₹ {data.totalIncome}
          </h2>
        </div>
      </div>
    </div>
  );
}
