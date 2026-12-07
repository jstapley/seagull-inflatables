import { Resend } from 'resend'
import { NextRequest } from 'next/server'

function getResend(): Resend | null {
  const key = process.env.RESEND_API_KEY
  if (!key) {
    console.warn('[contact] RESEND_API_KEY not set — email disabled')
    return null
  }
  return new Resend(key)
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const { name, email, phone, vessel, service, message } = body as Record<string, string>

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return Response.json({ error: 'Name, email, and message are required' }, { status: 400 })
  }

  const resend = getResend()
  if (resend) {
    await resend.emails.send({
      from: 'Seagull Inflatables <noreply@seagullinflatables.com>',
      to: 'info@seagullinflatables.com',
      replyTo: email.trim(),
      subject: `New Contact Form Message from ${name.trim()}`,
      html: `
        <!DOCTYPE html>
        <html>
          <body style="margin:0;padding:0;background:#f4f7fb;font-family:Arial,Helvetica,sans-serif;">
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7fb;padding:32px 16px;">
              <tr><td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;">
                  <tr>
                    <td style="background:#1a3366;padding:28px 32px;">
                      <h1 style="margin:0;color:#ffffff;font-size:20px;font-weight:700;">Seagull Inflatables</h1>
                      <p style="margin:4px 0 0;color:rgba(255,255,255,0.6);font-size:13px;">New Contact Form Message</p>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:32px;">
                      <table cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;margin-bottom:24px;">
                        ${[
                          ['Name', name.trim()],
                          ['Email', email.trim()],
                          phone ? ['Phone', phone.trim()] : null,
                          vessel ? ['Vessel', vessel.trim()] : null,
                          service ? ['Service', service.trim()] : null,
                        ].filter(Boolean).map(([label, value]) => `
                          <tr>
                            <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;color:#6b7280;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;width:120px;">${label}</td>
                            <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;color:#111827;font-size:14px;">${value}</td>
                          </tr>
                        `).join('')}
                      </table>
                      <div style="background:#f9fafb;border-left:4px solid #1a3366;border-radius:4px;padding:16px 20px;">
                        <p style="margin:0 0 6px;color:#6b7280;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;">Message</p>
                        <p style="margin:0;color:#111827;font-size:15px;line-height:1.6;">${message.trim().replace(/\n/g, '<br/>')}</p>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style="background:#f9fafb;padding:16px 32px;border-top:1px solid #e5e7eb;">
                      <p style="margin:0;color:#9ca3af;font-size:12px;text-align:center;">
                        Reply directly to this email to respond to ${name.trim()}.
                      </p>
                    </td>
                  </tr>
                </table>
              </td></tr>
            </table>
          </body>
        </html>
      `,
    })
  }

  return Response.json({ ok: true }, { status: 200 })
}
