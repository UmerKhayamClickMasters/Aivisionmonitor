import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  company: z.string().trim().optional().default(''),
  phone: z.string().trim().optional().default(''),
  topic: z.enum(['demo', 'pricing', 'general', 'partner']),
  message: z.string().trim().min(20).max(8000),
});

const topicLabels: Record<z.infer<typeof contactSchema>['topic'], string> = {
  demo: 'Book a product demo',
  pricing: 'Pricing & packaging',
  general: 'General question',
  partner: 'Partnership / integration',
};

function getEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = contactSchema.parse(body);

    const smtpHost = getEnv('SMTP_HOST');
    const smtpPort = Number(getEnv('SMTP_PORT'));
    const smtpMail = getEnv('SMTP_MAIL');
    const smtpPassword = getEnv('SMTP_PASSWORD');
    const aliasName = getEnv('ALIAS_NAME');
    const aliasEmail = getEnv('ALIAS_EMAIL');
    const receiverEmail = getEnv('RECEIVER_EMAIL');

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: false,
      auth: {
        user: smtpMail,
        pass: smtpPassword,
      },
    });

    const subject = `[AI Vision Monitor] ${topicLabels[data.topic]} - ${data.name}`;
    const textBody = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Company: ${data.company || '-'}`,
      `Phone: ${data.phone || '-'}`,
      `Topic: ${topicLabels[data.topic]}`,
      '',
      'Message:',
      data.message,
    ].join('\n');

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
        <h2 style="margin: 0 0 12px;">New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Company:</strong> ${data.company || '-'}</p>
        <p><strong>Phone:</strong> ${data.phone || '-'}</p>
        <p><strong>Topic:</strong> ${topicLabels[data.topic]}</p>
        <hr style="margin: 16px 0;" />
        <p style="white-space: pre-wrap;"><strong>Message:</strong><br />${data.message}</p>
      </div>
    `;

    await transporter.sendMail({
      from: `"${aliasName}" <${aliasEmail}>`,
      to: receiverEmail,
      replyTo: data.email,
      subject,
      text: textBody,
      html: htmlBody,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { ok: false, error: 'Invalid form data.', details: error.flatten() },
        { status: 400 },
      );
    }

    console.error('[contact-email-error]', error);
    return NextResponse.json(
      { ok: false, error: 'Unable to send message right now. Please try again shortly.' },
      { status: 500 },
    );
  }
}
