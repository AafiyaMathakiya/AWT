import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  // TOTAL EXPENSE (ALL)
  const [expenseRows]: any = await db.query(
    "SELECT COALESCE(SUM(Amount),0) AS totalExpense FROM expenses"
  );

  // TOTAL INCOME (ALL)
  const [incomeRows]: any = await db.query(
    "SELECT COALESCE(SUM(Amount),0) AS totalIncome FROM incomes"
  );

  return NextResponse.json({
    totalExpense: Number(expenseRows[0].totalExpense),
    totalIncome: Number(incomeRows[0].totalIncome),
  });
}
