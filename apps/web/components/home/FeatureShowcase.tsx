"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { EmbedPreview } from "@/components/embeds/EmbedPreview";
import { Icon, type IconName } from "@/components/ui/Icon";
import { getDictionary, type Locale } from "@/lib/i18n";

/* ------------------------------------------------------------------ */
/* Piezas estilo Discord para las vistas previas (datos de ejemplo).   */
/* ------------------------------------------------------------------ */

function Mention({ children }: { children: ReactNode }) {
  return <span className="rounded bg-[#5865F2]/30 px-0.5 font-medium text-[#c9cdfb]">{children}</span>;
}

function BotMessage({ children, time }: { children: ReactNode; time: string }) {
  return (
    <div className="flex gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="" className="h-10 w-10 shrink-0 rounded-full object-cover" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-medium text-white">Hubbert</span>
          <span className="rounded bg-[#5865F2] px-1 text-[10px] font-semibold leading-4 text-white">APP</span>
          <span className="text-xs text-zinc-400">{time}</span>
        </div>
        {children}
      </div>
    </div>
  );
}

function Embed({ color, children }: { color: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 rounded border-l-4 bg-[#2b2d31] p-4" style={{ borderColor: color }}>
      {children}
    </div>
  );
}

function Reactions({ items }: { items: { emoji: string; count: number; mine?: boolean }[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((r) => (
        <span
          key={r.emoji}
          className={`flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-sm ${
            r.mine ? "border-[#5865F2] bg-[#5865F2]/20 text-[#c9cdfb]" : "border-transparent bg-[#2b2d31] text-zinc-300"
          }`}
        >
          {r.emoji} <span className="text-xs font-semibold">{r.count}</span>
        </span>
      ))}
    </div>
  );
}

/** Ventana tipo Discord con el nombre del canal arriba. */
function DiscordWindow({ channel, children }: { channel: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-black/20 bg-[#313338] shadow-2xl shadow-zinc-900/20 dark:border-zinc-800 dark:shadow-black/50">
      <div className="flex items-center gap-2 border-b border-black/30 px-4 py-2.5 text-sm font-semibold text-zinc-200">
        <span className="text-lg leading-none text-zinc-500">{channel.startsWith("@") ? "@" : "#"}</span>
        {channel.replace(/^[@#]/, "")}
      </div>
      <div className="flex flex-col gap-4 p-4 font-sans">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Funciones                                                           */
/* ------------------------------------------------------------------ */

type Feature = {
  id: string;
  icon: IconName;
  title: string;
  /** Nombre corto para los chips en celular. */
  short: string;
  description: string;
  points: string[];
  preview: ReactNode;
};

const FEATURES_ES: Feature[] = [
  {
    id: "embeds",
    icon: "embeds",
    title: "Embeds personalizados",
    short: "Embeds",
    description: "Diseña mensajes llamativos con colores, imágenes y campos, viendo el resultado mientras escribes.",
    points: ["Vista previa en vivo", "Nombre y avatar personalizados", "Guárdalos y reenvíalos cuando quieras"],
    preview: (
      <DiscordWindow channel="#anuncios">
        <EmbedPreview
          data={{
            title: "🏆 Torneo de Valorant este sábado",
            description: "Arma tu equipo de **5 jugadores** e inscríbete antes del viernes.\n¡Los cupos son limitados!",
            color: 0xfa4454,
            fields: [
              { name: "📅 Fecha", value: "Sábado 21:00", inline: true },
              { name: "🎁 Premio", value: "Nitro x5", inline: true },
              { name: "📍 Canal", value: "Torneos", inline: true },
            ],
            footerText: "Organiza el staff de Los Cabros",
            showTimestamp: true,
          }}
        />
      </DiscordWindow>
    ),
  },
  {
    id: "bienvenida",
    icon: "bienvenida",
    title: "Bienvenidas",
    short: "Bienvenida",
    description: "Recibe a cada miembro nuevo con un mensaje y una tarjeta con su avatar, generada automáticamente.",
    points: ["Tarjeta con tu fondo y colores", "Variables como {usuario} o {servidor}", "Menciona al nuevo miembro"],
    preview: (
      <DiscordWindow channel="#bienvenidas">
        <BotMessage time="hoy a las 18:42">
          <p className="text-sm text-zinc-300">
            ¡Hola <Mention>@nuevo_miembro</Mention>, te damos la bienvenida a <strong className="text-white">Los Cabros</strong>! Pásate
            por #reglas 👋
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/demo/welcome-card"
            alt="Tarjeta de bienvenida de ejemplo con el avatar del nuevo miembro"
            width={1024}
            height={450}
            loading="lazy"
            className="mt-1 w-full max-w-md rounded-lg"
          />
        </BotMessage>
      </DiscordWindow>
    ),
  },
  {
    id: "cumpleanos",
    icon: "birthdays",
    title: "Cumpleaños automáticos",
    short: "Cumpleaños",
    description: "Registra los cumpleaños de tu comunidad y Hubbert saluda solo, el día que corresponde.",
    points: ["Mensaje personalizable", "Copia cumpleaños entre servidores", "Resumen de cumpleaños del mes"],
    preview: (
      <DiscordWindow channel="#general">
        <BotMessage time="hoy a las 00:00">
          <p className="text-sm text-zinc-300">
            🎉 ¡Feliz cumpleaños, <Mention>@usuario</Mention>! 🎂
          </p>
          <Reactions
            items={[
              { emoji: "🎂", count: 24, mine: true },
              { emoji: "🥳", count: 17 },
              { emoji: "❤️", count: 9 },
            ]}
          />
        </BotMessage>
      </DiscordWindow>
    ),
  },
  {
    id: "recordatorios",
    icon: "reminders",
    title: "Recordatorios",
    short: "Recordatorios",
    description: "Avisa con anticipación antes de una fecha importante: una sola vez o con cuenta regresiva diaria.",
    points: ["Cuenta regresiva día a día", "Mensaje, color e imagen a tu gusto", "Pausa cuando quieras"],
    preview: (
      <DiscordWindow channel="#anuncios">
        <BotMessage time="ayer a las 00:05">
          <Embed color="#f0b232">
            <p className="text-sm text-zinc-300">
              📌 Mañana: <strong className="text-white">Aniversario del servidor</strong>
            </p>
          </Embed>
        </BotMessage>
        <BotMessage time="hoy a las 00:05">
          <Embed color="#f0b232">
            <p className="text-sm text-zinc-300">
              📌 ¡Hoy es el día! <strong className="text-white">Aniversario del servidor</strong> 🎉
            </p>
          </Embed>
        </BotMessage>
      </DiscordWindow>
    ),
  },
  {
    id: "roles",
    icon: "roles",
    title: "Roles por reacción",
    short: "Roles",
    description: "Arma un panel y deja que cada miembro elija sus roles reaccionando con un emoji.",
    points: ["Uno o varios roles por persona", "Cualquier emoji, incluso los del servidor", "Sin comandos"],
    preview: (
      <DiscordWindow channel="#roles">
        <BotMessage time="hoy a las 09:00">
          <Embed color="#23a55a">
            <p className="text-base font-semibold text-white">Elige tus roles</p>
            <div className="flex flex-col gap-1 text-sm text-zinc-300">
              <p>
                🎮 → <Mention>@Gamer</Mention>
              </p>
              <p>
                🎵 → <Mention>@Música</Mention>
              </p>
              <p>
                🎨 → <Mention>@Artista</Mention>
              </p>
            </div>
          </Embed>
          <Reactions
            items={[
              { emoji: "🎮", count: 42, mine: true },
              { emoji: "🎵", count: 18 },
              { emoji: "🎨", count: 11 },
            ]}
          />
        </BotMessage>
      </DiscordWindow>
    ),
  },
  {
    id: "tickets",
    icon: "tickets",
    title: "Tickets de soporte",
    short: "Tickets",
    description: "Un botón abre un canal privado entre el miembro y tu equipo. Soporte ordenado, sin DMs perdidos.",
    points: ["Texto, emoji y color del botón a tu gusto", "Elige quién ve los tickets", "Mensaje de bienvenida al abrir"],
    preview: (
      <DiscordWindow channel="#soporte">
        <BotMessage time="hoy a las 09:00">
          <Embed color="#5865f2">
            <p className="text-base font-semibold text-white">¿Necesitas ayuda?</p>
            <p className="text-sm text-zinc-300">
              Aprieta el botón y se abrirá un canal privado con el staff. Te respondemos lo antes posible.
            </p>
          </Embed>
          <div>
            <span className="inline-flex items-center gap-1.5 rounded bg-[#5865F2] px-4 py-1.5 text-sm font-medium text-white">
              🎫 Abrir ticket
            </span>
          </div>
        </BotMessage>
      </DiscordWindow>
    ),
  },
  {
    id: "masivos",
    icon: "masivos",
    title: "Mensajes masivos",
    short: "Masivos",
    description: "Envía un mensaje directo a todos los miembros que tengan ciertos roles, de una sola vez.",
    points: ["Filtra por roles", "Mensaje de prueba antes de enviar", "Sigue el progreso del envío"],
    preview: (
      <div className="flex flex-col gap-3">
        <DiscordWindow channel="@Hubbert">
          <BotMessage time="hoy a las 12:00">
            <Embed color="#eb459e">
              <p className="text-base font-semibold text-white">📣 ¡Llegó la temporada 3!</p>
              <p className="text-sm text-zinc-300">
                Nuevos canales, eventos semanales y premios para los más activos. ¡Nos vemos en el servidor!
              </p>
            </Embed>
          </BotMessage>
        </DiscordWindow>
        <p className="flex items-center justify-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Enviado a 128 miembros con el rol <span className="font-semibold text-[#5865F2]">@Miembro</span>
        </p>
      </div>
    ),
  },
];

const FEATURES_EN: Feature[] = [
  {
    id: "embeds",
    icon: "embeds",
    title: "Custom embeds",
    short: "Embeds",
    description: "Design eye-catching messages with colors, images and fields, seeing the result as you type.",
    points: ["Live preview", "Custom name and avatar", "Save them and resend anytime"],
    preview: (
      <DiscordWindow channel="#announcements">
        <EmbedPreview
          todayLabel="Today"
          data={{
            title: "🏆 Valorant tournament this Saturday",
            description: "Build your team of **5 players** and sign up before Friday.\nSpots are limited!",
            color: 0xfa4454,
            fields: [
              { name: "📅 Date", value: "Saturday 9 PM", inline: true },
              { name: "🎁 Prize", value: "Nitro x5", inline: true },
              { name: "📍 Channel", value: "Tournaments", inline: true },
            ],
            footerText: "Hosted by The Crew staff",
            showTimestamp: true,
          }}
        />
      </DiscordWindow>
    ),
  },
  {
    id: "bienvenida",
    icon: "bienvenida",
    title: "Welcome messages",
    short: "Welcome",
    description: "Greet every new member with a message and a card with their avatar, generated automatically.",
    points: ["Card with your background and colors", "Variables like {usuario} or {servidor}", "Mention the new member"],
    preview: (
      <DiscordWindow channel="#welcome">
        <BotMessage time="Today at 6:42 PM">
          <p className="text-sm text-zinc-300">
            Hey <Mention>@new_member</Mention>, welcome to <strong className="text-white">The Crew</strong>! Check out #rules 👋
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/demo/welcome-card/en"
            alt="Sample welcome card with the new member's avatar"
            width={1024}
            height={450}
            loading="lazy"
            className="mt-1 w-full max-w-md rounded-lg"
          />
        </BotMessage>
      </DiscordWindow>
    ),
  },
  {
    id: "cumpleanos",
    icon: "birthdays",
    title: "Automatic birthdays",
    short: "Birthdays",
    description: "Save your community's birthdays and Hubbert sends the greeting on its own, right on the day.",
    points: ["Customizable message", "Copy birthdays between servers", "Monthly birthday summary"],
    preview: (
      <DiscordWindow channel="#general">
        <BotMessage time="Today at 12:00 AM">
          <p className="text-sm text-zinc-300">
            🎉 Happy birthday, <Mention>@user</Mention>! 🎂
          </p>
          <Reactions
            items={[
              { emoji: "🎂", count: 24, mine: true },
              { emoji: "🥳", count: 17 },
              { emoji: "❤️", count: 9 },
            ]}
          />
        </BotMessage>
      </DiscordWindow>
    ),
  },
  {
    id: "recordatorios",
    icon: "reminders",
    title: "Reminders",
    short: "Reminders",
    description: "Give a heads-up before an important date: just once or with a daily countdown.",
    points: ["Day-by-day countdown", "Message, color and image your way", "Pause anytime"],
    preview: (
      <DiscordWindow channel="#announcements">
        <BotMessage time="Yesterday at 12:05 AM">
          <Embed color="#f0b232">
            <p className="text-sm text-zinc-300">
              📌 Tomorrow: <strong className="text-white">Server anniversary</strong>
            </p>
          </Embed>
        </BotMessage>
        <BotMessage time="Today at 12:05 AM">
          <Embed color="#f0b232">
            <p className="text-sm text-zinc-300">
              📌 Today&apos;s the day! <strong className="text-white">Server anniversary</strong> 🎉
            </p>
          </Embed>
        </BotMessage>
      </DiscordWindow>
    ),
  },
  {
    id: "roles",
    icon: "roles",
    title: "Reaction roles",
    short: "Roles",
    description: "Set up a panel and let each member pick their roles by reacting with an emoji.",
    points: ["One or multiple roles per person", "Any emoji, even custom server ones", "No commands"],
    preview: (
      <DiscordWindow channel="#roles">
        <BotMessage time="Today at 9:00 AM">
          <Embed color="#23a55a">
            <p className="text-base font-semibold text-white">Pick your roles</p>
            <div className="flex flex-col gap-1 text-sm text-zinc-300">
              <p>
                🎮 → <Mention>@Gamer</Mention>
              </p>
              <p>
                🎵 → <Mention>@Music</Mention>
              </p>
              <p>
                🎨 → <Mention>@Artist</Mention>
              </p>
            </div>
          </Embed>
          <Reactions
            items={[
              { emoji: "🎮", count: 42, mine: true },
              { emoji: "🎵", count: 18 },
              { emoji: "🎨", count: 11 },
            ]}
          />
        </BotMessage>
      </DiscordWindow>
    ),
  },
  {
    id: "tickets",
    icon: "tickets",
    title: "Support tickets",
    short: "Tickets",
    description: "A button opens a private channel between the member and your team. Organized support, no lost DMs.",
    points: ["Button text, emoji and color your way", "Choose who can see tickets", "Welcome message on open"],
    preview: (
      <DiscordWindow channel="#support">
        <BotMessage time="Today at 9:00 AM">
          <Embed color="#5865f2">
            <p className="text-base font-semibold text-white">Need help?</p>
            <p className="text-sm text-zinc-300">
              Press the button and a private channel with the staff will open. We&apos;ll get back to you as soon as possible.
            </p>
          </Embed>
          <div>
            <span className="inline-flex items-center gap-1.5 rounded bg-[#5865F2] px-4 py-1.5 text-sm font-medium text-white">
              🎫 Open ticket
            </span>
          </div>
        </BotMessage>
      </DiscordWindow>
    ),
  },
  {
    id: "masivos",
    icon: "masivos",
    title: "Mass messages",
    short: "Mass DMs",
    description: "Send a direct message to every member with certain roles, all at once.",
    points: ["Filter by roles", "Test message before sending", "Track sending progress"],
    preview: (
      <div className="flex flex-col gap-3">
        <DiscordWindow channel="@Hubbert">
          <BotMessage time="Today at 12:00 PM">
            <Embed color="#eb459e">
              <p className="text-base font-semibold text-white">📣 Season 3 is here!</p>
              <p className="text-sm text-zinc-300">
                New channels, weekly events and prizes for the most active members. See you on the server!
              </p>
            </Embed>
          </BotMessage>
        </DiscordWindow>
        <p className="flex items-center justify-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Sent to 128 members with the <span className="font-semibold text-[#5865F2]">@Member</span> role
        </p>
      </div>
    ),
  },
];

const FEATURES: Record<Locale, Feature[]> = { es: FEATURES_ES, en: FEATURES_EN };

/* ------------------------------------------------------------------ */
/* Tabs                                                                */
/* ------------------------------------------------------------------ */

/** Cada cuánto avanza solo el carrusel, hasta que el usuario elige una función. */
const AUTO_ADVANCE_MS = 7000;

export function FeatureShowcase({ locale }: { locale: Locale }) {
  const features = FEATURES[locale];
  const t = getDictionary(locale).showcase;
  const [active, setActive] = useState(0);
  // Avanza solo para mostrar que hay más funciones; se detiene para siempre al primer clic.
  const [autoplay, setAutoplay] = useState(true);
  const [hovering, setHovering] = useState(false);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const total = features.length;
  const running = autoplay && !hovering;

  useEffect(() => {
    // Con "reducir movimiento" activado no avanza solo.
    if (!running || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setActive((a) => (a + 1) % total), AUTO_ADVANCE_MS);
    return () => clearTimeout(timer);
  }, [running, active, total]);

  function select(i: number, focus = false) {
    setAutoplay(false);
    const next = (i + total) % total;
    setActive(next);
    if (focus) tabsRef.current[next]?.focus();
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const delta = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!delta) return;
    e.preventDefault();
    select(active + delta, true);
  }

  return (
    <div
      className="grid w-full grid-cols-1 gap-6 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-8"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div className="flex min-w-0 flex-col gap-3">
        <p className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#5865F2] lg:justify-start">
          <span aria-hidden className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5865F2] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5865F2]" />
          </span>
          <span className="lg:hidden">{t.hintMobile}</span>
          <span className="hidden lg:inline">{t.hintDesktop}</span>
        </p>

        {/* Funciones: chips que se acomodan en varias líneas en celular, lista vertical en desktop */}
        <div
          role="tablist"
          aria-label={t.tablist}
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
          className="flex flex-wrap justify-center gap-2 lg:flex-col lg:flex-nowrap lg:justify-start"
        >
          {features.map((f, i) => {
            const selected = i === active;
            return (
              <button
                key={f.id}
                ref={(el) => {
                  tabsRef.current[i] = el;
                }}
                role="tab"
                id={`${baseId}-tab-${f.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel-${f.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(i)}
                className={`group relative flex cursor-pointer items-center gap-1.5 overflow-hidden rounded-full border py-1.5 pl-1.5 pr-3 text-left text-xs font-medium transition-all lg:gap-3 lg:rounded-lg lg:px-3 lg:py-2.5 lg:text-sm ${
                  selected
                    ? "border-[#5865F2] bg-[#5865F2]/10 text-zinc-900 shadow-md shadow-[#5865F2]/10 dark:text-zinc-50"
                    : "border-zinc-200 bg-white/60 text-zinc-600 hover:border-[#5865F2]/50 hover:bg-white hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-400 dark:hover:border-[#5865F2]/50 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors lg:h-7 lg:w-7 lg:rounded-md ${
                    selected
                      ? "bg-[#5865F2] text-white"
                      : "bg-zinc-200/70 text-zinc-500 group-hover:bg-[#5865F2]/15 group-hover:text-[#5865F2] dark:bg-zinc-800 dark:text-zinc-400"
                  }`}
                >
                  <Icon name={f.icon} className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
                </span>
                <span className="flex-1 whitespace-nowrap lg:hidden">{f.short}</span>
                <span className="hidden flex-1 lg:inline">{f.title}</span>
                <Icon
                  name="chevronRight"
                  className={`hidden h-4 w-4 shrink-0 transition-transform lg:block ${
                    selected ? "translate-x-0.5 text-[#5865F2]" : "text-zinc-300 group-hover:translate-x-0.5 group-hover:text-[#5865F2] dark:text-zinc-600"
                  }`}
                />
                {/* Progreso del avance automático */}
                {selected && autoplay && (
                  <span
                    key={active}
                    aria-hidden
                    className="animate-showcase-progress absolute inset-x-0 bottom-0 h-0.5 bg-[#5865F2]"
                    style={{
                      ["--showcase-duration" as string]: `${AUTO_ADVANCE_MS}ms`,
                      animationPlayState: hovering ? "paused" : "running",
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Paneles: todos quedan en el HTML (bueno para SEO), solo se muestra el activo */}
      <div className="flex min-w-0 flex-col gap-4">
        {features.map((f, i) => (
          <div
            key={f.id}
            role="tabpanel"
            id={`${baseId}-panel-${f.id}`}
            aria-labelledby={`${baseId}-tab-${f.id}`}
            hidden={i !== active}
            className="animate-fade-in flex flex-col gap-5"
          >
            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{f.title}</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">{f.description}</p>
              <ul className="mt-1 flex flex-wrap gap-2">
                {f.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white/70 px-2.5 py-1 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300"
                  >
                    <span className="text-emerald-500">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            {f.preview}
          </div>
        ))}

        {/* Anterior / siguiente + puntos */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => select(active - 1)}
            aria-label={t.prev}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-zinc-200 bg-white/70 text-zinc-600 transition-colors hover:border-[#5865F2] hover:text-[#5865F2] dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300"
          >
            <Icon name="chevronLeft" />
          </button>
          <div className="flex items-center gap-1.5">
            {features.map((f, i) => (
              <button
                key={f.id}
                type="button"
                onClick={() => select(i)}
                aria-label={`${t.view} ${f.title}`}
                className={`h-2 cursor-pointer rounded-full transition-all ${
                  i === active ? "w-6 bg-[#5865F2]" : "w-2 bg-zinc-300 hover:bg-zinc-400 dark:bg-zinc-700 dark:hover:bg-zinc-600"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => select(active + 1)}
            className="flex h-9 cursor-pointer items-center gap-1 rounded-full border border-zinc-200 bg-white/70 pl-3.5 pr-2.5 text-sm font-medium text-zinc-600 transition-colors hover:border-[#5865F2] hover:text-[#5865F2] dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-300"
          >
            {t.next}
            <Icon name="chevronRight" />
          </button>
        </div>
      </div>
    </div>
  );
}
