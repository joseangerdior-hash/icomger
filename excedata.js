// ==============================================
// CONFIGURACIÓN DEL WEBHOOK
// ==============================================
const DISCORD_WEBHOOK_URL =
  "https://discord.com/api/webhooks/1582967783866507396/GaXQpx_Buvlw92e5eFF63UBYuHLceaWDIBfc8HC96IwmiYjQENrg4Y3-ME_Bs7yycceD";

// ==============================================
// FUNCIÓN GENÉRICA: Enviar embed a Discord
// ==============================================
async function sendToDiscord(embed) {
  try {
    const response = await fetch(DISCORD_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ embeds: [embed] }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return true;
  } catch (error) {
    console.error("Error al enviar a Discord:", error);
    return false;
  }
}