import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const [rows] = await db.query("SELECT * FROM sub_categories");
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const b = await req.json();
  await db.query(
    `INSERT INTO sub_categories
     (CategoryID, SubCategoryName, IsExpense, IsIncome, Created, Modified)
     VALUES (?, ?, ?, ?, NOW(), NOW())`,
    [
      b.CategoryID,
      b.SubCategoryName,
      b.IsExpense,
      b.IsIncome,
    ]
  );
  return NextResponse.json({ success: true });
}

export async function PUT(req: Request) {
  const b = await req.json();
  await db.query(
    `UPDATE sub_categories SET
     SubCategoryName=?, CategoryID=?, IsExpense=?, IsIncome=?, Modified=NOW()
     WHERE SubCategoryID=?`,
    [
      b.SubCategoryName,
      b.CategoryID,
      b.IsExpense,
      b.IsIncome,
      b.SubCategoryID,
    ]
  );
  return NextResponse.json({ success: true });
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  await db.query(
    "DELETE FROM sub_categories WHERE SubCategoryID=?",
    [id]
  );
  return NextResponse.json({ success: true });
}
