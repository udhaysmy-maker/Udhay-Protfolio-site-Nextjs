import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { randomUUID } from "crypto";
import { getDb } from "@/lib/mongodb";

const StatusCheckCreate = z.object({
  client_name: z.string().min(1),
});

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = StatusCheckCreate.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ detail: parsed.error.issues[0]?.message || "Invalid submission" }, { status: 422 });
  }

  let db;
  try {
    db = await getDb();
  } catch (err) {
    return NextResponse.json({ detail: (err as Error).message }, { status: 500 });
  }

  const check = {
    id: randomUUID(),
    client_name: parsed.data.client_name,
    timestamp: new Date().toISOString(),
  };

  await db.collection("status_checks").insertOne(check);

  const { _id, ...rest } = check as typeof check & { _id?: unknown };
  return NextResponse.json(rest);
}

export async function GET() {
  let db;
  try {
    db = await getDb();
  } catch (err) {
    return NextResponse.json({ detail: (err as Error).message }, { status: 500 });
  }

  const docs = await db.collection("status_checks").find({}, { projection: { _id: 0 } }).limit(1000).toArray();

  return NextResponse.json(docs);
}
