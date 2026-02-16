import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const [rows]: any = await db.query(`
    SELECT 
      DATE_FORMAT(ExpenseDate, '%Y-%m') AS month,
      SUM(Amount) AS total
    FROM expenses
    GROUP BY month
    ORDER BY month
  `);

  return NextResponse.json(rows);
}
