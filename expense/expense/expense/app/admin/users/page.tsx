"use client";

import { useEffect, useRef, useState } from "react";

type User = {
  UserID: number;
  Name: string;
  Email: string;
  Role: "admin" | "user";
};

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [form, setForm] = useState({
    Name: "",
    Email: "",
    Role: "user",
  });
  const [editId, setEditId] = useState<number | null>(null);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  /* ================= LOAD USERS ================= */
  const loadUsers = async () => {
    const res = await fetch("/api/users", { cache: "no-store" });
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  /* ================= CHANGE ================= */
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* ================= ADD / UPDATE ================= */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await fetch("/api/users", {
      method: editId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        editId ? { ...form, UserID: editId } : form
      ),
    });

    setForm({ Name: "", Email: "", Role: "user" });
    setEditId(null);
    await loadUsers();

    // scroll to bottom after save
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  /* ================= EDIT ================= */
  const handleEdit = (u: User) => {
    setEditId(u.UserID);
    setForm({
      Name: u.Name,
      Email: u.Email,
      Role: u.Role,
    });

    window.scrollTo({
      top: formRef.current?.offsetTop || 0,
      behavior: "smooth",
    });
  };

  /* ================= DELETE (NO POPUP) ================= */
  const handleDelete = async (UserID: number) => {
    await fetch("/api/users", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ UserID }),
    });

    loadUsers();
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold text-black">Users</h1>

      {/* ================= FORM ================= */}
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="bg-white border rounded-xl p-6 max-w-md space-y-4"
      >
        <h2 className="text-lg font-medium text-black">
          {editId ? "Edit User" : "Add User"}
        </h2>

        <input
          name="Name"
          placeholder="Name"
          value={form.Name}
          onChange={handleChange}
          className="border w-full px-3 py-2 rounded text-black"
          required
        />

        <input
          name="Email"
          type="email"
          placeholder="Email"
          value={form.Email}
          onChange={handleChange}
          className="border w-full px-3 py-2 rounded text-black"
          required
        />

        <select
          name="Role"
          value={form.Role}
          onChange={handleChange}
          className="border w-full px-3 py-2 rounded text-black"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button className="bg-black text-white px-6 py-2 rounded-xl w-full">
          {editId ? "Update User" : "Save User"}
        </button>
      </form>

      {/* ================= TABLE ================= */}
      <div className="bg-white border rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Role</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.UserID} className="border-t">
                <td className="p-3">{u.Name}</td>
                <td className="p-3">{u.Email}</td>
                <td className="p-3 capitalize">{u.Role}</td>
                <td className="p-3 space-x-3">
                  <button
                    onClick={() => handleEdit(u)}
                    className="text-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(u.UserID)}
                    className="text-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {users.length === 0 && (
              <tr>
                <td colSpan={4} className="p-4 text-center text-gray-500">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div ref={bottomRef}></div>
      </div>
    </div>
  );
}
