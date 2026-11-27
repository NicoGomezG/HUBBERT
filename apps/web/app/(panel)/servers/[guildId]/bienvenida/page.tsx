import { getWelcomeSettings } from "@hubbert/modules";
import { getGuildAccess } from "@/lib/guild-access";
import { translations } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";
import { WelcomeForm } from "@/components/welcome/WelcomeForm";

const TEXT = translations({
  es: {
    title: "Bienvenida y despedida",
    subtitle: "Mensajes automáticos cuando alguien entra o sale del servidor.",
    fallbackGuildName: "tu servidor",
  },
  en: {
    title: "Welcome and goodbye",
    subtitle: "Automatic messages when someone joins or leaves the server.",
    fallbackGuildName: "your server",
  },
});

export default async function WelcomePage({
  params,
}: {
  params: Promise<{ guildId: string }>;
}) {
  const { guildId } = await params;
  const t = TEXT[await getLocale()];
  // El layout ya validó el acceso; acá solo se usa para el nombre del servidor en la vista previa.
  const [settings, access] = await Promise.all([getWelcomeSettings(guildId), getGuildAccess(guildId)]);

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">{t.title}</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{t.subtitle}</p>
      </div>
      <WelcomeForm guildId={guildId} guildName={access.ok ? access.guild.name : t.fallbackGuildName} initial={settings} />
    </div>
  );
}
