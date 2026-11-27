"use client";

import Image from "next/image";
import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { useLocale } from "@/components/LocaleProvider";
import { PanelLanguageSwitch } from "@/components/PanelLanguageSwitch";
import { Icon, type IconName } from "@/components/ui/Icon";
import { translations } from "@/lib/i18n";
import { DISCORD_INVITE_URL } from "@/lib/site";

const APP_VERSION = "1.1";

/** Logo oficial de Discord (relleno), aparte de los íconos de trazo de ICON_PATHS. */
function DiscordLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden>
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

const TEXT = translations({
  es: {
    sections: { messages: "Mensajes", community: "Comunidad", server: "Servidor" },
    items: {
      embeds: "Embeds",
      masivos: "Masivos",
      bienvenida: "Bienvenida",
      reminders: "Recordatorios",
      birthdays: "Cumpleaños",
      roles: "Roles",
      tickets: "Tickets",
      settings: "Configuración",
      donaciones: "Donaciones",
      sugerencias: "Sugerencias",
      ayuda: "Ayuda",
    },
    madeBy: "hecho por NAGZ",
    serverLabel: "Servidor",
    chooseServer: "Elegir servidor",
    noServers: "Sin servidores con Hubbert.",
    allServers: "Ver todos los servidores",
    myServers: "Mis servidores",
    user: "Usuario",
    connected: "Conectado",
    joinDiscord: "Únete al Discord de Hubbert",
    signOut: "Cerrar sesión",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
  },
  en: {
    sections: { messages: "Messages", community: "Community", server: "Server" },
    items: {
      embeds: "Embeds",
      masivos: "Mass DMs",
      bienvenida: "Welcome",
      reminders: "Reminders",
      birthdays: "Birthdays",
      roles: "Roles",
      tickets: "Tickets",
      settings: "Settings",
      donaciones: "Donations",
      sugerencias: "Suggestions",
      ayuda: "Help",
    },
    madeBy: "made by NAGZ",
    serverLabel: "Server",
    chooseServer: "Choose server",
    noServers: "No servers with Hubbert.",
    allServers: "View all servers",
    myServers: "My servers",
    user: "User",
    connected: "Connected",
    joinDiscord: "Join the Hubbert Discord",
    signOut: "Sign out",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
});

type SidebarText = (typeof TEXT)["es"];

const SECTIONS: {
  key: keyof SidebarText["sections"];
  items: { slug: keyof SidebarText["items"]; icon: IconName; highlight?: boolean }[];
}[] = [
  {
    key: "messages",
    items: [
      { slug: "embeds", icon: "embeds" },
      { slug: "masivos", icon: "masivos" },
      { slug: "bienvenida", icon: "bienvenida" },
      { slug: "reminders", icon: "reminders" },
    ],
  },
  {
    key: "community",
    items: [
      { slug: "birthdays", icon: "birthdays" },
      { slug: "roles", icon: "roles" },
      { slug: "tickets", icon: "tickets" },
    ],
  },
  {
    key: "server",
    items: [
      { slug: "settings", icon: "settings" },
      { slug: "donaciones", icon: "donaciones", highlight: true },
      { slug: "sugerencias", icon: "sugerencias" },
      { slug: "ayuda", icon: "ayuda" },
    ],
  },
];

export type SidebarGuild = { id: string; name: string; iconUrl: string | null };
export type SidebarUser = { name: string; avatarUrl: string | null };

function GuildAvatar({ guild, size = "h-8 w-8" }: { guild: SidebarGuild | null; size?: string }) {
  if (guild?.iconUrl) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={guild.iconUrl} alt="" className={`${size} shrink-0 rounded-lg object-cover`} />;
  }
  return (
    <div
      className={`${size} flex shrink-0 items-center justify-center rounded-lg bg-zinc-200 text-xs font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300`}
    >
      {guild ? guild.name.slice(0, 1).toUpperCase() : "?"}
    </div>
  );
}

function navItemClass(active: boolean, highlight = false) {
  if (highlight) {
    // Donaciones se destaca siempre para invitar a apoyar el proyecto.
    return `group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-rose-600 transition-colors hover:bg-rose-500/10 hover:text-rose-700 dark:text-rose-400 dark:hover:bg-rose-400/10 dark:hover:text-rose-300 ${
      active ? "bg-rose-500/10 dark:bg-rose-400/10" : ""
    }`;
  }
  return `group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
    active
      ? "bg-zinc-900/[0.06] font-medium text-zinc-900 dark:bg-white/[0.06] dark:text-zinc-50"
      : "text-zinc-500 hover:bg-zinc-900/[0.03] hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.03] dark:hover:text-zinc-50"
  }`;
}

