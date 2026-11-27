import { renderWelcomeCard } from "@/lib/welcome-card";

// Tarjeta de bienvenida de ejemplo para la homepage en inglés: se genera una vez en el build.
export const dynamic = "force-static";

export async function GET() {
  return renderWelcomeCard(
    {
      backgroundUrl: null,
      avatarUrl: "https://cdn.discordapp.com/embed/avatars/3.png",
      title: "Welcome aboard!",
      subtitle: "new_member, you're member #128 of The Crew",
      accentColor: 0x5865f2,
      textColor: 0xffffff,
      font: "default",
    },
    { "Cache-Control": "public, max-age=86400, immutable" },
  );
}
