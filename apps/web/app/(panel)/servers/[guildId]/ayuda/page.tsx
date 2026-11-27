import Link from "next/link";
import { DISCORD_COMMANDS } from "@hubbert/discord";
import { CountBadge, LinkTabs } from "@/components/ui/settings";
import { translations } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

interface HelpSection {
  slug: string;
  title: string;
  summary: string;
  steps: string[];
}

const TEXT = translations<{
  title: string;
  subtitle: string;
  tabUsage: string;
  tabCommands: string;
  steps: (n: number) => string;
  goTo: (title: string) => string;
  autoTitle: string;
  autoBefore: string;
  settingsLink: string;
  groups: { label: string; sections: HelpSection[] }[];
  /** Descripción corta de cada comando (la de DISCORD_COMMANDS está en español, porque es la que se ve en Discord). */
  commandSummaries: Record<string, string>;
  /** Cómo y cuándo usar cada comando. */
  commandDetails: Record<string, string>;
}>({
  es: {
    title: "Ayuda",
    subtitle: "Casi todo se configura desde este panel. En Discord solo se usan unos pocos comandos.",
    tabUsage: "Cómo usar",
    tabCommands: "Comandos",
    steps: (n) => `${n} pasos`,
    goTo: (title) => `Ir a ${title} →`,
    autoTitle: "Automático, sin comando",
    autoBefore: "El día 1 de cada mes Hubbert publica los cumpleaños de ese mes en el canal por defecto. Configúralo en",
    settingsLink: "Configuración",
    groups: [
      {
        label: "Mensajes",
        sections: [
          {
            slug: "embeds",
            title: "Embeds",
            summary: "Mensajes con formato que guardas y reenvías cuando quieras.",
            steps: [
              "Ve a Embeds y haz clic en \"+ Nuevo embed\".",
              "En Contenido completa nombre, título, descripción y color. En Fields agrega los campos que quieras y marca \"En línea\" para ponerlos lado a lado.",
              "En Imágenes y footer agrega imagen, thumbnail, footer y, si quieres, la fecha y hora del envío.",
              "Opcional: en Remitente puedes cambiar el nombre y el avatar con que aparece el mensaje (el bot necesita el permiso Gestionar webhooks).",
              "Guarda, elige el canal en la barra de abajo y toca \"Enviar a Discord\". Queda guardado para reenviarlo después.",
            ],
          },
          {
            slug: "bienvenida",
            title: "Bienvenida y despedida",
            summary: "Saluda a quien entra y despide a quien sale.",
            steps: [
              "Ve a Bienvenida, activa el mensaje y elige el canal donde se publica.",
              "Personaliza título, mensaje y color. Puedes usar {usuario}, {nombre}, {servidor} y {miembros}.",
              "Activa la tarjeta con imagen para generar un banner con el avatar del nuevo miembro, o pon una imagen fija debajo del mensaje.",
              "En la tab Despedida activa el mensaje privado que le llega a quien sale, junto con la información de Hubbert. Solo le llega si todavía comparte algún servidor con el bot.",
              "Usa \"Probar en Discord\" sobre la vista previa: guarda y envía el mensaje como si fueras tú quien entra o sale.",
            ],
          },
          {
            slug: "reminders",
            title: "Recordatorios",
            summary: "Avisos con anticipación para pruebas, reuniones o vencimientos.",
            steps: [
              "Ve a Recordatorios y haz clic en \"+ Nuevo recordatorio\".",
              "Completa un título, la fecha del evento y el canal donde se va a avisar.",
              "Elige con cuántos días de anticipación quieres el aviso, y si quieres que sea diario (por ejemplo, para estudiar para una prueba) o una sola vez (por ejemplo, una reunión importante).",
              "Con el toggle de cada recordatorio lo pausas sin borrarlo.",
            ],
          },
        ],
      },
      {
        label: "Comunidad",
        sections: [
          {
            slug: "birthdays",
            title: "Cumpleaños",
            summary: "Felicitaciones automáticas el día que corresponde.",
            steps: [
              "Ve a Cumpleaños y haz clic en \"+ Nuevo cumpleaños\".",
              "Elige el miembro, la fecha y el canal donde se va a publicar el saludo. Si pones el año, se muestra cuántos cumple.",
              "Hubbert publica la felicitación automáticamente el día que corresponde, según la zona horaria del servidor.",
              "Con más de 10 cumpleaños la lista se agrupa por mes, empezando por el actual, y puedes buscar por nombre.",
              "Con el toggle de cada cumpleaños lo pausas sin borrarlo.",
            ],
          },
          {
            slug: "roles",
            title: "Roles por reacción",
            summary: "Los miembros se asignan roles reaccionando con un emoji.",
            steps: [
              "Ve a Roles y haz clic en \"+ Nuevo panel\".",
              "Agrega cada emoji con el rol que entrega (máximo 20) y elige el canal. Se publica al guardar y el bot pone las reacciones.",
              "Modo múltiple: cada miembro puede tener varios roles del panel. Modo único: al reaccionar con otro emoji se le quita el rol anterior.",
              "Puedes editar un panel publicado (texto, color, imagen, emojis, remitente). Si cambias el remitente o el canal, el panel se republica.",
              "Quitar la reacción quita el rol. El rol de Hubbert tiene que estar por encima de los roles que va a asignar (Configuración del servidor → Roles).",
            ],
          },
          {
            slug: "tickets",
            title: "Tickets",
            summary: "Canales privados de soporte que los miembros abren con un botón.",
            steps: [
              "En Tickets, tab Paneles, haz clic en \"+ Nuevo panel\".",
              "Completa título, descripción, texto del botón y el canal. Se publica al guardar.",
              "Elige qué roles atienden los tickets y cuáles pueden abrirlos, por ejemplo un panel de @kpop que solo vean los admins y @kpop.",
              "Al hacer clic en el botón se crea un canal privado, visible solo para esa persona, el staff del panel y los administradores. Cada miembro puede tener un ticket abierto por panel.",
              "En la tab Tickets ves los abiertos y los cerrados con su contador. Desde ahí puedes ir al canal o cerrarlo; dentro de Discord también se cierra con el botón \"Cerrar ticket\".",
              "La conversación queda en Discord: el panel solo muestra quién, cuándo y el estado.",
            ],
          },
        ],
      },
      {
        label: "Servidor",
        sections: [
          {
            slug: "settings",
            title: "Configuración",
            summary: "Zona horaria, canal por defecto y categoría de tickets.",
            steps: [
              "Define la zona horaria del servidor: se usa para decidir a qué hora local se envían las felicitaciones de cumpleaños.",
              "Elige un canal por defecto para los cumpleaños y recordatorios que no tengan uno propio. Con \"Enviar mensaje de prueba\" confirmas que el bot puede escribir ahí.",
              "Elige la categoría donde se crean los canales de los tickets.",
            ],
          },
          {
            slug: "sugerencias",
            title: "Sugerencias",
            summary: "Propón ideas o reporta errores directo al desarrollador.",
            steps: [
              "Ve a Sugerencias y elige el tipo: nueva función, mejora, error u otra.",
              "Escribe un título y una descripción de al menos 20 caracteres. Si es un error, cuenta qué hiciste y qué pasó.",
              "Activa \"Quiero apoyar esta idea con una donación\" para que tu sugerencia llegue destacada.",
              "Puedes mandar una sugerencia por minuto.",
            ],
          },
          {
            slug: "donaciones",
            title: "Donaciones",
            summary: "Apoya el desarrollo de Hubbert.",
            steps: [
              "Ve a Donaciones para ver los montos sugeridos.",
              "Dona con Mercado Pago desde el botón de la página.",
            ],
          },
        ],
      },
    ],
    commandSummaries: {},
    commandDetails: {
      blist: "Publica en el canal la lista completa de cumpleaños registrados en el servidor.",
      rlist: "Publica en el canal los recordatorios registrados, con la fecha y cuánto falta.",
      dashboard: "Te da el link del panel para agregar el servidor y gestionar cumpleaños, recordatorios y todo lo demás.",
      help: "Muestra en Discord la lista de comandos disponibles.",
    },
  },
  en: {
    title: "Help",
    subtitle: "Almost everything is set up from this dashboard. Only a few commands are used in Discord.",
    tabUsage: "How to use",
    tabCommands: "Commands",
    steps: (n) => `${n} ${n === 1 ? "step" : "steps"}`,
    goTo: (title) => `Go to ${title} →`,
    autoTitle: "Automatic, no command needed",
    autoBefore: "On the 1st of every month Hubbert posts that month's birthdays in the default channel. Set it up in",
    settingsLink: "Settings",
    groups: [
      {
        label: "Messages",
        sections: [
          {
            slug: "embeds",
            title: "Embeds",
            summary: "Formatted messages you save and resend whenever you want.",
            steps: [
              "Go to Embeds and click \"+ New embed\".",
              "In Content, fill in the name, title, description and color. In Fields, add the fields you want and check \"Inline\" to place them side by side.",
              "In Images and footer, add an image, thumbnail, footer and, if you want, the date and time it was sent.",
              "Optional: in Sender you can change the name and avatar the message appears with (the bot needs the Manage Webhooks permission).",
              "Save, pick the channel in the bottom bar and click \"Send to Discord\". It stays saved so you can resend it later.",
            ],
          },
          {
            slug: "bienvenida",
            title: "Welcome and goodbye",
            summary: "Greet people who join and say goodbye to those who leave.",
            steps: [
              "Go to Welcome, turn on the message and choose the channel where it's posted.",
              "Customize the title, message and color. You can use {usuario}, {nombre}, {servidor} and {miembros}.",
              "Turn on the image card to generate a banner with the new member's avatar, or set a fixed image below the message.",
              "In the Goodbye tab, turn on the direct message sent to whoever leaves, along with info about Hubbert. It's only delivered if they still share a server with the bot.",
              "Use \"Test in Discord\" above the preview: it saves and sends the message as if you were the one joining or leaving.",
            ],
          },
          {
            slug: "reminders",
            title: "Reminders",
            summary: "Advance notices for exams, meetings or deadlines.",
            steps: [
              "Go to Reminders and click \"+ New reminder\".",
              "Fill in a title, the event date and the channel where the notice will be posted.",
              "Choose how many days in advance you want the notice, and whether it should be daily (for example, to study for an exam) or just once (for example, an important meeting).",
              "Use each reminder's toggle to pause it without deleting it.",
            ],
          },
        ],
      },
      {
        label: "Community",
        sections: [
          {
            slug: "birthdays",
            title: "Birthdays",
            summary: "Automatic greetings on the right day.",
            steps: [
              "Go to Birthdays and click \"+ New birthday\".",
              "Choose the member, the date and the channel where the greeting will be posted. If you add the year, it shows how old they're turning.",
              "Hubbert posts the greeting automatically on the right day, based on the server's time zone.",
              "With more than 10 birthdays, the list is grouped by month starting with the current one, and you can search by name.",
              "Use each birthday's toggle to pause it without deleting it.",
            ],
          },
          {
            slug: "roles",
            title: "Reaction roles",
            summary: "Members assign themselves roles by reacting with an emoji.",
            steps: [
              "Go to Roles and click \"+ New panel\".",
              "Add each emoji with the role it gives (up to 20) and choose the channel. It's posted when you save and the bot adds the reactions.",
              "Multiple mode: each member can have several roles from the panel. Single mode: reacting with another emoji removes the previous role.",
              "You can edit a posted panel (text, color, image, emojis, sender). If you change the sender or the channel, the panel is reposted.",
              "Removing the reaction removes the role. Hubbert's role must be above the roles it will assign (Server Settings → Roles).",
            ],
          },
          {
            slug: "tickets",
            title: "Tickets",
            summary: "Private support channels that members open with a button.",
            steps: [
              "In Tickets, Panels tab, click \"+ New panel\".",
              "Fill in the title, description, button text and channel. It's posted when you save.",
              "Choose which roles handle the tickets and which can open them, for example a @kpop panel that only admins and @kpop can see.",
              "Clicking the button creates a private channel, visible only to that person, the panel's staff and the administrators. Each member can have one open ticket per panel.",
              "In the Tickets tab you see open and closed tickets with their counter. From there you can go to the channel or close it; inside Discord it can also be closed with the \"Close ticket\" button.",
              "The conversation stays in Discord: the dashboard only shows who, when and the status.",
            ],
          },
        ],
      },
      {
        label: "Server",
        sections: [
          {
            slug: "settings",
            title: "Settings",
            summary: "Time zone, default channel and ticket category.",
            steps: [
              "Set the server's time zone: it's used to decide at what local time birthday greetings are sent.",
              "Choose a default channel for birthdays and reminders that don't have their own. With \"Send test message\" you confirm the bot can post there.",
              "Choose the category where ticket channels are created.",
            ],
          },
          {
            slug: "sugerencias",
            title: "Suggestions",
            summary: "Propose ideas or report bugs straight to the developer.",
            steps: [
              "Go to Suggestions and choose the type: new feature, improvement, bug or other.",
              "Write a title and a description of at least 20 characters. If it's a bug, explain what you did and what happened.",
              "Turn on \"I want to support this idea with a donation\" so your suggestion arrives highlighted.",
              "You can send one suggestion per minute.",
            ],
          },
          {
            slug: "donaciones",
            title: "Donations",
            summary: "Support Hubbert's development.",
            steps: [
              "Go to Donations to see the suggested amounts.",
              "Donate with Mercado Pago using the button on the page.",
            ],
          },
        ],
      },
    ],
    commandSummaries: {
      blist: "Shows the full list of birthdays registered in this server",
      rlist: "Shows the list of reminders registered in this server",
      help: "Shows the bot's available commands",
      dashboard: "Shows the dashboard link to add the server and manage birthdays",
    },
    commandDetails: {
      blist: "Posts the full list of birthdays registered in the server to the channel.",
      rlist: "Posts the registered reminders to the channel, with the date and how much time is left.",
      dashboard: "Gives you the dashboard link to add the server and manage birthdays, reminders and everything else.",
      help: "Shows the list of available commands in Discord.",
    },
  },
});

