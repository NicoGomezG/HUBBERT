import type { Locale } from "@/lib/i18n";

/**
 * Los schemas de zod y los servicios de `packages/modules` devuelven mensajes en español
 * (también los usa el bot). Este mapa traduce esos mensajes cuando el panel está en inglés.
 * Clave: mensaje exacto en español. Valor: traducción al inglés.
 */
const EN: Record<string, string> = {
  "Datos inválidos.": "Invalid data.",

  // birthdays/schema.ts
  "Elegí un miembro": "Choose a member",
  "La URL de la imagen no es válida": "The image URL is not valid",
  "Ese día no existe para el mes elegido": "That day doesn't exist in the selected month",

  // broadcasts/schema.ts + service.ts
  "Elige un embed": "Choose an embed",
  "Elige al menos un rol": "Choose at least one role",
  "Ya hay un envío masivo en curso en este servidor. Espera a que termine o cancélalo.":
    "There's already a mass message in progress on this server. Wait for it to finish or cancel it.",
  "Uno de los roles ya no existe en el servidor.": "One of the roles no longer exists on the server.",
  "Ningún miembro tiene esos roles.": "No members have those roles.",

  // embeds/schema.ts + service.ts
  'El nombre no puede contener "discord" ni "clyde", ni ser "everyone" o "here".':
    'The name can\'t contain "discord" or "clyde", or be "everyone" or "here".',
  "El nombre del field no puede estar vacío": "The field name can't be empty",
  "El valor del field no puede estar vacío": "The field value can't be empty",
  "El embed necesita un nombre interno": "The embed needs an internal name",
  "Elegí un canal": "Choose a channel",
  "El canal no pertenece a este servidor.": "The channel doesn't belong to this server.",
  // packages/discord validateEmbedInput (mensajes fijos)
  "El embed necesita al menos título, descripción, un field o una imagen.":
    "The embed needs at least a title, description, field or image.",

  // reaction-roles/schema.ts + service.ts
  "Elige un rol para cada emoji": "Choose a role for each emoji",
  "Elige un canal": "Choose a channel",
  "Agrega al menos un emoji con su rol": "Add at least one emoji with its role",
  "Hay un rol repetido en dos emojis distintos.": "The same role is used for two different emojis.",
  "Uno de los roles elegidos ya no existe o no se puede asignar.":
    "One of the selected roles no longer exists or can't be assigned.",
  "La descripción más la lista de roles supera los 4096 caracteres.":
    "The description plus the role list exceeds 4096 characters.",

  // reminders/schema.ts
  "Poné un título": "Add a title",
  "Fecha inválida": "Invalid date",
  "Mínimo 0 días": "Minimum 0 days",
  "Máximo 365 días": "Maximum 365 days",

  // settings/schema.ts
  "Elegí una zona horaria": "Choose a time zone",

  // tickets/service.ts
  "Uno de los roles elegidos ya no existe en el servidor.": "One of the selected roles no longer exists on the server.",
  "La categoría elegida ya no existe en el servidor.": "The selected category no longer exists on the server.",

  // welcome/schema.ts + service.ts
  "El mensaje de bienvenida no puede estar vacío": "The welcome message can't be empty",
  "El título de la tarjeta admite hasta 60 caracteres": "The card title can be up to 60 characters",
  "El subtítulo de la tarjeta admite hasta 80 caracteres": "The card subtitle can be up to 80 characters",
  "El mensaje de despedida no puede estar vacío": "The goodbye message can't be empty",
  "Elige el canal donde publicar la bienvenida": "Choose the channel to post the welcome message in",
  "El canal elegido no pertenece a este servidor.": "The selected channel doesn't belong to this server.",
  "Primero elige el canal de bienvenida y guarda.": "First choose the welcome channel and save.",
  // welcome/message.ts: descripciones de variables
  "Menciona al nuevo miembro": "Mentions the new member",
  "Nombre visible, sin mención": "Display name, without mention",
  "Nombre del servidor": "Server name",
  "Cantidad de miembros (incluido el nuevo)": "Member count (including the new one)",
  "Nombre de quien salió": "Name of the member who left",
  "Nombre del servidor que dejó": "Name of the server they left",
  "Nombre visible del nuevo miembro": "Display name of the new member",
  "Cantidad de miembros": "Member count",
  // welcome: fuentes de la tarjeta (CARD_FONTS)
  "Predeterminada": "Default",
  "Bangers (cómic)": "Bangers (comic)",
  "Orbitron (futurista)": "Orbitron (futuristic)",
  "Pacifico (manuscrita)": "Pacifico (handwritten)",
  "Permanent Marker (plumón)": "Permanent Marker (marker)",

  // packages/discord translateDiscordError
  "Error desconocido al hablar con Discord.": "Unknown error while talking to Discord.",
  "DISCORD_BOT_TOKEN no está seteado": "DISCORD_BOT_TOKEN is not set",
  "Discord no devolvió el token del webhook.": "Discord didn't return the webhook token.",
};

