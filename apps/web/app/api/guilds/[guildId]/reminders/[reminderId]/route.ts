import {
  reminderInputSchema,
  ReminderNotFoundError,
  deleteReminder,
  updateReminder,
} from "@hubbert/modules";
import { getGuildAccess } from "@/lib/guild-access";
import { apiError, apiSuccess, guildAccessErrorResponse } from "@/lib/api-response";
import { getLocale } from "@/lib/locale";
import { localizeMessage } from "@/lib/validation-i18n";
import { translations } from "@/lib/i18n";

const TEXT = translations({
  es: {
    reminderNotFound: "Recordatorio no encontrado.",
  },
  en: {
    reminderNotFound: "Reminder not found.",
  },
});

type Params = { params: Promise<{ guildId: string; reminderId: string }> };

export async function PUT(request: Request, { params }: Params) {
  const { guildId, reminderId } = await params;
  const access = await getGuildAccess(guildId);
  const locale = await getLocale();
  if (!access.ok) return guildAccessErrorResponse(access.reason, locale);

  const json = await request.json().catch(() => null);
  const parsed = reminderInputSchema.safeParse(json);
  if (!parsed.success) {
    return apiError("VALIDATION_ERROR", localizeMessage(parsed.error.issues[0]?.message ?? "Datos inválidos.", locale), 400);
  }

  try {
    const reminder = await updateReminder(guildId, reminderId, parsed.data);
    return apiSuccess(reminder);
  } catch (err) {
    if (err instanceof ReminderNotFoundError) {
      return apiError("NOT_FOUND", TEXT[locale].reminderNotFound, 404);
    }
    throw err;
  }
}

export async function DELETE(_request: Request, { params }: Params) {
  const { guildId, reminderId } = await params;
  const access = await getGuildAccess(guildId);
  const locale = await getLocale();
  if (!access.ok) return guildAccessErrorResponse(access.reason, locale);

  try {
    await deleteReminder(guildId, reminderId);
    return apiSuccess({ deleted: true });
  } catch (err) {
    if (err instanceof ReminderNotFoundError) {
      return apiError("NOT_FOUND", TEXT[locale].reminderNotFound, 404);
    }
    throw err;
  }
}
