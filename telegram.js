export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  try {
    const token = process.env.TG_BOT_TOKEN;
    const chatId = process.env.TG_CHAT_ID;

    if (!token || !chatId) {
      return res
        .status(500)
        .json({ ok: false, error: "Missing TG_BOT_TOKEN or TG_CHAT_ID" });
    }

    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;

    const fan = (body?.fan || "").toString().trim();
    const model = (body?.model || "").toString().trim();
    const prize = (body?.prize || "").toString().trim();
    const datetime = (body?.datetime || "").toString().trim();
    const note = (body?.note || "").toString().trim();

    const text =
`🎡 RUEDA - RESULTADO
👤 Fan: ${fan || "—"}
💃 Modelo: ${model || "—"}
🏆 Premio: ${prize || "—"}
🕒 ${datetime || "—"}${note ? `\n📝 ${note}` : ""}`;

    const url = `https://api.telegram.org/bot${token}/sendMessage`;

    const tgRes = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text })
    });

    const tgJson = await tgRes.json();

    if (!tgJson.ok) {
      return res.status(500).json({ ok: false, telegram: tgJson });
    }

    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(500).json({ ok: false, error: String(e) });
  }
}
