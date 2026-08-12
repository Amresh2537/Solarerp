import nodemailer from "nodemailer";

export const runtime = "nodejs";

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character]);
}

export async function POST(request) {
  try {
    const { name, email, phone, company } = await request.json();

    if (![name, email, phone].every((field) => typeof field === "string" && field.trim())) {
      return Response.json({ error: "Please complete your name, email, and phone number." }, { status: 400 });
    }

    const hostEmail = process.env.EMAIL_USER;
    const appPassword = process.env.EMAIL_APP_PASSWORD;
    if (!hostEmail || !appPassword) {
      console.error("Missing email configuration. Add EMAIL_USER and EMAIL_APP_PASSWORD to .env.local.");
      return Response.json({ error: "Email service is not configured yet." }, { status: 503 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: hostEmail, pass: appPassword },
    });
    const safe = { name: escapeHtml(name), email: escapeHtml(email), phone: escapeHtml(phone), company: escapeHtml(company || "Not provided") };
    await transporter.sendMail({
      from: `SolarFlow Demo Form <${hostEmail}>`,
      to: hostEmail,
      replyTo: email.trim(),
      subject: `New demo request from ${name.trim()}`,
      text: `New SolarFlow demo request\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nCompany: ${company || "Not provided"}`,
      html: `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#082354"><div style="padding:24px;background:#082354;color:white"><strong style="font-size:20px">SolarFlow</strong><p style="margin:8px 0 0;color:#bbd3ff">New free-demo request</p></div><div style="padding:24px;border:1px solid #e2e8f0"><p><strong>Name:</strong> ${safe.name}</p><p><strong>Email:</strong> <a href="mailto:${safe.email}">${safe.email}</a></p><p><strong>Phone:</strong> <a href="tel:${safe.phone}">${safe.phone}</a></p><p><strong>Company:</strong> ${safe.company}</p></div></div>`,
    });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Demo email failed:", error);
    return Response.json({ error: "We could not send your request. Please try again." }, { status: 500 });
  }
}
