"use client";

import { useEffect, useRef, useState } from "react";

type Project = {
  ProjectID: number;
  ProjectName: string;
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const load = async () => {
    const res = await fetch("/api/projects", { cache: "no-store" });
    setProjects(await res.json());
  };

  useEffect(() => {
    load();
  }, []);

  /* ===== ADD / UPDATE ===== */
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    await fetch("/api/projects", {
      method: editId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        editId
          ? { ProjectID: editId, ProjectName: name }
          : { ProjectName: name }
      ),
    });

    setName("");
    setEditId(null);
    await load();

    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  /* ===== DELETE (NO POPUP) ===== */
  const del = async (id: number) => {
  await fetch("/api/projects", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id }), // 👈 MUST be id
  });

  load();
};


  /* ===== EDIT ===== */
  const editProject = (p: Project) => {
    setEditId(p.ProjectID);
    setName(p.ProjectName);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full min-h-screen px-10 py-6 space-y-6 bg-gray-50">
      <h1 className="text-3xl font-semibold text-black">Projects</h1>

      {/* FORM */}
      <form
        onSubmit={submit}
        className="bg-white p-6 rounded-xl shadow flex gap-4 w-full max-w-2xl"
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Project Name"
          className="border p-3 flex-1 rounded text-black"
          required
        />
        <button className="bg-black text-white px-6 rounded-lg">
          {editId ? "Update" : "Add"}
        </button>
      </form>

      {/* LIST */}
      <div className="bg-white rounded-xl shadow w-full">
        <ul>
          {projects.map((p) => (
            <li
              key={p.ProjectID}
              className="px-6 py-4 border-b flex justify-between items-center"
            >
              <span className="text-lg text-black">
                {p.ProjectName}
              </span>

              <div className="space-x-4">
                <button
                  onClick={() => editProject(p)}
                  className="text-blue-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => del(p.ProjectID)}
                  className="text-red-600"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}

          {projects.length === 0 && (
            <li className="p-6 text-center text-gray-500">
              No projects found
            </li>
          )}
        </ul>
      </div>

      <div ref={bottomRef}></div>
    </div>
  );
}
