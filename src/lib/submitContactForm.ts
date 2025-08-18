export async function submitContactForm(data: Record<string, any>) {
  
  if (typeof data.website === "string" && data.website.trim() !== "") {
    return { ok: true }; 
  }

  try {
    const res = await fetch("/.netlify/functions/send-telegram", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) throw new Error(await res.text());
    return { ok: true };
  } catch (err: any) {
    return { ok: false, error: err?.message || "Не удалось отправить сообщение." };
  }
}