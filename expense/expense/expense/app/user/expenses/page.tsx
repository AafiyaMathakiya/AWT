"use client";

import { useEffect, useRef, useState } from "react";

type Expense = {
  ExpenseID: number;
  ExpenseDate: string;
  Amount: number;
  PeopleID: number;
};

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [form, setForm] = useState({
    ExpenseDate: "",
    Amount: "",
    PeopleID: "",
  });
  const [editId, setEditId] = useState<number | null>(null);

  //for auto scroll
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  
  const loadExpenses = async () => {
    const res = await fetch("/api/expenses", { cache: "no-store" });
    const data = await res.json();
    setExpenses(data);
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const normalizeDate = (date: string) => {
    const d = new Date(date);
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().split("T")[0];
  };

  //ADD / UPDATE
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const body = {
      ...form,
      ExpenseDate: normalizeDate(form.ExpenseDate),
      ...(editId && { ExpenseID: editId }),
    };

    await fetch("/api/expenses", {
      method: editId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    setForm({ ExpenseDate: "", Amount: "", PeopleID: "" });
    setEditId(null);

    await loadExpenses();

    //AUTO SCROLL TO BOTTOM
    setTimeout(() => {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };


  const handleEdit = (exp: Expense) => {
  setEditId(exp.ExpenseID);
  setForm({
    ExpenseDate: exp.ExpenseDate.slice(0, 10),
    Amount: String(exp.Amount),
    PeopleID: String(exp.PeopleID),
  });

  //FORCE scroll to form
  window.scrollTo({
    top: formRef.current?.offsetTop || 0,
    behavior: "smooth",
  });
};



  const handleDelete = async (id: number) => {
  await fetch("/api/expenses", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id }),
  });

  loadExpenses(); // refresh table
};


  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold text-black">Expenses</h1>

      <form
  ref={formRef} // ← Add this
  onSubmit={handleSubmit}
  className="bg-white border rounded-xl p-6 max-w-md space-y-4"
>

        <h2 className="text-lg font-medium text-black">
          {editId ? "Edit Expense" : "Add Expense"}
        </h2>

        <input
          type="date"
          name="ExpenseDate"
          value={form.ExpenseDate}
          onChange={handleChange}
          className="border w-full px-3 py-2 rounded text-black"
          required
        />

        <input
          type="number"
          name="Amount"
          placeholder="Amount"
          value={form.Amount}
          onChange={handleChange}
          className="border w-full px-3 py-2 rounded text-black"
          required
        />

        <input
          type="number"
          name="PeopleID"
          placeholder="People ID"
          value={form.PeopleID}
          onChange={handleChange}
          className="border w-full px-3 py-2 rounded text-black"
          required
        />

        <button className="bg-black text-white px-6 py-2 rounded-xl w-full">
          {editId ? "Update Expense" : "Save Expense"}
        </button>
      </form>

      {/* ================= TABLE ================= */}
      <div className="bg-white border rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">People</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {expenses.map((exp) => (
              <tr key={exp.ExpenseID} className="border-t">
                <td className="p-3">
                  {new Date(exp.ExpenseDate).toLocaleDateString("en-CA")}
                </td>
                <td className="p-3">₹ {exp.Amount}</td>
                <td className="p-3">{exp.PeopleID}</td>
                <td className="p-3 space-x-3">
                  <button
                    onClick={() => handleEdit(exp)}
                    className="text-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(exp.ExpenseID)}
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {expenses.length === 0 && (
              <tr>
                <td colSpan={4} className="p-4 text-center text-gray-500">
                  No expenses found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* 👇 scroll target */}
        <div ref={bottomRef}></div>
      </div>
    </div>
  );
}
