import { Resend } from 'resend'

const FROM_ADDRESS = 'noreply@seagullinflatables.com'
const FROM_NAME    = 'Seagull Inflatables'

function getResend(): Resend | null {
  const key = process.env.RESEND_API_KEY
  if (!key) {
    console.warn('[email] RESEND_API_KEY is not set — email sending disabled')
    return null
  }
  return new Resend(key)
}

export interface SendNoteEmailOptions {
  to: string
  contactName: string
  serviceTypeLabel: string
  note: string
  status: string
}

export async function sendNoteEmail(opts: SendNoteEmailOptions): Promise<void> {
  const resend = getResend()
  if (!resend) return

  const { to, contactName, serviceTypeLabel, note, status } = opts

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body style="margin:0;padding:0;background:#f4f7fb;font-family:Arial,Helvetica,sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7fb;padding:32px 16px;">
          <tr>
            <td align="center">
              <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;">
                <!-- Header -->
                <tr>
                  <td style="background:#1a3366;padding:28px 32px;">
                    <h1 style="margin:0;color:#ffffff;font-size:20px;font-weight:700;letter-spacing:-0.3px;">
                      Seagull Inflatables
                    </h1>
                    <p style="margin:4px 0 0;color:rgba(255,255,255,0.6);font-size:13px;">Service Request Update</p>
                  </td>
                </tr>
                <!-- Body -->
                <tr>
                  <td style="padding:32px;">
                    <p style="margin:0 0 16px;color:#374151;font-size:15px;">Hi ${contactName},</p>
                    <p style="margin:0 0 24px;color:#374151;font-size:15px;line-height:1.6;">
                      We have an update on your <strong>${serviceTypeLabel}</strong> service request.
                    </p>

                    <!-- Status badge -->
                    <table cellpadding="0" cellspacing="0" style="margin-bottom:24px;">
                      <tr>
                        <td style="background:#f0f4ff;border-radius:6px;padding:8px 16px;">
                          <span style="color:#1a3366;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;">
                            Status: ${status}
                          </span>
                        </td>
                      </tr>
                    </table>

                    <!-- Note box -->
                    <div style="background:#f9fafb;border-left:4px solid #1a3366;border-radius:4px;padding:16px 20px;margin-bottom:24px;">
                      <p style="margin:0 0 6px;color:#6b7280;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;">Note from our team</p>
                      <p style="margin:0;color:#111827;font-size:15px;line-height:1.6;">${note}</p>
                    </div>

                    <p style="margin:0 0 8px;color:#6b7280;font-size:14px;line-height:1.6;">
                      If you have any questions, please reply to this email or call us at
                      <a href="tel:+12684606326" style="color:#1a3366;font-weight:600;">+1 (268) 460-6326</a>.
                    </p>
                    <p style="margin:0;color:#374151;font-size:14px;">— The Seagull Inflatables Team</p>
                  </td>
                </tr>
                <!-- Footer -->
                <tr>
                  <td style="background:#f9fafb;padding:16px 32px;border-top:1px solid #e5e7eb;">
                    <p style="margin:0;color:#9ca3af;font-size:12px;text-align:center;">
                      Seagull Inflatables · Cobbs Cross Main Road, Falmouth, Antigua
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `

  try {
    await resend.emails.send({
      from:    `${FROM_NAME} <${FROM_ADDRESS}>`,
      to,
      subject: `Service Request Update — ${serviceTypeLabel}`,
      html,
    })
  } catch (err) {
    console.error('[email] Failed to send note email:', err)
  }
}
