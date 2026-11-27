import { ReactionRolePanelForm } from "@/components/reaction-roles/ReactionRolePanelForm";
import { getLocale } from "@/lib/locale";
import { translations } from "@/lib/i18n";

const TEXT = translations({ es: { title: "Nuevo panel de roles" }, en: { title: "New role panel" } });

export default async function NewReactionRolePanelPage({
  params,
}: {
  params: Promise<{ guildId: string }>;
}) {
  const { guildId } = await params;
  const t = TEXT[await getLocale()];
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">{t.title}</h2>
      <ReactionRolePanelForm guildId={guildId} />
    </div>
  );
}