/** Consejos de `translateDiscordError` (packages/discord/src/errors.ts), que van tras `${err.message}. `. */
const DISCORD_TIPS_EN: Record<string, string> = {
  'El bot no tiene acceso a ese canal. En Discord: click derecho al canal → Editar canal → Permisos, y confirmá que el rol del bot tenga "Ver canal" y "Enviar mensajes" habilitados ahí (puede estar restringido aunque el bot tenga permiso a nivel servidor).':
    'The bot can\'t access that channel. In Discord: right-click the channel → Edit Channel → Permissions, and make sure the bot\'s role has "View Channel" and "Send Messages" enabled there (it can be restricted even if the bot has server-wide permission).',
  "Al bot le falta un permiso para hacer esto. Revisa sus permisos en Configuración de roles del servidor.":
    "The bot is missing a permission to do this. Check its permissions in the server's role settings.",
  "Ese canal ya no existe o fue eliminado.": "That channel no longer exists or was deleted.",
  "Discord no dejó mandar el mensaje privado: el usuario tiene los DMs cerrados o ya no comparte ningún servidor con el bot.":
    "Discord didn't allow the direct message: the user has DMs closed or no longer shares a server with the bot.",
  "El canal llegó al máximo de 15 webhooks. Borra alguno en Editar canal → Integraciones → Webhooks.":
    "The channel has reached the maximum of 15 webhooks. Delete one in Edit Channel → Integrations → Webhooks.",
  "Ese rol ya no existe en el servidor.": "That role no longer exists on the server.",
  "Discord no reconoce uno de los emojis. Usa un emoji estándar o uno custom de este servidor.":
    "Discord doesn't recognize one of the emojis. Use a standard emoji or a custom one from this server.",
  "Discord rechazó el contenido del mensaje (probablemente supera algún límite de tamaño).":
    "Discord rejected the message content (it probably exceeds a size limit).",
  "Discord está frenando los mensajes privados del bot por mandar demasiados seguidos. Espera unos minutos.":
    "Discord is rate-limiting the bot's direct messages for sending too many in a row. Wait a few minutes.",
};

/** Mensajes armados con template literals: se traducen con regex. */
const RULES: [RegExp, (...groups: string[]) => string][] = [
  // reaction-roles/schema.ts
  [/^"([\s\S]*)" no es un emoji válido\.$/, (v) => `"${v}" is not a valid emoji.`],
  [/^Discord permite máximo (\d+) reacciones por mensaje$/, (n) => `Discord allows at most ${n} reactions per message`],
  [/^El emoji ([\s\S]+) está repetido\.$/, (e) => `The emoji ${e} is repeated.`],
  // reaction-roles/service.ts
  [
    /^El rol @([\s\S]+) está por encima del rol del bot\. En Configuración del servidor → Roles, arrastra el rol de Hubbert más arriba que los roles que va a asignar\.$/,
    (name) =>
      `The @${name} role is above the bot's role. In Server Settings → Roles, drag Hubbert's role above the roles it will assign.`,
  ],
  // packages/discord validateEmbedInput
  [/^El título supera (\d+) caracteres\.$/, (n) => `The title exceeds ${n} characters.`],
  [/^La descripción supera (\d+) caracteres\.$/, (n) => `The description exceeds ${n} characters.`],
  [/^El footer supera (\d+) caracteres\.$/, (n) => `The footer exceeds ${n} characters.`],
  [/^El nombre del autor supera (\d+) caracteres\.$/, (n) => `The author name exceeds ${n} characters.`],
  [/^Un embed admite máximo (\d+) fields\.$/, (n) => `An embed allows at most ${n} fields.`],
  [/^Field #(\d+): el nombre no puede estar vacío\.$/, (i) => `Field #${i}: the name can't be empty.`],
  [/^Field #(\d+): el valor no puede estar vacío\.$/, (i) => `Field #${i}: the value can't be empty.`],
  [/^Field #(\d+): el nombre supera (\d+) caracteres\.$/, (i, n) => `Field #${i}: the name exceeds ${n} characters.`],
  [/^Field #(\d+): el valor supera (\d+) caracteres\.$/, (i, n) => `Field #${i}: the value exceeds ${n} characters.`],
  // packages/discord translateDiscordError (código desconocido)
  [/^Discord devolvió un error \(([^)]*)\): ([\s\S]*)$/, (code, msg) => `Discord returned an error (${code}): ${msg}`],
];

/** Traduce un mensaje de validación/servicio al idioma del panel (si no hay traducción, se deja igual). */
export function localizeMessage(message: string, locale: Locale): string {
  if (locale === "es") return message;

  const exact = EN[message];
  if (exact) return exact;

  for (const [regex, build] of RULES) {
    const match = message.match(regex);
    if (match) return build(...match.slice(1));
  }

  // translateDiscordError: `${err.message}. ${tip}` (err.message de Discord ya viene en inglés).
  for (const [tip, tipEn] of Object.entries(DISCORD_TIPS_EN)) {
    if (message === tip) return tipEn;
    if (message.endsWith(` ${tip}`)) return message.slice(0, -tip.length) + tipEn;
  }

  return message;
}

/**
 * Traduce el mensaje de un error de servicio. Si el error trae `issues: string[]`
 * (p. ej. EmbedValidationError, cuyo message es los issues unidos por espacio), traduce cada uno.
 */
export function localizeError(err: Error, locale: Locale): string {
  const issues = (err as { issues?: unknown }).issues;
  if (Array.isArray(issues) && issues.every((i) => typeof i === "string")) {
    return issues.map((i: string) => localizeMessage(i, locale)).join(" ");
  }
  return localizeMessage(err.message, locale);
}
