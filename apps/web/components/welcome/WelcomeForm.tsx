"use client";

import { useEffect, useMemo, useState } from "react";
import {
  GOODBYE_MESSAGE_VARIABLES,
  HUBBERT_PROMO_BUTTONS,
  HUBBERT_PROMO_FIELDS,
  WELCOME_MESSAGE_VARIABLES,
  CARD_FONTS,
  CARD_TEXT_VARIABLES,
  renderWelcomeMessage,
} from "@hubbert/modules/client";
import { EmbedPreview } from "@/components/embeds/EmbedPreview";
import { useLocale } from "@/components/LocaleProvider";
import { translations } from "@/lib/i18n";
import { localizeMessage } from "@/lib/validation-i18n";
import { MessageEditor } from "@/components/ui/MessageEditor";
import {
  ModuleToggle,
  SaveBar,
  SettingRow,
  SettingsCard,
  StatusPill,
  SubTabs,
  Toggle,
  inputClass,
  labelClass,
} from "@/components/ui/settings";

const TEXT = translations({
  es: {
    saved: "Configuración guardada.",
    testedWelcome: "Guardado y enviado: revisa el canal de bienvenida.",
    testedGoodbye: "Guardado y enviado: revisa tus mensajes privados.",
    tabWelcome: "Bienvenida",
    tabGoodbye: "Despedida",
    welcomeTitle: "Mensaje de bienvenida",
    welcomeDescription: "Se publica en un canal cada vez que entra alguien al servidor.",
    content: "Contenido",
    contentDescription: "Dónde y qué se publica.",
    channel: "Canal",
    chooseChannel: "Elegir canal…",
    color: "Color",
    title: "Título",
    message: "Mensaje",
    card: "Tarjeta con imagen",
    cardDescription: "Fondo + avatar del nuevo miembro en un círculo + textos. El aro del avatar usa el color del embed.",
    cardBackground: "Fondo (URL de imagen PNG o JPG)",
    cardBackgroundPlaceholder: "https://…/fondo.png — vacío: degradado con el color",
    cardBackgroundHint: "Tamaño ideal: 1024 × 450. Si la imagen no carga o es WebP/GIF, se usa el degradado.",
    subtitle: "Subtítulo",
    font: "Fuente del texto",
    textColor: "Color del texto",
    image: "Imagen debajo del mensaje (URL, opcional)",
    imageHint: "Activa la tarjeta para generar una imagen con el avatar del nuevo miembro.",
    options: "Opciones",
    showAvatar: "Mostrar avatar",
    showAvatarNotApplicable: "No aplica: la tarjeta ya muestra el avatar.",
    showAvatarDescription: "Miniatura del nuevo miembro arriba a la derecha.",
    pingMember: "Mencionar al miembro",
    pingMemberDescription: "Le llega la notificación cuando se publica.",
    sender: "Remitente",
    senderDescription: "Opcional. Vacío usa el nombre y el avatar de Hubbert.",
    name: "Nombre",
    avatarUrl: "Avatar (URL)",
    goodbyeTitle: "Mensaje de despedida",
    goodbyeDescription: "Se manda por DM a quien sale del servidor, junto con la info de Hubbert.",
    goodbyeDmNote:
      "Discord solo deja mandar mensajes privados a quien todavía comparte algún servidor con Hubbert y tiene los DMs abiertos. Si no, la despedida no le llega (no aparece ningún error en el servidor).",
    previewDm: "Vista previa · mensaje privado",
    preview: "Vista previa",
    sending: "Enviando…",
    testDm: "Probar (te llega por DM)",
    testDiscord: "Probar en Discord",
    fixedBlock: "El bloque de Hubbert y los botones van siempre y no se pueden editar.",
    discard: "Descartar",
    saving: "Guardando…",
    saveChanges: "Guardar cambios",
  },
  en: {
    saved: "Settings saved.",
    testedWelcome: "Saved and sent: check the welcome channel.",
    testedGoodbye: "Saved and sent: check your direct messages.",
    tabWelcome: "Welcome",
    tabGoodbye: "Goodbye",
    welcomeTitle: "Welcome message",
    welcomeDescription: "Posted in a channel every time someone joins the server.",
    content: "Content",
    contentDescription: "Where and what gets posted.",
    channel: "Channel",
    chooseChannel: "Choose channel…",
    color: "Color",
    title: "Title",
    message: "Message",
    card: "Image card",
    cardDescription: "Background + the new member's avatar in a circle + text. The avatar ring uses the embed color.",
    cardBackground: "Background (PNG or JPG image URL)",
    cardBackgroundPlaceholder: "https://…/background.png — empty: gradient with the color",
    cardBackgroundHint: "Ideal size: 1024 × 450. If the image doesn't load or is WebP/GIF, the gradient is used.",
    subtitle: "Subtitle",
    font: "Text font",
    textColor: "Text color",
    image: "Image below the message (URL, optional)",
    imageHint: "Turn on the card to generate an image with the new member's avatar.",
    options: "Options",
    showAvatar: "Show avatar",
    showAvatarNotApplicable: "Not applicable: the card already shows the avatar.",
    showAvatarDescription: "Thumbnail of the new member in the top right.",
    pingMember: "Mention the member",
    pingMemberDescription: "They get a notification when it's posted.",
    sender: "Sender",
    senderDescription: "Optional. Leave empty to use Hubbert's name and avatar.",
    name: "Name",
    avatarUrl: "Avatar (URL)",
    goodbyeTitle: "Goodbye message",
    goodbyeDescription: "Sent by DM to whoever leaves the server, along with info about Hubbert.",
    goodbyeDmNote:
      "Discord only allows DMs to people who still share a server with Hubbert and have DMs open. Otherwise the goodbye isn't delivered (no error shows up in the server).",
    previewDm: "Preview · direct message",
    preview: "Preview",
    sending: "Sending…",
    testDm: "Test (sent to you by DM)",
    testDiscord: "Test in Discord",
    fixedBlock: "The Hubbert block and buttons are always included and can't be edited.",
    discard: "Discard",
    saving: "Saving…",
    saveChanges: "Save changes",
  },
});

