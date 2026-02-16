import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const [rows] = await db.query("SELECT * FROM incomes");
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const b = await req.json();

  // 🔥 Force YYYY-MM-DD only
  const dateOnly = b.IncomeDate.split("T")[0];

  await db.query(
    `INSERT INTO incomes
     (IncomeDate, Amount, PeopleID, Created, Modified)
     VALUES (?, ?, ?, NOW(), NOW())`,
    [dateOnly, b.Amount, b.PeopleID]
  );

  return NextResponse.json({ success: true });
}

export async function PUT(req: Request) {
  const b = await req.json();
  const dateOnly = b.IncomeDate.split("T")[0];

  await db.query(
    `UPDATE incomes SET
     IncomeDate = ?,
     Amount = ?,
     PeopleID = ?,
     Modified = NOW()
     WHERE IncomeID = ?`,
    [dateOnly, b.Amount, b.PeopleID, b.IncomeID]
  );

  return NextResponse.json({ success: true });
}



export async function DELETE(req: Request) {
  const { id } = await req.json();
  await db.query("DELETE FROM incomes WHERE IncomeID=?", [id]);
  return NextResponse.json({ success: true });
}
