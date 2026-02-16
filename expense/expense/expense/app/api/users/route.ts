import { db } from "@/lib/db";
import { NextResponse } from "next/server";

/* ================= GET : ALL USERS ================= */
export async function GET() {
  try {
    const [rows]: any = await db.query(`
      SELECT 
        UserID,
        username AS Name,
        email AS Email,
        role AS Role
      FROM users
      ORDER BY UserID DESC
    `);

    return Response.json(rows);
  } catch (err) {
    console.error("GET USERS ERROR:", err);
    return Response.json({ error: "Failed to fetch users" }, { status: 500 });
  }
}

/* ================= POST : ADD USER ================= */
export async function POST(req: Request) {
  try {
    const { Name, Email, Role } = await req.json();

    await db.query(
      "INSERT INTO users (Name, Email, Role) VALUES (?, ?, ?)",
      [Name, Email, Role]
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("ADD USER ERROR:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}

/* ================= PUT : UPDATE USER ================= */
export async function PUT(req: Request) {
  try {
    const { UserID, Name, Email, Role } = await req.json();

    await db.query(
      "UPDATE users SET Name = ?, Email = ?, Role = ? WHERE UserID = ?",
      [Name, Email, Role, UserID]
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("UPDATE USER ERROR:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}

/* ================= DELETE : DELETE USER ================= */
export async function DELETE(req: Request) {
  try {
    const { UserID } = await req.json();

    await db.query(
      "DELETE FROM users WHERE UserID = ?",
      [UserID]
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE USER ERROR:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
