"use server";

import { signOut } from "@/shared/auth";

export async function signOutAction() {
  await signOut({ redirectTo: "/login" });
}
