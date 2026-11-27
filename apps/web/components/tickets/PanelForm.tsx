"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { TICKET_MESSAGE_VARIABLES, TICKET_WELCOME_DEFAULT } from "@hubbert/modules/client";
import { EmbedPreview } from "@/components/embeds/EmbedPreview";
import { RolePicker } from "@/components/ui/RolePicker";
import { MessageEditor } from "@/components/ui/MessageEditor";
import { useLocale } from "@/components/LocaleProvider";
import { translations } from "@/lib/i18n";
import { localizeMessage } from "@/lib/validation-i18n";

const TEXT = translations({
  es: {
    buttonStyles: { primary: "Azul", secondary: "Gris", success: "Verde", danger: "Rojo" },
    sender: "Remitente (opcional)",
    senderName: "Nombre (Hubbert)",
    senderAvatar: "Avatar (URL)",
    senderHelp:
      "Se usa en el panel y en el mensaje dentro de cada ticket. Se publica por webhook: el bot necesita Gestionar webhooks. Déjalo vacío para publicar como Hubbert.",
    title: "Título",
    description: "Descripción",
    panelColor: "Color del panel",
    buttonLabel: "Texto del botón",
    buttonEmoji: "Emoji del botón",
    buttonColor: "Color del botón",
    welcome: "Mensaje de bienvenida al abrir el ticket",
    staff: "Quién ve los tickets de este panel",
    staffHelp:
      "Siempre los ven quien abrió el ticket y los administradores. Marca roles para sumar a otros (por ejemplo @kpop) — también podrán cerrarlos.",
    required: "Quién puede abrir tickets (opcional)",
    requiredHelp:
      "Si marcas roles, solo quien tenga al menos uno de ellos puede apretar el botón. Sin marcar: cualquiera.",
    category: "Categoría de los tickets",
    defaultCategory: "La de Configuración del servidor",
    channel: "Canal donde publicarlo",
    chooseChannel: "Elegir canal…",
    republishes:
      "Cambiaste el remitente o el canal: Discord no permite editar eso en un mensaje ya enviado, así que el panel se va a borrar y publicar de nuevo.",
    editsSame: "Se edita el mismo mensaje en Discord.",
    openTicketsUnchanged:
      "Los tickets que ya están abiertos no cambian: los roles, la categoría y el mensaje de bienvenida nuevos aplican a los próximos tickets.",
    saving: "Guardando…",
    publishing: "Publicando…",
    saveChanges: "Guardar cambios",
    publish: "Publicar panel",
    preview: "Vista previa",
    /** Descripciones de las variables; vacío = se usa la de packages/modules (en español). */
    variables: {} as Record<string, string>,
  },
  en: {
    buttonStyles: { primary: "Blue", secondary: "Gray", success: "Green", danger: "Red" },
    sender: "Sender (optional)",
    senderName: "Name (Hubbert)",
    senderAvatar: "Avatar (URL)",
    senderHelp:
      "Used for the panel and for the message inside each ticket. It's posted via webhook: the bot needs Manage Webhooks. Leave it empty to post as Hubbert.",
    title: "Title",
    description: "Description",
    panelColor: "Panel color",
    buttonLabel: "Button text",
    buttonEmoji: "Button emoji",
    buttonColor: "Button color",
    welcome: "Welcome message when the ticket opens",
    staff: "Who can see this panel's tickets",
    staffHelp:
      "The person who opened the ticket and admins can always see them. Pick roles to add others (for example @kpop) — they'll also be able to close them.",
    required: "Who can open tickets (optional)",
    requiredHelp: "If you pick roles, only members with at least one of them can press the button. None picked: anyone.",
    category: "Ticket category",
    defaultCategory: "The one from the server's Settings",
    channel: "Channel to post it in",
    chooseChannel: "Choose a channel…",
    republishes:
      "You changed the sender or the channel: Discord doesn't allow editing that on a message that was already sent, so the panel will be deleted and posted again.",
    editsSame: "The same message is edited in Discord.",
    openTicketsUnchanged:
      "Tickets that are already open don't change: the new roles, category and welcome message apply to upcoming tickets.",
    saving: "Saving…",
    publishing: "Publishing…",
    saveChanges: "Save changes",
    publish: "Publish panel",
    preview: "Preview",
    variables: {
      "{usuario}": "Mentions whoever opened the ticket (they get a notification)",
      "{nombre}": "Display name, without a mention",
    },
  },
});

interface Channel {
  id: string;
  name: string;
}

interface Role {
  id: string;
  name: string;
  color: number;
}


const BUTTON_STYLES = [
  { value: "primary" },
  { value: "secondary" },
  { value: "success" },
  { value: "danger" },
] as const;

