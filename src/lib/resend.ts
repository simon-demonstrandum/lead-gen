import { Resend } from 'resend'
import { APP_CONFIG } from './config'

export const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendOtpEmail({ to, code }: { to: string; code: string }) {
  const appName = APP_CONFIG.name
  const from = process.env.EMAIL_FROM || 'noreply@example.com'

  await resend.emails.send({
    from,
    to,
    subject: `Your verification code — ${appName}`,
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:32px 24px">
        <h2 style="margin:0 0 8px;color:#1B3654;font-size:22px">Verify your email</h2>
        <p style="margin:0 0 24px;color:#64748B;font-size:15px">
          Enter this code to continue your application. It expires in ${APP_CONFIG.otp.expiryMinutes} minutes.
        </p>
        <div style="background:#f1f5f9;border-radius:12px;padding:24px 32px;text-align:center;margin-bottom:24px;letter-spacing:10px">
          <span style="font-size:38px;font-weight:700;color:#1B3654;font-family:monospace">${code}</span>
        </div>
        <p style="margin:0;color:#94a3b8;font-size:13px">
          If you didn't request this, you can safely ignore this email.
        </p>
      </div>
    `,
  })
}

export async function sendErasureConfirmationEmail({ to }: { to: string }) {
  const appName = APP_CONFIG.name
  const from = process.env.EMAIL_FROM || 'noreply@example.com'

  await resend.emails.send({
    from,
    to,
    subject: `We've received your data removal request — ${appName}`,
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:32px 24px">
        <h2 style="margin:0 0 8px;color:#1B3654;font-size:22px">Data removal request received</h2>
        <p style="margin:0 0 16px;color:#64748B;font-size:15px">
          We have received your request to remove your personal data from our records.
          We aim to process all requests within <strong style="color:#1B3654">30 days</strong>.
        </p>
        <p style="margin:0 0 16px;color:#64748B;font-size:15px">
          Where your data has been shared with third-party partners, we will notify them of your
          request in line with our obligations under UK GDPR Article 19.
        </p>
        <p style="margin:0 0 16px;color:#64748B;font-size:15px">
          You will receive a further email once your data has been removed. If you have any questions,
          please reply to this email or contact us at <a href="mailto:${from}" style="color:#0D9488">${from}</a>.
        </p>
        <p style="margin:24px 0 0;color:#94a3b8;font-size:13px">
          You also have the right to lodge a complaint with the Information Commissioner's Office (ICO) at
          <a href="https://ico.org.uk" style="color:#94a3b8">ico.org.uk</a>.
        </p>
      </div>
    `,
  })
}

export async function sendResumeOtpEmail({ to, code }: { to: string; code: string }) {
  const appName = APP_CONFIG.name
  const from = process.env.EMAIL_FROM || 'noreply@example.com'

  await resend.emails.send({
    from,
    to,
    subject: `Resume your application — ${appName}`,
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:32px 24px">
        <h2 style="margin:0 0 8px;color:#1B3654;font-size:22px">Resume your application</h2>
        <p style="margin:0 0 24px;color:#64748B;font-size:15px">
          We already have details on file for this email address. Enter the code below to resume your existing application.
        </p>
        <div style="background:#f1f5f9;border-radius:12px;padding:24px 32px;text-align:center;margin-bottom:24px;letter-spacing:10px">
          <span style="font-size:38px;font-weight:700;color:#1B3654;font-family:monospace">${code}</span>
        </div>
        <p style="margin:0;color:#94a3b8;font-size:13px">
          This code expires in ${APP_CONFIG.otp.expiryMinutes} minutes.
        </p>
      </div>
    `,
  })
}
