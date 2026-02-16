import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const [rows] = await db.query("SELECT * FROM peoples");
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const b = await req.json();
  await db.query(
    `INSERT INTO peoples
     (PeopleCode, PeopleName, Email, MobileNo, Created, Modified, IsActive)
     VALUES (?, ?, ?, ?, NOW(), NOW(), 1)`,
    [b.PeopleCode, b.PeopleName, b.Email, b.MobileNo]
  );
  return NextResponse.json({ success: true });
}

export async function PUT(req: Request) {
  const b = await req.json();
  await db.query(
    `UPDATE peoples SET
     PeopleCode=?, PeopleName=?, Email=?, MobileNo=?, Modified=NOW()
     WHERE PeopleID=?`,
    [
      b.PeopleCode,
      b.PeopleName,
      b.Email,
      b.MobileNo,
      b.PeopleID,
    ]
  );
  return NextResponse.json({ success: true });
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  await db.query("DELETE FROM peoples WHERE PeopleID=?", [id]);
  return NextResponse.json({ success: true });
}
