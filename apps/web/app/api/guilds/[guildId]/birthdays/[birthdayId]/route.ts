import {
  birthdayInputSchema,
  BirthdayDuplicateError,
  BirthdayNotFoundError,
  deleteBirthday,
  updateBirthday,
} from "@hubbert/modules";
import { getGuildAccess } from "@/lib/guild-access";
import { apiError, apiSuccess, guildAccessErrorResponse } from "@/lib/api-response";
import { getLocale } from "@/lib/locale";
import { localizeMessage } from "@/lib/validation-i18n";
import { translations } from "@/lib/i18n";

const TEXT = translations({
  es: {
    duplicateBirthday: "Ese miembro ya tiene un cumpleaños registrado.",
    birthdayNotFound: "Cumpleaños no encontrado.",
  },
  en: {
    duplicateBirthday: "That member already has a birthday registered.",
    birthdayNotFound: "Birthday not found.",
  },
});

type Params = { params: Promise<{ guildId: string; birthdayId: string }> };

export async function PUT(request: Request, { params }: Params) {
  const { guildId, birthdayId } = await params;
  const access = await getGuildAccess(guildId);
  const locale = await getLocale();
  if (!access.ok) return guildAccessErrorResponse(access.reason, locale);

  const json = await request.json().catch(() => null);
  const parsed = birthdayInputSchema.safeParse(json);
  if (!parsed.success) {
    return apiError("VALIDATION_ERROR", localizeMessage(parsed.error.issues[0]?.message ?? "Datos inválidos.", locale), 400);
  }

  try {
    const birthday = await updateBirthday(guildId, birthdayId, parsed.data);
    return apiSuccess(birthday);
  } catch (err) {
    if (err instanceof BirthdayNotFoundError) {
      return apiError("NOT_FOUND", TEXT[locale].birthdayNotFound, 404);
    }
    if (err instanceof BirthdayDuplicateError) {
      return apiError("DUPLICATE", TEXT[locale].duplicateBirthday, 409);
    }
    throw err;
  }
}

export async function DELETE(_request: Request, { params }: Params) {
  const { guildId, birthdayId } = await params;
  const access = await getGuildAccess(guildId);
  const locale = await getLocale();
  if (!access.ok) return guildAccessErrorResponse(access.reason, locale);

  try {
    await deleteBirthday(guildId, birthdayId);
    return apiSuccess({ deleted: true });
  } catch (err) {
    if (err instanceof BirthdayNotFoundError) {
      return apiError("NOT_FOUND", TEXT[locale].birthdayNotFound, 404);
    }
    throw err;
  }
}
