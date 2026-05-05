import type { Session } from "next-auth";
import { db } from "@/shared/db";
import { users } from "@/shared/db/schema";

type SessionUser = NonNullable<Session["user"]> & { id: string };

export async function ensureUserExists(user: SessionUser) {
  await db
    .insert(users)
    .values({
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image,
    })
    .onConflictDoUpdate({
      target: users.id,
      set: {
        name: user.name,
        email: user.email,
        image: user.image,
      },
    });
}
