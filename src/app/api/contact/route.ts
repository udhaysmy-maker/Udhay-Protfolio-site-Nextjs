import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { randomUUID } from "crypto";
import { getDb } from "@/lib/mongodb";

const ContactSubmissionCreate = z.object({
  name: z.string().min(1).max(120),
  email: z
    .string()
    .min(3)
    .max(200)
    .refine((v) => v.includes("@") && v.split("@").pop()!.includes("."), {
      message: "Invalid email address",
    }),
  company: z.string().max(160).optional().nullable(),
  budget: z.string().max(60).optional().nullable(),
  project_type: z.string().max(80).optional().nullable(),
  timeline: z.string().max(60).optional().nullable(),
  message: z.string().min(5).max(4000),
});

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = ContactSubmissionCreate.safeParse(body);

  if (!parsed.success) {
    const detail = parsed.error.issues[0]?.message || "Invalid submission";
    return NextResponse.json({ detail }, { status: 422 });
  }

  let db;
  try {
    db = await getDb();
  } catch (err) {
    return NextResponse.json({ detail: (err as Error).message }, { status: 500 });
  }

  const submission = {
    id: randomUUID(),
    ...parsed.data,
    created_at: new Date().toISOString(),
  };

  await db.collection("contact_submissions").insertOne(submission);

  const { _id, ...rest } = submission as typeof submission & { _id?: unknown };
  return NextResponse.json(rest);
}

export async function GET() {
  let db;
  try {
    db = await getDb();
  } catch (err) {
    return NextResponse.json({ detail: (err as Error).message }, { status: 500 });
  }

  const docs = await db
    .collection("contact_submissions")
    .find({}, { projection: { _id: 0 } })
    .sort({ created_at: -1 })
    .limit(500)
    .toArray();

  return NextResponse.json(docs);
}
