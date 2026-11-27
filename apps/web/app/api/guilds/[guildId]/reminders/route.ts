import { reminderInputSchema, createReminder, listReminders } from "@hubbert/modules";
import { getGuildAccess } from "@/lib/guild-access";
import { apiError, apiSuccess, guildAccessErrorResponse } from "@/lib/api-response";
import { getLocale } from "@/lib/locale";
import { localizeMessage } from "@/lib/validation-i18n";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ guildId: string }> }
) {
  const { guildId } = await params;
  const access = await getGuildAccess(guildId);
  const locale = await getLocale();
  if (!access.ok) return guildAccessErrorResponse(access.reason, locale);

  const reminders = await listReminders(guildId);
  return apiSuccess(reminders);
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ guildId: string }> }
) {
  const { guildId } = await params;
  const access = await getGuildAccess(guildId);
  const locale = await getLocale();
  if (!access.ok) return guildAccessErrorResponse(access.reason, locale);

  const json = await request.json().catch(() => null);
  const parsed = reminderInputSchema.safeParse(json);
  if (!parsed.success) {
    return apiError("VALIDATION_ERROR", localizeMessage(parsed.error.issues[0]?.message ?? "Datos inválidos.", locale), 400);
  }

  const reminder = await createReminder(guildId, access.userId, parsed.data);
  return apiSuccess(reminder, 201);
}
