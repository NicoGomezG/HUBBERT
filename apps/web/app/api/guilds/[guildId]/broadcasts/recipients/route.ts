import { countBroadcastRecipients } from "@hubbert/modules";
import { translateDiscordError } from "@hubbert/discord";
import { getGuildAccess } from "@/lib/guild-access";
import { apiError, apiSuccess, guildAccessErrorResponse } from "@/lib/api-response";
import { getLocale } from "@/lib/locale";
import { localizeMessage } from "@/lib/validation-i18n";

/** Cuántos miembros recibirían el envío con los roles de ?roleIds=a,b. */
export async function GET(request: Request, { params }: { params: Promise<{ guildId: string }> }) {
  const { guildId } = await params;
  const access = await getGuildAccess(guildId);
  const locale = await getLocale();
  if (!access.ok) return guildAccessErrorResponse(access.reason, locale);

  const roleIds = (new URL(request.url).searchParams.get("roleIds") ?? "").split(",").filter(Boolean);

  try {
    return apiSuccess({ count: await countBroadcastRecipients(guildId, roleIds) });
  } catch (err) {
    return apiError("DISCORD_API_ERROR", localizeMessage(translateDiscordError(err), locale), 502);
  }
}
