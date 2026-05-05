import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { auth, signOut } from "@/shared/auth";
import { db } from "@/shared/db";
import { users } from "@/shared/db/schema";

export async function DELETE() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await db.delete(users).where(eq(users.id, session.user.id));
  await signOut({ redirect: false });
  return NextResponse.json({ ok: true });
}
