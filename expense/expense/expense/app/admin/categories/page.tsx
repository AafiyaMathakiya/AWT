"use client";

import { useEffect, useRef, useState } from "react";

type Category = {
  CategoryID: number;
  CategoryName: string;
  IsExpense: number;
  IsIncome: number;
};

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [type, setType] = useState<"expense" | "income">("expense");
  const [editId, setEditId] = useState<number | null>(null);

  // 🔽 SCROLL REF
  const bottomRef = useRef<HTMLDivElement | null>(null);

  /* ================= LOAD ================= */
  const loadCategories = async () => {
    const res = await fetch("/api/categories", { cache: "no-store" });
    const data = await res.json();
    setCategories(data);
  };

  useEffect(() => {
    loadCategories();
  }, []);

  /* ================= SAVE / UPDATE ================= */
  const saveCategory = async () => {
    if (!name.trim()) {
      alert("Category name required");
      return;
    }

    const payload = {
      CategoryName: name,
      IsExpense: type === "expense" ? 1 : 0,
      IsIncome: type === "income" ? 1 : 0,
    };

    if (editId !== null) {
      await fetch("/api/categories", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          CategoryID: editId,
        }),
      });
    } else {
      await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }

    resetForm();
    await loadCategories();

    // ✅ AUTO SCROLL AFTER SAVE / UPDATE
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  };

  /* ================= EDIT ================= */
  const editCategory = (c: Category) => {
    setEditId(c.CategoryID);
    setName(c.CategoryName);
    setType(c.IsIncome === 1 ? "income" : "expense");

    // ⬆ scroll to top when editing
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* ================= DELETE ================= */
  const deleteCategory = async (id: number) => {
    if (!confirm("Delete this category?")) return;

    await fetch(`/api/categories?id=${id}`, {
      method: "DELETE",
    });

    loadCategories();
  };

  /* ================= RESET ================= */
  const resetForm = () => {
    setEditId(null);
    setName("");
    setType("expense");
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-semibold text-black">Categories</h1>

      {/* ================= FORM ================= */}
      <div className="bg-white p-4 rounded-xl shadow">
        <input
          className="border p-2 rounded w-full mb-4 text-black"
          placeholder="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <div className="flex gap-6 mb-4 text-black">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="type"
              checked={type === "expense"}
              onChange={() => setType("expense")}
            />
            Expense
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="type"
              checked={type === "income"}
              onChange={() => setType("income")}
            />
            Income
          </label>
        </div>

        <div className="flex gap-2">
          <button
            onClick={saveCategory}
            className="bg-black text-white px-4 py-2 rounded-lg"
          >
            {editId ? "Update" : "Add"}
          </button>

          {editId && (
            <button
              onClick={resetForm}
              className="border px-4 py-2 rounded-lg text-black"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* ================= TABLE ================= */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="border-b bg-gray-100">
            <tr>
              <th className="p-3 text-left text-black">Name</th>
              <th className="p-3 text-center text-black">Type</th>
              <th className="p-3 text-center text-black">Actions</th>
            </tr>
          </thead>

          <tbody>
            {categories.map((c) => (
              <tr key={c.CategoryID} className="border-b">
                <td className="p-3 text-black">{c.CategoryName}</td>
                <td className="p-3 text-center text-black">
                  {c.IsIncome === 1 ? "Income" : "Expense"}
                </td>
                <td className="p-3 text-center space-x-2">
                  <button
                    onClick={() => editCategory(c)}
                    className="border px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteCategory(c.CategoryID)}
                    className="bg-black text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {categories.length === 0 && (
              <tr>
                <td
                  colSpan={3}
                  className="p-4 text-center text-gray-500"
                >
                  No categories found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* 🔽 SCROLL TARGET */}
        <div ref={bottomRef}></div>
      </div>
    </div>
  );
}
