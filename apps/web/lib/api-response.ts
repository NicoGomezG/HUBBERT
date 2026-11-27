import { NextResponse } from "next/server";
import { translations, type Locale } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

export function apiSuccess<T>(data: T, status = 200) {
  return NextResponse.json({ success: true, data }, { status });
}

export function apiError(code: string, message: string, status: number) {
  return NextResponse.json({ success: false, error: { code, message } }, { status });
}

const TEXT = translations({
  es: {
    unauthenticated: "Necesitas iniciar sesión.",
    notMember: "No tienes permisos para administrar este servidor.",
    botNotInstalled: "El bot no está instalado en este servidor.",
  },
  en: {
    unauthenticated: "You need to sign in.",
    notMember: "You don't have permission to manage this server.",
    botNotInstalled: "The bot isn't installed on this server.",
  },
});

/** Respuesta de error por falta de acceso a la guild, en el idioma del panel (cookie si no se pasa `locale`). */
export async function guildAccessErrorResponse(
  reason: "unauthenticated" | "not_member" | "bot_not_installed",
  locale?: Locale
) {
  const t = TEXT[locale ?? (await getLocale())];
  switch (reason) {
    case "unauthenticated":
      return apiError("UNAUTHENTICATED", t.unauthenticated, 401);
    case "not_member":
      return apiError("GUILD_ACCESS_DENIED", t.notMember, 403);
    case "bot_not_installed":
      return apiError("BOT_NOT_INSTALLED", t.botNotInstalled, 409);
  }
}
