"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";

export async function deleteRsvp(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;
  const sql = await db();
  await sql`delete from rsvps where id = ${id}`;
  revalidatePath("/admin");
}
