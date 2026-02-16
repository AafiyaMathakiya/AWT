import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const [expense]: any = await db.query(
      "SELECT IFNULL(SUM(Amount),0) AS totalExpense FROM expenses"
    );

    const [income]: any = await db.query(
      "SELECT IFNULL(SUM(Amount),0) AS totalIncome FROM incomes"
    );

    return NextResponse.json({
      expense: expense[0].totalExpense,
      income: income[0].totalIncome,
    });
  } catch (error) {
    console.error("Dashboard API error:", error);

    return NextResponse.json(
      { expense: 0, income: 0 },
      { status: 500 }
    );
  }
}
