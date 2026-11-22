import { renderWelcomeCard } from "@/lib/welcome-card";

// Tarjeta de bienvenida de ejemplo para la homepage: se genera una vez en el build.
export const dynamic = "force-static";

export async function GET() {
  return renderWelcomeCard(
    {
      backgroundUrl: null,
      avatarUrl: "https://cdn.discordapp.com/embed/avatars/3.png",
      title: "¡Te damos la bienvenida!",
      subtitle: "nuevo_miembro, eres el miembro #128 de Los Cabros",
      accentColor: 0x5865f2,
      textColor: 0xffffff,
      font: "default",
    },
    { "Cache-Control": "public, max-age=86400, immutable" },
  );
}
