"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db, query } from "@/lib/db";
import { cleanPhone } from "@/lib/phone";

export async function deleteRsvp(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;
  const sql = await db();
  await sql`delete from rsvps where id = ${id}`;
  revalidatePath("/admin");
}

export async function savePhones(formData: FormData) {
  const bride = cleanPhone(String(formData.get("bride") ?? ""));
  const groom = cleanPhone(String(formData.get("groom") ?? ""));
  if (bride === null || groom === null) redirect("/admin?panel=info&err=phone");

  for (const [key, value] of [["phone_bride", bride], ["phone_groom", groom]] as const) {
    if (value === "") {
      await query`delete from settings where key = ${key}`;
    } else {
      await query`
        insert into settings (key, value) values (${key}, ${value})
        on conflict (key) do update set value = excluded.value`;
    }
  }
  revalidatePath("/"); // thiệp cập nhật ngay
  revalidatePath("/admin");
  redirect("/admin?panel=info&saved=phone");
}
