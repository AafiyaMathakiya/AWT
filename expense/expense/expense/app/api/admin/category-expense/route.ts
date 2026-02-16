import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const [rows]: any = await db.query(`
    SELECT 
      c.CategoryName AS category,
      SUM(e.Amount) AS total
    FROM expenses e
    JOIN categories c ON e.CategoryID = c.CategoryID
    GROUP BY category
  `);

  return NextResponse.json(rows);
}
