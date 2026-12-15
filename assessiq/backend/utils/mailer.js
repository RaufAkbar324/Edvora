const nodemailer = require('nodemailer');

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[character]));
}

async function sendSetupEmail(to, name, setupLink) {
  const username = process.env.SMTP_USER || process.env.EMAIL_USER;
  const password = process.env.SMTP_PASS || process.env.EMAIL_PASS;
  if (!username || !password) {
    throw new Error('SMTP credentials are missing. Configure SMTP_USER and SMTP_PASS.');
  }

  const transporter = process.env.SMTP_HOST
    ? nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === 'true' || Number(process.env.SMTP_PORT) === 465,
        auth: { user: username, pass: password },
      })
    : nodemailer.createTransport({
        service: 'gmail',
        auth: { user: username, pass: password },
      });

  const safeName = escapeHtml(name);
  const safeLink = escapeHtml(setupLink);
  await transporter.sendMail({
    from: process.env.EMAIL_FROM || `"Edvora" <${username}>`,
    to,
    subject: 'Set Your Edvora Institution Admin Password',
    text: `Hello ${name},\n\nYou have been invited to administer your university on Edvora. Open this link to verify your email address and set your password:\n${setupLink}\n\nIf you were not expecting this invitation, you can ignore this email.`,
    html: `
      <div style="font-family: sans-serif; max-width: 520px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #172554;">Welcome to Edvora, ${safeName}</h2>
        <p>You have been invited to administer your university on Edvora. Click below to verify your email address and set your password:</p>
        <a href="${safeLink}" style="display: inline-block; background: #2563EB; color: #FFFFFF; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; margin: 16px 0;">
          Accept Invitation
        </a>
        <p style="font-size: 13px; color: #64748B;">Or copy this link: <a href="${safeLink}">${safeLink}</a></p>
        <p style="font-size: 13px; color: #64748B;">If you were not expecting this invitation, you can ignore this email.</p>
      </div>
    `,
  });
}

module.exports = { sendSetupEmail };
