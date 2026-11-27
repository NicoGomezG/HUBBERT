import {
  birthdayInputSchema,
  BirthdayDuplicateError,
  createBirthday,
  listBirthdays,
} from "@hubbert/modules";
import { getGuildAccess } from "@/lib/guild-access";
import { apiError, apiSuccess, guildAccessErrorResponse } from "@/lib/api-response";
import { getLocale } from "@/lib/locale";
import { localizeMessage } from "@/lib/validation-i18n";
import { translations } from "@/lib/i18n";

const TEXT = translations({
  es: {
    duplicateBirthday: "Ese miembro ya tiene un cumpleaños registrado.",
  },
  en: {
    duplicateBirthday: "That member already has a birthday registered.",
  },
});

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ guildId: string }> }
) {
  const { guildId } = await params;
  const access = await getGuildAccess(guildId);
  const locale = await getLocale();
  if (!access.ok) return guildAccessErrorResponse(access.reason, locale);

  const birthdays = await listBirthdays(guildId);
  return apiSuccess(birthdays);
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
  const parsed = birthdayInputSchema.safeParse(json);
  if (!parsed.success) {
    return apiError("VALIDATION_ERROR", localizeMessage(parsed.error.issues[0]?.message ?? "Datos inválidos.", locale), 400);
  }

  try {
    const birthday = await createBirthday(guildId, access.userId, parsed.data);
    return apiSuccess(birthday, 201);
  } catch (err) {
    if (err instanceof BirthdayDuplicateError) {
      return apiError("DUPLICATE", TEXT[locale].duplicateBirthday, 409);
    }
    throw err;
  }
}
