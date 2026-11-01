import nodemailer from "nodemailer";
import validator from "validator";
import escapeHtml from "escape-html";

export async function POST(req: Request) {
  const { name, email, message } = await req.json().catch(() => ({}));
  if (typeof name !== "string" || typeof message !== "string" || typeof email !== "string" || !validator.isEmail(email)) {
    return Response.json({ message: "Dados inválidos" }, { status: 400 });
  }
  if (name.length > 100 || message.length > 2000) {
    return Response.json({ message: "Dados inválidos" }, { status: 400 });
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // a mensagem chega para mim, não para o visitante
      replyTo: email,
      subject: `Contato do portfolio: ${name.trim().slice(0, 100)}`,
      html: `<p><strong>Nome:</strong> ${escapeHtml(name.trim())}</p>
<p><strong>E-mail:</strong> ${escapeHtml(email.trim())}</p>
<p>${escapeHtml(message.trim()).replace(/\n/g, "<br>")}</p>`,
    });
    return Response.json({ message: "ok" });
  } catch (err) {
    console.error("Erro ao enviar e-mail:", err instanceof Error ? err.message : err);
    return Response.json({ message: "Falha ao enviar" }, { status: 500 });
  }
}
