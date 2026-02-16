"use client";

import { useEffect, useRef, useState } from "react";

type Income = {
  IncomeID: number;
  IncomeDate: string;
  Amount: number;
  PeopleID: number;
};

export default function IncomesPage() {
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [form, setForm] = useState({
    IncomeDate: "",
    Amount: "",
    PeopleID: "",
  });
  const [editId, setEditId] = useState<number | null>(null);

  // auto scroll refs
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  /* ================= LOAD ================= */
  const loadIncomes = async () => {
    const res = await fetch("/api/incomes", { cache: "no-store" });
    const data = await res.json();
    setIncomes(data);
  };

  useEffect(() => {
    loadIncomes();
  }, []);

  /* ================= CHANGE ================= */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* ================= ADD / UPDATE ================= */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await fetch("/api/incomes", {
      method: editId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        editId ? { ...form, IncomeID: editId } : form
      ),
    });

    setForm({ IncomeDate: "", Amount: "", PeopleID: "" });
    setEditId(null);

    await loadIncomes();

    // auto scroll to bottom
    setTimeout(() => {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  /* ================= EDIT (NO POPUP) ================= */
  const handleEdit = (i: Income) => {
    setEditId(i.IncomeID);
    setForm({
      IncomeDate: i.IncomeDate.slice(0, 10),
      Amount: String(i.Amount),
      PeopleID: String(i.PeopleID),
    });

    // scroll to form
    window.scrollTo({
      top: formRef.current?.offsetTop || 0,
      behavior: "smooth",
    });
  };

  /* ================= DELETE (NO POPUP) ================= */
  const handleDelete = async (id: number) => {
    await fetch("/api/incomes", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    loadIncomes();
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold text-black">Incomes</h1>

      {/* ================= FORM ================= */}
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="bg-white border p-6 rounded-xl max-w-md space-y-4"
      >
        <h2 className="text-lg font-medium text-black">
          {editId ? "Edit Income" : "Add Income"}
        </h2>

        <input
          type="date"
          name="IncomeDate"
          value={form.IncomeDate}
          onChange={handleChange}
          className="border w-full p-2 rounded text-black"
          required
        />

        <input
          type="number"
          name="Amount"
          placeholder="Amount"
          value={form.Amount}
          onChange={handleChange}
          className="border w-full p-2 rounded text-black"
          required
        />

        <input
          type="number"
          name="PeopleID"
          placeholder="People ID"
          value={form.PeopleID}
          onChange={handleChange}
          className="border w-full p-2 rounded text-black"
          required
        />

        <button className="bg-black text-white px-6 py-2 rounded-xl w-full">
          {editId ? "Update Income" : "Save Income"}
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
            {incomes.map((i) => (
              <tr key={i.IncomeID} className="border-t">
                <td className="p-3">
                  {i.IncomeDate.slice(0, 10)}
                </td>
                <td className="p-3">₹ {i.Amount}</td>
                <td className="p-3">{i.PeopleID}</td>
                <td className="p-3 space-x-3">
                  <button
                    onClick={() => handleEdit(i)}
                    className="text-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(i.IncomeID)}
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {incomes.length === 0 && (
              <tr>
                <td colSpan={4} className="p-4 text-center text-gray-500">
                  No incomes found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* scroll target */}
        <div ref={bottomRef}></div>
      </div>
    </div>
  );
}
