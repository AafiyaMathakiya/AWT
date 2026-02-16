import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const [rows] = await db.query("SELECT * FROM expenses");
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const b = await req.json();
  await db.query(
    `INSERT INTO expenses
     (ExpenseDate, Amount, PeopleID, Created, Modified)
     VALUES (?, ?, ?, NOW(), NOW())`,
    [b.ExpenseDate, b.Amount, b.PeopleID]
  );
  return NextResponse.json({ success: true });
}

export async function PUT(req: Request) {
  const b = await req.json();
  await db.query(
    `UPDATE expenses SET
     ExpenseDate=?, Amount=?, PeopleID=?, Modified=NOW()
     WHERE ExpenseID=?`,
    [b.ExpenseDate, b.Amount, b.PeopleID, b.ExpenseID]
  );
  return NextResponse.json({ success: true });
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  await db.query("DELETE FROM expenses WHERE ExpenseID=?", [id]);
  return NextResponse.json({ success: true });
}
