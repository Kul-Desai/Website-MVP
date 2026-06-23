import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact";

export async function POST(request: Request) {
  const payload = (await request.json().catch(() => null)) as unknown;
  const parsed = contactSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Please check the form and try again." },
      { status: 400 },
    );
  }

  if (parsed.data.company) {
    return NextResponse.json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? "info@goodideasolar.com";

  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        error: "Email delivery is not configured yet. Please email us directly at info@goodideasolar.com.",
      },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const { name, email, propertyLocation, approximateAcreage, message } = parsed.data;

  try {
    await resend.emails.send({
      from: "Good Idea Solar <onboarding@resend.dev>",
      to,
      replyTo: email,
      subject: `Website contact from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Property Location: ${propertyLocation}`,
        `Approximate Acreage: ${approximateAcreage}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Email delivery failed. Please email us directly at info@goodideasolar.com.",
      },
      { status: 500 },
    );
  }
}
