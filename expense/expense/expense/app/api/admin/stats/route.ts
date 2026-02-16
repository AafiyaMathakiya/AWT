import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const [[users]]: any = await db.query("SELECT COUNT(*) total FROM users");
  const [[expenses]]: any = await db.query("SELECT SUM(Amount) total FROM expenses");
  const [[incomes]]: any = await db.query("SELECT SUM(Amount) total FROM incomes");
  const [[projects]]: any = await db.query("SELECT COUNT(*) total FROM projects");

  return NextResponse.json({
    users: users.total || 0,
    expenses: expenses.total || 0,
    incomes: incomes.total || 0,
    projects: projects.total || 0,
  });
}
