import { translateDiscordError } from "@hubbert/discord";
import {
  ReactionRoleValidationError,
  createReactionRolePanel,
  listReactionRolePanels,
  reactionRolePanelInputSchema,
} from "@hubbert/modules";
import { getGuildAccess } from "@/lib/guild-access";
import { apiError, apiSuccess, guildAccessErrorResponse } from "@/lib/api-response";
import { getLocale } from "@/lib/locale";
import { localizeMessage, localizeError } from "@/lib/validation-i18n";

export async function GET(_request: Request, { params }: { params: Promise<{ guildId: string }> }) {
  const { guildId } = await params;
  const access = await getGuildAccess(guildId);
  const locale = await getLocale();
  if (!access.ok) return guildAccessErrorResponse(access.reason, locale);

  const panels = await listReactionRolePanels(guildId);
  return apiSuccess(panels);
}

export async function POST(request: Request, { params }: { params: Promise<{ guildId: string }> }) {
  const { guildId } = await params;
  const access = await getGuildAccess(guildId);
  const locale = await getLocale();
  if (!access.ok) return guildAccessErrorResponse(access.reason, locale);

  const json = await request.json().catch(() => null);
  const parsed = reactionRolePanelInputSchema.safeParse(json);
  if (!parsed.success) {
    return apiError("VALIDATION_ERROR", localizeMessage(parsed.error.issues[0]?.message ?? "Datos inválidos.", locale), 400);
  }

  try {
    const panel = await createReactionRolePanel(guildId, access.userId, parsed.data);
    return apiSuccess(panel, 201);
  } catch (err) {
    if (err instanceof ReactionRoleValidationError) {
      return apiError("VALIDATION_ERROR", localizeError(err, locale), 400);
    }
    return apiError("DISCORD_ERROR", localizeMessage(translateDiscordError(err), locale), 502);
  }
}
