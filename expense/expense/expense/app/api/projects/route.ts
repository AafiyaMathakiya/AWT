import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const [rows] = await db.query("SELECT * FROM projects ORDER BY ProjectID ASC");
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const { ProjectName } = await req.json();

  await db.query(
    "INSERT INTO projects (ProjectName) VALUES (?)",
    [ProjectName]
  );

  return NextResponse.json({ success: true });
}

export async function PUT(req: Request) {
  const { ProjectID, ProjectName } = await req.json();

  await db.query(
    "UPDATE projects SET ProjectName=? WHERE ProjectID=?",
    [ProjectName, ProjectID]
  );

  return NextResponse.json({ success: true });
}

export async function DELETE(req: Request) {
  const body = await req.json();
  console.log("DELETE BODY 👉", body); // 🔥 DEBUG LINE

  await db.query(
    "DELETE FROM projects WHERE ProjectID = ?",
    [body.id]
  );

  return NextResponse.json({ success: true });
}
