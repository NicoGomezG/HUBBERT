import { fetchUser, translateDiscordError } from "@hubbert/discord";
import { WelcomeValidationError, sendGoodbye, sendWelcome, welcomeTestSchema } from "@hubbert/modules";
import { getGuildAccess } from "@/lib/guild-access";
import { apiError, apiSuccess, guildAccessErrorResponse } from "@/lib/api-response";
import { getLocale } from "@/lib/locale";
import { localizeMessage, localizeError } from "@/lib/validation-i18n";
import { translations } from "@/lib/i18n";

const TEXT = translations({
  es: {
    invalidTestKind: "Tipo de prueba inválido.",
    saveBeforeTest: "Guarda la configuración antes de probar.",
  },
  en: {
    invalidTestKind: "Invalid test type.",
    saveBeforeTest: "Save the settings before testing.",
  },
});

/** Manda la bienvenida (al canal) o la despedida (por DM) simulando que quien prueba es el miembro. */
export async function POST(request: Request, { params }: { params: Promise<{ guildId: string }> }) {
  const { guildId } = await params;
  const access = await getGuildAccess(guildId);
  const locale = await getLocale();
  if (!access.ok) return guildAccessErrorResponse(access.reason, locale);

  const json = await request.json().catch(() => null);
  const parsed = welcomeTestSchema.safeParse(json);
  if (!parsed.success) return apiError("VALIDATION_ERROR", TEXT[locale].invalidTestKind, 400);

  try {
    const member = await fetchUser(access.discordId);
    const send = parsed.data.kind === "welcome" ? sendWelcome : sendGoodbye;
    const message = await send(guildId, member, { force: true });
    if (!message) return apiError("VALIDATION_ERROR", TEXT[locale].saveBeforeTest, 400);
    return apiSuccess({ messageId: message.id });
  } catch (err) {
    if (err instanceof WelcomeValidationError) return apiError("VALIDATION_ERROR", localizeError(err, locale), 400);
    return apiError("DISCORD_ERROR", localizeMessage(translateDiscordError(err), locale), 502);
  }
}
