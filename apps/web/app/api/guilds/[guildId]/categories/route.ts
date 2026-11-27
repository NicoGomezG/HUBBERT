import { fetchGuildCategories, translateDiscordError } from "@hubbert/discord";
import { getGuildAccess } from "@/lib/guild-access";
import { apiError, apiSuccess, guildAccessErrorResponse } from "@/lib/api-response";
import { getLocale } from "@/lib/locale";
import { localizeMessage } from "@/lib/validation-i18n";

export async function GET(_request: Request, { params }: { params: Promise<{ guildId: string }> }) {
  const { guildId } = await params;
  const access = await getGuildAccess(guildId);
  const locale = await getLocale();
  if (!access.ok) return guildAccessErrorResponse(access.reason, locale);

  try {
    return apiSuccess(await fetchGuildCategories(guildId));
  } catch (err) {
    return apiError("DISCORD_ERROR", localizeMessage(translateDiscordError(err), locale), 502);
  }
}
