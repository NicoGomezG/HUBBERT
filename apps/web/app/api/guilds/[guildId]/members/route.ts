import { fetchGuildMembers } from "@hubbert/discord";
import { getGuildAccess } from "@/lib/guild-access";
import { apiSuccess, guildAccessErrorResponse } from "@/lib/api-response";
import { getLocale } from "@/lib/locale";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ guildId: string }> }
) {
  const { guildId } = await params;
  const access = await getGuildAccess(guildId);
  const locale = await getLocale();
  if (!access.ok) return guildAccessErrorResponse(access.reason, locale);

  const members = await fetchGuildMembers(guildId);
  return apiSuccess(members);
}