/** Punto que pulsa mientras carga la sección clickeada (debe ir dentro de un Link). */
function PendingDot() {
  const { pending } = useLinkStatus();
  return (
    <span
      aria-hidden
      className={`ml-auto h-1.5 w-1.5 rounded-full bg-accent transition-opacity duration-200 ${
        pending ? "animate-pulse opacity-100" : "opacity-0"
      }`}
    />
  );
}

function ActiveBar() {
  return (
    <span
      aria-hidden
      className="absolute inset-y-2 -left-3 w-0.5 rounded-full bg-accent shadow-[0_0_12px_2px_rgb(88_101_242/0.6)]"
    />
  );
}

function SidebarContent({
  guilds,
  user,
  brandFontClass,
  onNavigate,
}: {
  guilds: SidebarGuild[];
  user: SidebarUser | null;
  brandFontClass: string;
  onNavigate: () => void;
}) {
  const pathname = usePathname();
  const t = TEXT[useLocale()];
  const [switcherOpen, setSwitcherOpen] = useState(false);

  const guildId = pathname.match(/^\/servers\/([^/]+)/)?.[1] ?? null;
  const currentGuild = guildId ? (guilds.find((g) => g.id === guildId) ?? null) : null;

  function navigate() {
    setSwitcherOpen(false);
    onNavigate();
  }

  return (
    <div className="flex h-full flex-col">
      <Link href="/servers" onClick={navigate} className="flex items-center gap-2.5 px-5 pt-6 pb-5">
        <Image src="/logo.png" alt="" width={30} height={30} />
        <div className="flex flex-col leading-none">
          <span className="text-[15px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Hubbert</span>
          <span
            className={`${brandFontClass} mt-1 text-[9px] font-medium tracking-[0.14em] text-zinc-500 uppercase dark:text-zinc-400`}
          >
            {t.madeBy}
          </span>
          <span className={`${brandFontClass} mt-0.5 text-[9px] font-bold tracking-[0.14em] text-accent`}>
            v{APP_VERSION}
          </span>
        </div>
      </Link>

      {/* Selector de servidor */}
      <div className="relative px-3">
        <button
          type="button"
          onClick={() => setSwitcherOpen((o) => !o)}
          aria-expanded={switcherOpen}
          className="flex w-full items-center gap-3 rounded-xl border border-zinc-200 bg-white/70 p-2 text-left transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-zinc-700"
        >
          {guildId ? (
            <GuildAvatar guild={currentGuild} />
          ) : (
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <Icon name="servers" />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[10px] tracking-[0.14em] text-zinc-400 uppercase">{t.serverLabel}</p>
            <p className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-50">
              {guildId ? (currentGuild?.name ?? t.serverLabel) : t.chooseServer}
            </p>
          </div>
          <Icon name="chevrons" className="h-4 w-4 shrink-0 text-zinc-400" />
        </button>

        {switcherOpen && (
          <div className="animate-fade-in absolute inset-x-3 top-full z-20 mt-2 max-h-72 overflow-y-auto rounded-xl border border-zinc-200 bg-white p-1.5 shadow-xl shadow-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-black/40">
            {guilds.length === 0 && (
              <p className="px-2 py-3 text-center text-xs text-zinc-500 dark:text-zinc-400">
                {t.noServers}
              </p>
            )}
            {guilds.map((g) => (
              <Link
                key={g.id}
                href={`/servers/${g.id}/embeds`}
                onClick={navigate}
                className={`flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm transition-colors ${
                  g.id === guildId
                    ? "bg-zinc-900/[0.06] text-zinc-900 dark:bg-white/[0.06] dark:text-zinc-50"
                    : "text-zinc-600 hover:bg-zinc-900/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.04]"
                }`}
              >
                <GuildAvatar guild={g} size="h-6 w-6" />
                <span className="truncate">{g.name}</span>
              </Link>
            ))}
            <div className="my-1 h-px bg-zinc-200 dark:bg-zinc-800" />
            <Link
              href="/servers"
              onClick={navigate}
              className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-zinc-500 hover:bg-zinc-900/[0.04] hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.04] dark:hover:text-zinc-50"
            >
              <Icon name="servers" />
              {t.allServers}
            </Link>
          </div>
        )}
      </div>

      <nav className="mt-6 flex-1 overflow-y-auto px-3 pb-4">
        {guildId ? (
          <div className="flex flex-col gap-6">
            {SECTIONS.map((section) => (
              <div key={section.key} className="flex flex-col gap-0.5">
                <p className="px-3 pb-1.5 font-mono text-[10px] tracking-[0.16em] text-zinc-400 uppercase dark:text-zinc-500">
                  {t.sections[section.key]}
                </p>
                {section.items.map((item) => {
                  const href = `/servers/${guildId}/${item.slug}`;
                  const active = pathname.startsWith(href);
                  return (
                    <Link
                      key={item.slug}
                      href={href}
                      onClick={navigate}
                      aria-current={active ? "page" : undefined}
                      className={navItemClass(active, item.highlight)}
                    >
                      {active && <ActiveBar />}
                      <Icon
                        name={item.icon}
                        className={`h-4 w-4 shrink-0 ${item.highlight ? "fill-current transition-transform duration-200 group-hover:scale-125" : active ? "text-accent" : "text-zinc-400 group-hover:text-zinc-600 dark:text-zinc-500 dark:group-hover:text-zinc-300"}`}
                      />
                      {t.items[item.slug]}
                      <PendingDot />
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-0.5">
            <Link href="/servers" onClick={navigate} className={navItemClass(pathname === "/servers")}>
              {pathname === "/servers" && <ActiveBar />}
              <Icon name="servers" className="h-4 w-4 shrink-0 text-accent" />
              {t.myServers}
            </Link>
          </div>
        )}
      </nav>

      <div className="flex flex-col gap-2 border-t border-zinc-200 p-3 dark:border-zinc-800/80">
        <PanelLanguageSwitch />
        <div className="flex items-center gap-3 rounded-lg px-2 py-1.5">
          {user?.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={user.avatarUrl} alt="" className="h-8 w-8 shrink-0 rounded-full" />
          ) : (
            <div className="h-8 w-8 shrink-0 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-50">{user?.name ?? t.user}</p>
            <p className="flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_1px_rgb(16_185_129/0.6)]" />
              {t.connected}
            </p>
          </div>
          <a
            href={DISCORD_INVITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            title={t.joinDiscord}
            aria-label={t.joinDiscord}
            className="rounded-md p-2 text-zinc-400 transition-colors hover:bg-[#5865F2]/10 hover:text-[#5865F2]"
          >
            <DiscordLogo />
          </a>
          <form action="/auth/signout" method="post">
            <button
              type="submit"
              title={t.signOut}
              aria-label={t.signOut}
              className="rounded-md p-2 text-zinc-400 transition-colors hover:bg-zinc-900/[0.05] hover:text-zinc-900 dark:hover:bg-white/[0.05] dark:hover:text-zinc-50"
            >
              <Icon name="logout" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export function Sidebar({
  guilds,
  user,
  brandFontClass,
}: {
  guilds: SidebarGuild[];
  user: SidebarUser | null;
  brandFontClass: string;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TEXT[useLocale()];

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const content = (
    <SidebarContent
      guilds={guilds}
      user={user}
      brandFontClass={brandFontClass}
      onNavigate={() => setMobileOpen(false)}
    />
  );

  return (
    <>
      {/* Barra superior en móvil / tablet */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-zinc-200/70 bg-zinc-50/75 px-4 py-3 backdrop-blur-xl lg:hidden dark:border-zinc-800/70 dark:bg-black/60">
        <Link href="/servers" className="flex items-center gap-2">
          <Image src="/logo.png" alt="" width={26} height={26} />
          <span className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Hubbert</span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label={t.openMenu}
          className="rounded-lg border border-zinc-200 p-2 text-zinc-600 dark:border-zinc-800 dark:text-zinc-300"
        >
          <Icon name="menu" className="h-5 w-5" />
        </button>
      </header>

      {/* Sidebar fija en escritorio */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-zinc-200/80 bg-white/60 backdrop-blur-xl lg:block dark:border-zinc-800/60 dark:bg-zinc-950/50">
        {content}
      </aside>

      {/* Drawer en móvil */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            aria-label={t.closeMenu}
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-zinc-950/40 backdrop-blur-sm"
          />
          <aside className="animate-fade-in absolute inset-y-0 left-0 w-[min(18rem,85vw)] border-r border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={t.closeMenu}
              className="absolute top-5 right-3 rounded-md p-1.5 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50"
            >
              <Icon name="close" className="h-5 w-5" />
            </button>
            {content}
          </aside>
        </div>
      )}
    </>
  );
}
