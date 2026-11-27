import { prisma } from "@hubbert/db";
import { hasManageAccess } from "@hubbert/discord";
import { listBirthdays } from "@hubbert/modules";
import { CopyBirthdaysForm } from "@/components/birthdays/CopyBirthdaysForm";
import { getGuildAccess } from "@/lib/guild-access";
import { translations } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

const TEXT = translations({
  es: {
    title: "Copiar cumpleaños a otro servidor",
    subtitle: (n: number) =>
      `Se copian los ${n} cumpleaños de este servidor. Los que ya existan en el destino no se tocan.`,
  },
  en: {
    title: "Copy birthdays to another server",
    subtitle: (n: number) =>
      `All ${n} birthdays from this server will be copied. Any that already exist in the target server are left untouched.`,
  },
});

export default async function CopyBirthdaysPage({
  params,
}: {
  params: Promise<{ guildId: string }>;
}) {
  const { guildId } = await params;
  const access = await getGuildAccess(guildId);
  if (!access.ok) return null;

  // Mismo criterio que getGuildAccess: administrador (u owner) y bot instalado.
  const [birthdays, memberships] = await Promise.all([
    listBirthdays(guildId),
    prisma.guildMember.findMany({
      where: { userId: access.userId, guildId: { not: guildId }, guild: { botInstalledAt: { not: null } } },
      include: { guild: true },
      orderBy: { guild: { name: "asc" } },
    }),
  ]);
  const targets = memberships
    .filter((m) => m.isOwner || hasManageAccess(m.permissions))
    .map(({ guild }) => ({ id: guild.id, name: guild.name }));
  const t = TEXT[await getLocale()];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">{t.title}</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{t.subtitle(birthdays.length)}</p>
      </div>
      <CopyBirthdaysForm guildId={guildId} birthdayCount={birthdays.length} targets={targets} />
    </div>
  );
}