export interface TicketPanelInitial {
  id: string;
  channelId: string;
  title: string;
  description: string | null;
  color: number | null;
  buttonLabel: string;
  buttonEmoji: string;
  buttonStyle: string;
  welcomeMessage: string | null;
  staffRoleIds: string[];
  requiredRoleIds: string[];
  categoryId: string | null;
  senderName: string | null;
  senderAvatarUrl: string | null;
}

type ButtonStyleValue = (typeof BUTTON_STYLES)[number]["value"];

// Colores reales de los botones de Discord, para la vista previa.
const BUTTON_PREVIEW_COLORS: Record<ButtonStyleValue, string> = {
  primary: "bg-[#5865F2]",
  secondary: "bg-[#4e5058]",
  success: "bg-[#248046]",
  danger: "bg-[#da373c]",
};

export function PanelForm({ guildId, initial }: { guildId: string; initial?: TicketPanelInitial }) {
  const router = useRouter();
  const locale = useLocale();
  const t = TEXT[locale];
  const [channels, setChannels] = useState<Channel[]>([]);
  const [title, setTitle] = useState(initial?.title ?? "Soporte");
  const [description, setDescription] = useState(
    initial ? (initial.description ?? "") : "Haz clic abajo para abrir un ticket privado con el staff."
  );
  const [color, setColor] = useState(
    initial?.color != null ? `#${initial.color.toString(16).padStart(6, "0")}` : "#5865f2"
  );
  const [buttonLabel, setButtonLabel] = useState(initial?.buttonLabel ?? "Abrir ticket");
  const [buttonEmoji, setButtonEmoji] = useState(initial?.buttonEmoji ?? "🎫");
  const [buttonStyle, setButtonStyle] = useState<ButtonStyleValue>(
    BUTTON_STYLES.find((s) => s.value === initial?.buttonStyle)?.value ?? "primary"
  );
  const [welcomeMessage, setWelcomeMessage] = useState(
    initial ? (initial.welcomeMessage ?? "") : TICKET_WELCOME_DEFAULT
  );
  const [senderName, setSenderName] = useState(initial?.senderName ?? "");
  const [senderAvatarUrl, setSenderAvatarUrl] = useState(initial?.senderAvatarUrl ?? "");
  const [channelId, setChannelId] = useState(initial?.channelId ?? "");
  const [roles, setRoles] = useState<Role[]>([]);
  const [categories, setCategories] = useState<Channel[]>([]);
  const [staffRoleIds, setStaffRoleIds] = useState<string[]>(initial?.staffRoleIds ?? []);
  const [requiredRoleIds, setRequiredRoleIds] = useState<string[]>(initial?.requiredRoleIds ?? []);
  const [categoryId, setCategoryId] = useState(initial?.categoryId ?? "");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  const republishes =
    initial != null &&
    ((initial.senderName ?? "") !== senderName ||
      (initial.senderAvatarUrl ?? "") !== senderAvatarUrl ||
      initial.channelId !== channelId);

  useEffect(() => {
    const load = <T,>(path: string, set: (data: T) => void) =>
      fetch(`/api/guilds/${guildId}/${path}`)
        .then((res) => res.json())
        .then((json) => {
          if (json.success) set(json.data);
        })
        .catch(() => {});

    load<Channel[]>("channels", setChannels);
    load<Role[]>("roles", setRoles);
    load<Channel[]>("categories", setCategories);
  }, [guildId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    const res = await fetch(
      initial ? `/api/guilds/${guildId}/tickets/panels/${initial.id}` : `/api/guilds/${guildId}/tickets/panels`,
      {
        method: initial ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description: description || null,
          color: parseInt(color.replace("#", ""), 16),
          buttonLabel,
          buttonEmoji,
          buttonStyle,
          welcomeMessage: welcomeMessage || null,
          channelId,
          staffRoleIds,
          requiredRoleIds,
          categoryId: categoryId || null,
          senderName: senderName || null,
          senderAvatarUrl: senderAvatarUrl || null,
        }),
      }
    );
    const json = await res.json();
    setSaving(false);

    if (!json.success) {
      setMessage({ kind: "error", text: localizeMessage(json.error.message, locale) });
      return;
    }

    router.push(`/servers/${guildId}/tickets`);
    router.refresh();
  }

  const inputClass =
    "w-full rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm text-zinc-900 focus:border-[#5865F2] focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50";
  const labelClass = "text-xs font-medium text-zinc-600 dark:text-zinc-400";

  return (
    <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2 rounded-md border border-zinc-200 p-3 dark:border-zinc-800">
          <p className={labelClass}>{t.sender}</p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              className={inputClass}
              value={senderName}
              maxLength={80}
              placeholder={t.senderName}
              onChange={(e) => setSenderName(e.target.value)}
            />
            <input
              className={inputClass}
              value={senderAvatarUrl}
              placeholder={t.senderAvatar}
              onChange={(e) => setSenderAvatarUrl(e.target.value)}
            />
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">{t.senderHelp}</p>
        </div>
  
        <div className="flex flex-col gap-1">
          <label className={labelClass}>{t.title}</label>
          <input className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
  
        <div className="flex flex-col gap-1">
          <label className={labelClass}>{t.description}</label>
          <MessageEditor
            guildId={guildId}
            rows={3}
            value={description}
            onChange={setDescription}
          />
        </div>
  
        <div className="flex flex-col gap-1">
          <label className={labelClass}>{t.panelColor}</label>
          <input
            type="color"
            className="h-9 w-full rounded-md border border-zinc-300 dark:border-zinc-700"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
        </div>
  
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label className={labelClass}>{t.buttonLabel}</label>
            <input
              className={inputClass}
              value={buttonLabel}
              onChange={(e) => setButtonLabel(e.target.value)}
              maxLength={80}
              required
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className={labelClass}>{t.buttonEmoji}</label>
            <input
              className={inputClass}
              value={buttonEmoji}
              onChange={(e) => setButtonEmoji(e.target.value)}
              maxLength={32}
              required
            />
          </div>
        </div>
  
        <div className="flex flex-col gap-1">
          <label className={labelClass}>{t.buttonColor}</label>
          <select
            className={inputClass}
            value={buttonStyle}
            onChange={(e) => setButtonStyle(e.target.value as ButtonStyleValue)}
          >
            {BUTTON_STYLES.map((s) => (
              <option key={s.value} value={s.value}>
                {t.buttonStyles[s.value]}
              </option>
            ))}
          </select>
        </div>
  
        <div className="flex flex-col gap-1">
          <label className={labelClass}>{t.welcome}</label>
          <MessageEditor
            guildId={guildId}
            rows={2}
            value={welcomeMessage}
            onChange={setWelcomeMessage}
          />
          <ul className="flex flex-col gap-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            {TICKET_MESSAGE_VARIABLES.map((v) => (
              <li key={v.token}>
                <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">{v.token}</code> —{" "}
                {t.variables[v.token] ?? v.description}
              </li>
            ))}
          </ul>
        </div>
  
        <div className="flex flex-col gap-1">
          <label className={labelClass}>{t.staff}</label>
          <RolePicker roles={roles} selected={staffRoleIds} onChange={setStaffRoleIds} />
          <p className="text-xs text-zinc-500 dark:text-zinc-400">{t.staffHelp}</p>
        </div>
  
        <div className="flex flex-col gap-1">
          <label className={labelClass}>{t.required}</label>
          <RolePicker roles={roles} selected={requiredRoleIds} onChange={setRequiredRoleIds} />
          <p className="text-xs text-zinc-500 dark:text-zinc-400">{t.requiredHelp}</p>
        </div>
  
        <div className="flex flex-col gap-1">
          <label className={labelClass}>{t.category}</label>
          <select className={inputClass} value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
            <option value="">{t.defaultCategory}</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
  
        <div className="flex flex-col gap-1">
          <label className={labelClass}>{t.channel}</label>
          <select className={inputClass} value={channelId} onChange={(e) => setChannelId(e.target.value)} required>
            <option value="">{t.chooseChannel}</option>
            {channels.map((c) => (
              <option key={c.id} value={c.id}>
                #{c.name}
              </option>
            ))}
          </select>
        </div>
  
        {initial && (
          <p className="rounded-md bg-zinc-50 p-3 text-xs text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
            {republishes ? t.republishes : t.editsSame} {t.openTicketsUnchanged}
          </p>
        )}
  
        {message && <p className="text-sm text-red-600 dark:text-red-400">{message.text}</p>}
  
        <button
          type="submit"
          disabled={saving || !channelId}
          className="w-fit rounded-md bg-[#5865F2] px-4 py-2 text-sm font-medium text-white hover:bg-[#4752C4] disabled:opacity-50"
        >
          {saving ? (initial ? t.saving : t.publishing) : initial ? t.saveChanges : t.publish}
        </button>
      </form>

      <div className="xl:sticky xl:top-6 xl:self-start">
        <p className={`${labelClass} mb-2`}>{t.preview}</p>
        <EmbedPreview
          data={{
            title,
            description,
            color: parseInt(color.replace("#", ""), 16),
            senderName,
            senderAvatarUrl,
            fields: [],
          }}
        />
        <div className="mt-2">
          <span className={`rounded px-3 py-1.5 text-sm font-medium text-white ${BUTTON_PREVIEW_COLORS[buttonStyle]}`}>
            {buttonEmoji} {buttonLabel}
          </span>
        </div>
      </div>
    </div>
  );
}