const colorClass = "h-[34px] w-full cursor-pointer rounded-lg border border-zinc-300 bg-white p-1 dark:border-zinc-700 dark:bg-zinc-900";

interface Channel {
  id: string;
  name: string;
}

export interface WelcomeFormInitial {
  welcomeEnabled: boolean;
  welcomeChannelId: string | null;
  welcomeTitle: string | null;
  welcomeMessage: string;
  welcomeColor: number | null;
  welcomeImageUrl: string | null;
  showAvatar: boolean;
  pingMember: boolean;
  cardEnabled: boolean;
  cardBackgroundUrl: string | null;
  cardTitle: string;
  cardSubtitle: string;
  cardTextColor: number;
  cardFont: string;
  senderName: string | null;
  senderAvatarUrl: string | null;
  goodbyeEnabled: boolean;
  goodbyeMessage: string;
}

// Datos ficticios solo para la vista previa.
const SAMPLE_NAME = "NuevoMiembro";
const SAMPLE_AVATAR = "https://cdn.discordapp.com/embed/avatars/0.png";
const SAMPLE_MEMBER_COUNT = 128;

function previewText(template: string, guildName: string) {
  return renderWelcomeMessage(template.replaceAll("{usuario}", `@${SAMPLE_NAME}`), {
    discordUserId: "",
    displayName: SAMPLE_NAME,
    guildName,
    memberCount: SAMPLE_MEMBER_COUNT,
  });
}

