import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const [rows] = await db.query("SELECT * FROM categories");
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const b = await req.json();

  const IsExpense = b.IsIncome === 1 ? 0 : 1;
  const IsIncome = b.IsExpense === 1 ? 0 : 1;

  await db.query(
    `INSERT INTO categories
     (CategoryName, IsExpense, IsIncome, Created, Modified)
     VALUES (?, ?, ?, NOW(), NOW())`,
    [b.CategoryName, IsExpense, IsIncome]
  );

  return NextResponse.json({ success: true });
}


export async function PUT(req: Request) {
  const b = await req.json();

  const IsExpense = b.IsIncome === 1 ? 0 : 1;
  const IsIncome = b.IsExpense === 1 ? 0 : 1;

  await db.query(
    `UPDATE categories
     SET CategoryName=?, IsExpense=?, IsIncome=?, Modified=NOW()
     WHERE CategoryID=?`,
    [b.CategoryName, IsExpense, IsIncome, b.CategoryID]
  );

  return NextResponse.json({ success: true });
}


export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = Number(searchParams.get("id"));

    if (!id) {
      return NextResponse.json(
        { success: false, message: "CategoryID missing" },
        { status: 400 }
      );
    }

    // 🔍 CHECK USAGE
    const [rows]: any = await db.query(
      "SELECT COUNT(*) AS cnt FROM expenses WHERE CategoryID=?",
      [id]
    );

    if (rows[0].cnt > 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Category is used in expenses. Cannot delete.",
        },
        { status: 400 }
      );
    }

    await db.query(
      "DELETE FROM categories WHERE CategoryID=?",
      [id]
    );

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("DELETE error:", err);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
