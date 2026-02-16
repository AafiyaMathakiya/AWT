import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const [rows]: any = await db.query(`
    SELECT 
      p.ProjectName AS project,
      SUM(e.Amount) AS expense
    FROM projects p
    LEFT JOIN expenses e ON p.ProjectID = e.ProjectID
    GROUP BY p.ProjectID
  `);

  return NextResponse.json(rows);
}
