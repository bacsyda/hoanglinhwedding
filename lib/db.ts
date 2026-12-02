import { neon } from "@neondatabase/serverless";

type Sql = ReturnType<typeof neon>;
let client: Sql | null = null;
let ready: Promise<void> | null = null;

function sql(): Sql {
  if (!client) {
    const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
    if (!url) throw new Error("Thiếu biến môi trường DATABASE_URL");
    client = neon(url);
  }
  return client;
}

/** Tạo bảng nếu chưa có (chạy 1 lần mỗi cold start). */
export function db(): Promise<Sql> {
  if (!ready) {
    const s = sql();
    ready = (async () => {
      await s`
        create table if not exists rsvps (
          id          serial primary key,
          name        text        not null,
          attend      boolean     not null,
          guests      integer     not null default 1,
          note        text        not null default '',
          created_at  timestamptz not null default now()
        )`;
      await s`
        create table if not exists stats (
          key   text primary key,
          value bigint not null default 0
        )`;
      await s`
        create table if not exists settings (
          key   text primary key,
          value text not null
        )`;
    })().catch((e) => {
      ready = null;
      throw e;
    });
  }
  return ready.then(sql);
}

/** Chạy câu SQL dạng template, trả về mảng dòng có kiểu T. */
export async function query<T = Record<string, unknown>>(
  strings: TemplateStringsArray,
  ...values: unknown[]
): Promise<T[]> {
  const s = await db();
  return (await s(strings, ...values)) as unknown as T[];
}

export type Rsvp = {
  id: number;
  name: string;
  attend: boolean;
  guests: number;
  note: string;
  created_at: string;
};

export type Wish = { id: number; name: string; note: string };