function Chevron() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform duration-200 group-open:rotate-90"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export default async function AyudaPage({
  params,
  searchParams,
}: {
  params: Promise<{ guildId: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const { guildId } = await params;
  const t = TEXT[await getLocale()];
  const tab = (await searchParams).tab === "comandos" ? "comandos" : "uso";
  const base = `/servers/${guildId}/ayuda`;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">{t.title}</h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{t.subtitle}</p>
      </div>

      <LinkTabs
        active={tab}
        tabs={[
          { id: "uso", label: t.tabUsage, href: base },
          {
            id: "comandos",
            label: t.tabCommands,
            href: `${base}?tab=comandos`,
            badge: <CountBadge count={DISCORD_COMMANDS.length} />,
          },
        ]}
      />

      {tab === "uso" &&
        t.groups.map((group) => (
          <section key={group.label} className="flex flex-col gap-2">
            <p className="px-1 font-mono text-[10px] tracking-[0.16em] text-zinc-400 uppercase dark:text-zinc-500">
              {group.label}
            </p>
            <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
              {group.sections.map((section) => (
                <details
                  key={section.slug}
                  id={section.slug}
                  className="group border-t border-zinc-200 first:border-t-0 dark:border-zinc-800"
                >
                  <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3 select-none [&::-webkit-details-marker]:hidden">
                    <Chevron />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{section.title}</p>
                      <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">{section.summary}</p>
                    </div>
                    <span className="text-xs text-zinc-400 tabular-nums dark:text-zinc-500">
                      {t.steps(section.steps.length)}
                    </span>
                  </summary>
                  <div className="flex flex-col gap-4 border-t border-zinc-200 bg-zinc-50/60 py-4 pr-4 pl-10 dark:border-zinc-800 dark:bg-black/20">
                    <ol className="flex flex-col gap-2.5 text-sm text-zinc-600 dark:text-zinc-300">
                      {section.steps.map((step, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-[11px] font-semibold text-accent tabular-nums">
                            {i + 1}
                          </span>
                          <span className="min-w-0">{step}</span>
                        </li>
                      ))}
                    </ol>
                    <Link
                      href={`/servers/${guildId}/${section.slug}`}
                      className="w-fit rounded-lg border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
                    >
                      {t.goTo(section.title)}
                    </Link>
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}

      {tab === "comandos" && (
        <>
          <ul className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
            {DISCORD_COMMANDS.map((cmd) => (
              <li
                key={cmd.name}
                className="flex flex-col gap-1.5 border-t border-zinc-200 px-4 py-3.5 first:border-t-0 sm:flex-row sm:items-start sm:gap-4 dark:border-zinc-800"
              >
                <code className="w-fit shrink-0 rounded-md bg-accent/10 px-2 py-0.5 font-mono text-sm font-medium text-accent sm:w-28">
                  /{cmd.name}
                </code>
                <div className="min-w-0">
                  <p className="text-sm text-zinc-900 dark:text-zinc-50">
                    {t.commandSummaries[cmd.name] ?? cmd.description}
                  </p>
                  {t.commandDetails[cmd.name] && (
                    <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{t.commandDetails[cmd.name]}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">{t.autoTitle}</p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
              {t.autoBefore}{" "}
              <Link href={`/servers/${guildId}/settings`} className="font-medium text-accent hover:underline">
                {t.settingsLink}
              </Link>
              .
            </p>
          </div>
        </>
      )}
    </div>
  );
}
