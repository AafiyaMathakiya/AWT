import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white shadow-xl rounded-2xl p-10 text-center space-y-6 max-w-lg">

        <h1 className="text-4xl font-bold text-black">Expense Manager</h1>

        <p className="text-gray-600">
          Manage expenses and incomes efficiently
        </p>

        <div className="flex justify-center gap-4">
          <Link
            href="/login"
            className="bg-black text-white px-6 py-3 rounded-lg font-semibold"
          >
            Login
          </Link>

          <Link
            href="/dashboard"
            className="border border-black px-6 py-3 rounded-lg font-semibold"
          >
            Dashboard
          </Link>
        </div>

      </div>
    </div>
  );
}
