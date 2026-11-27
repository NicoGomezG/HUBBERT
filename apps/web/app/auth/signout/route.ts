import { NextResponse } from "next/server";
import { localePath } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  return NextResponse.redirect(new URL(localePath(await getLocale(), "/login"), request.url));
}
