import { PanelForm } from "@/components/tickets/PanelForm";
import { translations } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

const TEXT = translations({
  es: { title: "Nuevo panel de tickets" },
  en: { title: "New ticket panel" },
});

export default async function NewTicketPanelPage({
  params,
}: {
  params: Promise<{ guildId: string }>;
}) {
  const { guildId } = await params;
  const t = TEXT[await getLocale()];
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">{t.title}</h2>
      <PanelForm guildId={guildId} />
    </div>
  );
}