function VariableList({ variables }: { variables: readonly { token: string; description: string }[] }) {
  const locale = useLocale();
  return (
    <ul className="flex flex-col gap-0.5 text-xs text-zinc-500 dark:text-zinc-400">
      {variables.map((v) => (
        <li key={v.token}>
          <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">{v.token}</code> — {localizeMessage(v.description, locale)}
        </li>
      ))}
    </ul>
  );
}

export function WelcomeForm({
  guildId,
  guildName,
  initial,
}: {
  guildId: string;
  guildName: string;
  initial: WelcomeFormInitial;
}) {
  const locale = useLocale();
  const t = TEXT[locale];
  const [channels, setChannels] = useState<Channel[]>([]);
  const [tab, setTab] = useState<"bienvenida" | "despedida">("bienvenida");
  const [saved, setSaved] = useState(() => ({
    welcomeEnabled: initial.welcomeEnabled,
    welcomeChannelId: initial.welcomeChannelId ?? "",
    welcomeTitle: initial.welcomeTitle ?? "",
    welcomeMessage: initial.welcomeMessage,
    welcomeColor: `#${(initial.welcomeColor ?? 0x5865f2).toString(16).padStart(6, "0")}`,
    welcomeImageUrl: initial.welcomeImageUrl ?? "",
    showAvatar: initial.showAvatar,
    pingMember: initial.pingMember,
    cardEnabled: initial.cardEnabled,
    cardBackgroundUrl: initial.cardBackgroundUrl ?? "",
    cardTitle: initial.cardTitle,
    cardSubtitle: initial.cardSubtitle,
    cardTextColor: `#${initial.cardTextColor.toString(16).padStart(6, "0")}`,
    cardFont: initial.cardFont,
    senderName: initial.senderName ?? "",
    senderAvatarUrl: initial.senderAvatarUrl ?? "",
    goodbyeEnabled: initial.goodbyeEnabled,
    goodbyeMessage: initial.goodbyeMessage,
  }));
  const [form, setForm] = useState(saved);
  const dirty = JSON.stringify(form) !== JSON.stringify(saved);
  const [busy, setBusy] = useState<null | "save" | "welcome" | "goodbye">(null);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  useEffect(() => {
    fetch(`/api/guilds/${guildId}/channels`)
      .then((res) => res.json())
      .then((json) => {
        if (json.success) setChannels(json.data);
      })
      .catch(() => {});
  }, [guildId]);

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setMessage(null);
  }

  // La tarjeta se genera en el servidor: se espera a que deje de escribir para no pedir una imagen por tecla.
  const cardQuery = new URLSearchParams({
    bg: form.cardBackgroundUrl,
    title: form.cardTitle,
    subtitle: form.cardSubtitle,
    accent: form.welcomeColor.replace("#", ""),
    text: form.cardTextColor.replace("#", ""),
    font: form.cardFont,
  }).toString();
  const [cardPreviewUrl, setCardPreviewUrl] = useState("");
  useEffect(() => {
    if (!form.cardEnabled) return;
    const timeout = setTimeout(
      () => setCardPreviewUrl(`/api/guilds/${guildId}/welcome/card-preview?${cardQuery}`),
      600
    );
    return () => clearTimeout(timeout);
  }, [guildId, cardQuery, form.cardEnabled]);

  const welcomePreview = useMemo(
    () => ({
      title: form.welcomeTitle,
      description: previewText(form.welcomeMessage, guildName),
      color: parseInt(form.welcomeColor.replace("#", ""), 16),
      thumbnailUrl: form.showAvatar && !form.cardEnabled ? SAMPLE_AVATAR : null,
      imageUrl: form.cardEnabled ? cardPreviewUrl : form.welcomeImageUrl,
      senderName: form.senderName,
      senderAvatarUrl: form.senderAvatarUrl,
      fields: [],
    }),
    [form, guildName, cardPreviewUrl]
  );

  const goodbyePreview = useMemo(
    () => ({
      title: "👋 ¡Hasta pronto!",
      description: previewText(form.goodbyeMessage, guildName),
      color: 0x5865f2,
      footerText: `Saliste de ${guildName}`,
      fields: HUBBERT_PROMO_FIELDS,
    }),
    [form.goodbyeMessage, guildName]
  );

  async function save(): Promise<boolean> {
    const snapshot = form;
    const res = await fetch(`/api/guilds/${guildId}/welcome`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        welcomeChannelId: form.welcomeChannelId || null,
        welcomeTitle: form.welcomeTitle || null,
        welcomeColor: parseInt(form.welcomeColor.replace("#", ""), 16),
        welcomeImageUrl: form.welcomeImageUrl || null,
        cardBackgroundUrl: form.cardBackgroundUrl || null,
        cardTextColor: parseInt(form.cardTextColor.replace("#", ""), 16),
        senderName: form.senderName || null,
        senderAvatarUrl: form.senderAvatarUrl || null,
      }),
    });
    const json = await res.json();
    if (json.success) setSaved(snapshot);
    else setMessage({ kind: "error", text: localizeMessage(json.error.message, locale) });
    return json.success;
  }

  async function handleSave() {
    setBusy("save");
    setMessage(null);
    if (await save()) setMessage({ kind: "ok", text: t.saved });
    setBusy(null);
  }

  // Guarda antes de probar, para que la prueba use exactamente lo que se ve en pantalla.
  async function handleTest(kind: "welcome" | "goodbye") {
    setBusy(kind);
    setMessage(null);
    if (await save()) {
      const res = await fetch(`/api/guilds/${guildId}/welcome/test`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind }),
      });
      const json = await res.json();
      setMessage(
        json.success
          ? {
              kind: "ok",
              text:
                kind === "welcome"
                  ? t.testedWelcome
                  : t.testedGoodbye,
            }
          : { kind: "error", text: localizeMessage(json.error.message, locale) }
      );
    }
    setBusy(null);
  }

  const goodbyeTab = tab === "despedida";

  return (
    <div className="flex flex-col gap-5">
      <SubTabs
        tabs={[
          { id: "bienvenida", label: t.tabWelcome, badge: <StatusPill on={form.welcomeEnabled} /> },
          { id: "despedida", label: t.tabGoodbye, badge: <StatusPill on={form.goodbyeEnabled} /> },
        ]}
        active={tab}
        onChange={setTab}
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
        {!goodbyeTab ? (
          <div className="flex min-w-0 flex-col gap-4">
            <ModuleToggle
              icon={<SparkIcon />}
              title={t.welcomeTitle}
              description={t.welcomeDescription}
              checked={form.welcomeEnabled}
              onChange={(v) => set("welcomeEnabled", v)}
            />

            <SettingsCard title={t.content} description={t.contentDescription} disabled={!form.welcomeEnabled}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_8rem]">
                <div className="flex flex-col gap-1">
                  <label className={labelClass} htmlFor="welcome-channel">
                    {t.channel}
                  </label>
                  <select
                    id="welcome-channel"
                    className={inputClass}
                    value={form.welcomeChannelId}
                    onChange={(e) => set("welcomeChannelId", e.target.value)}
                  >
                    <option value="">{t.chooseChannel}</option>
                    {channels.map((c) => (
                      <option key={c.id} value={c.id}>
                        #{c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className={labelClass} htmlFor="welcome-color">
                    {t.color}
                  </label>
                  <input
                    id="welcome-color"
                    type="color"
                    className={colorClass}
                    value={form.welcomeColor}
                    onChange={(e) => set("welcomeColor", e.target.value)}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className={labelClass} htmlFor="welcome-title">
                  {t.title}
                </label>
                <input
                  id="welcome-title"
                  className={inputClass}
                  value={form.welcomeTitle}
                  maxLength={256}
                  onChange={(e) => set("welcomeTitle", e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className={labelClass} htmlFor="welcome-message">
                  {t.message}
                </label>
                <MessageEditor
                  guildId={guildId}
                  id="welcome-message"
                  rows={3}
                  value={form.welcomeMessage}
                  onChange={(v) => set("welcomeMessage", v)}
                />
                <VariableList variables={WELCOME_MESSAGE_VARIABLES} />
              </div>
            </SettingsCard>

            <SettingsCard
              title={t.card}
              description={t.cardDescription}
              action={
                <Toggle
                  checked={form.cardEnabled}
                  onChange={(v) => set("cardEnabled", v)}
                  label={t.card}
                  disabled={!form.welcomeEnabled}
                />
              }
              disabled={!form.welcomeEnabled}
            >
              {form.cardEnabled ? (
                <>
                  <div className="flex flex-col gap-1">
                    <label className={labelClass} htmlFor="card-bg">
                      {t.cardBackground}
                    </label>
                    <input
                      id="card-bg"
                      className={inputClass}
                      value={form.cardBackgroundUrl}
                      placeholder={t.cardBackgroundPlaceholder}
                      onChange={(e) => set("cardBackgroundUrl", e.target.value)}
                    />
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {t.cardBackgroundHint}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1">
                      <label className={labelClass} htmlFor="card-title">
                        {t.title}
                      </label>
                      <input
                        id="card-title"
                        className={inputClass}
                        value={form.cardTitle}
                        maxLength={60}
                        onChange={(e) => set("cardTitle", e.target.value)}
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className={labelClass} htmlFor="card-subtitle">
                        {t.subtitle}
                      </label>
                      <input
                        id="card-subtitle"
                        className={inputClass}
                        value={form.cardSubtitle}
                        maxLength={80}
                        onChange={(e) => set("cardSubtitle", e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_8rem]">
                    <div className="flex flex-col gap-1">
                      <label className={labelClass} htmlFor="card-font">
                        {t.font}
                      </label>
                      <select
                        id="card-font"
                        className={inputClass}
                        value={form.cardFont}
                        onChange={(e) => set("cardFont", e.target.value)}
                      >
                        {CARD_FONTS.map((f) => (
                          <option key={f.value} value={f.value}>
                            {localizeMessage(f.label, locale)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className={labelClass} htmlFor="card-text-color">
                        {t.textColor}
                      </label>
                      <input
                        id="card-text-color"
                        type="color"
                        className={colorClass}
                        value={form.cardTextColor}
                        onChange={(e) => set("cardTextColor", e.target.value)}
                      />
                    </div>
                  </div>
                  <VariableList variables={CARD_TEXT_VARIABLES} />
                </>
              ) : (
                <div className="flex flex-col gap-1">
                  <label className={labelClass} htmlFor="welcome-image">
                    {t.image}
                  </label>
                  <input
                    id="welcome-image"
                    className={inputClass}
                    value={form.welcomeImageUrl}
                    placeholder="https://…/banner.png"
                    onChange={(e) => set("welcomeImageUrl", e.target.value)}
                  />
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {t.imageHint}
                  </p>
                </div>
              )}
            </SettingsCard>

            <SettingsCard title={t.options} flush disabled={!form.welcomeEnabled}>
              <SettingRow
                title={t.showAvatar}
                description={
                  form.cardEnabled
                    ? t.showAvatarNotApplicable
                    : t.showAvatarDescription
                }
                dimmed={form.cardEnabled}
              >
                <Toggle
                  checked={form.showAvatar}
                  onChange={(v) => set("showAvatar", v)}
                  label={t.showAvatar}
                  disabled={form.cardEnabled}
                />
              </SettingRow>
              <SettingRow title={t.pingMember} description={t.pingMemberDescription}>
                <Toggle checked={form.pingMember} onChange={(v) => set("pingMember", v)} label={t.pingMember} />
              </SettingRow>
            </SettingsCard>

            <SettingsCard
              title={t.sender}
              description={t.senderDescription}
              disabled={!form.welcomeEnabled}
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <label className={labelClass} htmlFor="sender-name">
                    {t.name}
                  </label>
                  <input
                    id="sender-name"
                    className={inputClass}
                    value={form.senderName}
                    maxLength={80}
                    placeholder="Hubbert"
                    onChange={(e) => set("senderName", e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className={labelClass} htmlFor="sender-avatar">
                    {t.avatarUrl}
                  </label>
                  <input
                    id="sender-avatar"
                    className={inputClass}
                    value={form.senderAvatarUrl}
                    placeholder="https://…"
                    onChange={(e) => set("senderAvatarUrl", e.target.value)}
                  />
                </div>
              </div>
            </SettingsCard>
          </div>
        ) : (
          <div className="flex min-w-0 flex-col gap-4">
            <ModuleToggle
              icon={<WaveIcon />}
              title={t.goodbyeTitle}
              description={t.goodbyeDescription}
              checked={form.goodbyeEnabled}
              onChange={(v) => set("goodbyeEnabled", v)}
            />

            <SettingsCard title={t.content} disabled={!form.goodbyeEnabled}>
              <div className="flex flex-col gap-1">
                <label className={labelClass} htmlFor="goodbye-message">
                  {t.message}
                </label>
                <MessageEditor
                  guildId={guildId}
                  id="goodbye-message"
                  rows={3}
                  maxLength={1500}
                  value={form.goodbyeMessage}
                  onChange={(v) => set("goodbyeMessage", v)}
                />
                <VariableList variables={GOODBYE_MESSAGE_VARIABLES} />
              </div>
              <p className="rounded-lg bg-zinc-50 p-3 text-xs text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
                {t.goodbyeDmNote}
              </p>
            </SettingsCard>
          </div>
        )}

        <div className="flex min-w-0 flex-col gap-2 xl:sticky xl:top-6 xl:self-start">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[10px] tracking-[0.16em] text-zinc-400 uppercase dark:text-zinc-500">
              {goodbyeTab ? t.previewDm : t.preview}
            </p>
            <button
              type="button"
              onClick={() => handleTest(goodbyeTab ? "goodbye" : "welcome")}
              disabled={busy !== null}
              className="rounded-lg border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              {busy === "welcome" || busy === "goodbye"
                ? t.sending
                : goodbyeTab
                  ? t.testDm
                  : t.testDiscord}
            </button>
          </div>
          {goodbyeTab ? (
            <>
              <EmbedPreview data={goodbyePreview} />
              <div className="flex flex-wrap gap-2">
                {HUBBERT_PROMO_BUTTONS.map((b) => (
                  <span key={b.url} className="rounded bg-[#4e5058] px-3 py-1 text-sm font-medium text-white">
                    {b.emoji} {b.label} ↗
                  </span>
                ))}
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {t.fixedBlock}
              </p>
            </>
          ) : (
            <EmbedPreview data={welcomePreview} />
          )}
        </div>
      </div>

      <SaveBar dirty={dirty} message={message}>
        {dirty && (
          <button
            type="button"
            onClick={() => {
              setForm(saved);
              setMessage(null);
            }}
            disabled={busy !== null}
            className="rounded-lg px-3 py-1.5 text-sm font-medium opacity-70 hover:opacity-100 disabled:opacity-40"
          >
            {t.discard}
          </button>
        )}
        <button
          type="button"
          onClick={handleSave}
          disabled={busy !== null || !dirty}
          className="rounded-lg bg-accent px-4 py-1.5 text-sm font-medium text-white hover:bg-accent-strong disabled:opacity-50"
        >
          {busy === "save" ? t.saving : t.saveChanges}
        </button>
      </SaveBar>
    </div>
  );
}

function SparkIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden
    >
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
      <path d="M19 16v5" />
      <path d="M16.5 18.5h5" />
    </svg>
  );
}

function WaveIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="m16 17 5-5-5-5" />
      <path d="M21 12H9" />
    </svg>
  );
}
