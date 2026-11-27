import { notFound } from "next/navigation";
import { ReactionRolePanelNotFoundError, getReactionRolePanel } from "@hubbert/modules";
import { ReactionRolePanelForm } from "@/components/reaction-roles/ReactionRolePanelForm";
import { getLocale } from "@/lib/locale";
import { translations } from "@/lib/i18n";

const TEXT = translations({ es: { title: "Editar panel de roles" }, en: { title: "Edit role panel" } });

export default async function EditReactionRolePanelPage({
  params,
}: {
  params: Promise<{ guildId: string; panelId: string }>;
}) {
  const { guildId, panelId } = await params;
  const t = TEXT[await getLocale()];

  let panel;
  try {
    panel = await getReactionRolePanel(guildId, panelId);
  } catch (err) {
    if (err instanceof ReactionRolePanelNotFoundError) notFound();
    throw err;
  }

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">{t.title}</h2>
      <ReactionRolePanelForm guildId={guildId} initial={panel} />
    </div>
  );
}
