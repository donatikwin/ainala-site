import "dotenv/config";

export async function handler(event) {
  try {
    const { name, email, phone, projectType, message } = JSON.parse(event.body);

    const TELEGRAM_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
    const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

    const text = `
🚀 <b>Новая заявка с сайта</b>\n
👤 <b>Имя:</b> ${name}\n
📧 <b>Email:</b> ${email}\n
📞 <b>Телефон:</b> ${phone || "—"}\n
💡 <b>Тип проекта:</b> ${projectType || "—"}\n
💬 <b>Сообщение:</b> ${message}
`;

    await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text,
        parse_mode: "HTML",
      }),
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
}
