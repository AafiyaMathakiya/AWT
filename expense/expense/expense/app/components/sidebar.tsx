import Link from "next/link";

export default function Sidebar({ role }: { role: "admin" | "user" }) {
  const base = role === "admin" ? "/admin" : "/user";

  return (
    <aside className="w-64 bg-white border-r min-h-screen p-4">
      <nav className="space-y-3">
        <Link href={`${base}/dashboard`} className="block hover:font-semibold">
          Dashboard
        </Link>

        <Link href={`${base}/expenses`} className="block hover:font-semibold">
          Expenses
        </Link>

        <Link href={`${base}/incomes`} className="block hover:font-semibold">
          Incomes
        </Link>

        {role === "admin" && (
          <>
            <Link href="/admin/categories" className="block hover:font-semibold">
              Categories
            </Link>

            <Link href="/admin/projects" className="block hover:font-semibold">
              Projects
            </Link>

            <Link href="/admin/users" className="block hover:font-semibold">
              Users
            </Link>
          </>
        )}
      </nav>
    </aside>
  );
}
