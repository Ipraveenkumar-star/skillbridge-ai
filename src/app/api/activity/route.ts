import { NextResponse } from "next/server";
import { z } from "zod";
import { ACTIVITY_TYPES } from "@/lib/activity";
import { createClient } from "@/lib/supabase/server";

const bodySchema = z.object({
  type: z.enum(ACTIVITY_TYPES),
  description: z.string().max(200).optional(),
});

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  const { error } = await supabase
    .from("activity_log")
    .insert({ user_id: data.user.id, ...parsed.data });
  if (error) return NextResponse.json({ error: "Could not save activity" }, { status: 500 });
  return NextResponse.json({ ok: true });
}
