import { notFound } from "next/navigation";
import { BirthdayNotFoundError, getBirthday } from "@hubbert/modules";
import { BirthdayForm } from "@/components/birthdays/BirthdayForm";
import { translations } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

const TEXT = translations({
  es: { title: "Editar cumpleaños" },
  en: { title: "Edit birthday" },
});

export default async function EditBirthdayPage({
  params,
}: {
  params: Promise<{ guildId: string; birthdayId: string }>;
}) {
  const { guildId, birthdayId } = await params;

  let birthday;
  try {
    birthday = await getBirthday(guildId, birthdayId);
  } catch (err) {
    if (err instanceof BirthdayNotFoundError) notFound();
    throw err;
  }

  const t = TEXT[await getLocale()];
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">{t.title}</h2>
      <BirthdayForm guildId={guildId} initial={birthday} />
    </div>
  );
}
