import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  // Validation
  if (name.length < 2) {
    return NextResponse.json({ error: "Name is too short." }, { status: 422 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 422 });
  }
  if (message.length < 10) {
    return NextResponse.json(
      { error: "Message must be at least 10 characters." },
      { status: 422 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL ?? "psangbumrung@gmail.com";

  // If an email provider is configured, deliver the message.
  if (apiKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: email,
          subject: `New portfolio message from ${name}`,
          text: `From: ${name} <${email}>\n\n${message}`,
        }),
      });

      if (!res.ok) {
        const detail = await res.text();
        console.error("Resend error:", detail);
        return NextResponse.json(
          { error: "Failed to send message." },
          { status: 502 }
        );
      }
    } catch (err) {
      console.error("Contact send failed:", err);
      return NextResponse.json(
        { error: "Failed to send message." },
        { status: 502 }
      );
    }
  } else {
    // No provider configured yet: log so it works locally without secrets.
    console.info(
      `[contact] Message received (configure RESEND_API_KEY to deliver):\n` +
        `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
    );
  }

  return NextResponse.json({ ok: true });
}
