import { Resend } from 'resend';
import { InvoiceData, generateVisionaryInvoicePdf } from './invoice.js';

export interface DualEmailResult {
  studentEmailId?: string;
  teamEmailId?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatInrDisplay(amount: number): string {
  return `₹${amount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Generates the Visionary Women(TM) PDF invoice and sends two emails via Resend:
 * 1) Confirmation + branded PDF invoice to the student
 * 2) Student details + same PDF invoice to the Visionary Women team member
 */
export async function sendPaymentInvoiceEmails(
  invoice: InvoiceData
): Promise<DualEmailResult> {
  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    throw new Error('RESEND_API_KEY is not configured in environment variables.');
  }

  const fromEmail =
    process.env.RESEND_FROM_EMAIL || 'Visionary Women <onboarding@resend.dev>';
  const teamEmail =
    process.env.TEAM_NOTIFICATION_EMAIL || 'vw.sessions@gmail.com';

  const resend = new Resend(resendApiKey);
  const pdfBuffer = await generateVisionaryInvoicePdf(invoice);
  const pdfFilename = `Visionary_Women_Receipt_${invoice.paymentId}.pdf`;
  const amountText = formatInrDisplay(invoice.amountInr);

  const studentHtml = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; color: #1e293b;">
      <div style="background-color: #1E3A5F; padding: 24px 28px; border-bottom: 4px solid #B8860B;">
        <h1 style="margin: 0; color: #ffffff; font-size: 20px;">Visionary Women&trade;</h1>
        <p style="margin: 4px 0 0; color: #cbd5e1; font-size: 13px;">We Rise by Lifting Others</p>
      </div>
      <div style="padding: 28px;">
        <p style="margin-top: 0; font-size: 15px;">Dear <strong>${escapeHtml(invoice.studentName)}</strong>,</p>
        <p style="font-size: 14px; line-height: 1.6; color: #334155;">
          Thank you! Your payment for <strong>${escapeHtml(invoice.courseTitle)}</strong> has been successfully received. Your official <strong>Visionary Women&trade;</strong> payment receipt is attached to this email.
        </p>
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0; background: #f8fafc; border-radius: 8px; overflow: hidden;">
          <tr>
            <td style="padding: 10px 14px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Program / Course</td>
            <td style="padding: 10px 14px; font-size: 13px; font-weight: 600; border-bottom: 1px solid #e2e8f0;">${escapeHtml(invoice.courseTitle)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Amount Paid</td>
            <td style="padding: 10px 14px; font-size: 14px; font-weight: 700; color: #15803d; border-bottom: 1px solid #e2e8f0;">${amountText}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Payment ID</td>
            <td style="padding: 10px 14px; font-size: 13px; font-family: monospace; border-bottom: 1px solid #e2e8f0;">${escapeHtml(invoice.paymentId)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; font-size: 13px; color: #64748b;">Date &amp; Time</td>
            <td style="padding: 10px 14px; font-size: 13px;">${escapeHtml(invoice.issuedAtIST)}</td>
          </tr>
        </table>
        <p style="font-size: 13px; color: #334155; background: #f8fafc; border-left: 3px solid #B8860B; padding: 10px 12px; border-radius: 4px; line-height: 1.55;">
          <strong>Need a Tax Invoice?</strong> If you require a formal tax invoice, kindly email us at <a href="mailto:visionarywomen1809@gmail.com" style="color: #1E3A5F; font-weight: 600;">visionarywomen1809@gmail.com</a> with your payment ID and billing/GST details.
        </p>
        <p style="font-size: 13px; color: #475569; line-height: 1.6;">
          Our team will reach out shortly with your session link and batch onboarding details. For any help, reply to this email or WhatsApp us at <strong>+91-9408967987</strong>.
        </p>
        <p style="margin-bottom: 0; font-size: 14px; font-weight: 600; color: #1E3A5F;">
          Warm regards,<br/>Team Visionary Women&trade;
        </p>
      </div>
    </div>
  `;

  const teamHtml = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; color: #1e293b;">
      <div style="background-color: #1E3A5F; padding: 20px 24px; border-bottom: 4px solid #B8860B;">
        <h2 style="margin: 0; color: #ffffff; font-size: 18px;">New Student Payment Received</h2>
        <p style="margin: 4px 0 0; color: #fde68a; font-size: 13px;">${escapeHtml(invoice.courseTitle)} &bull; ${amountText}</p>
      </div>
      <div style="padding: 24px;">
        <p style="margin-top: 0; font-size: 14px; color: #334155;">
          A student has completed payment on the Visionary Women website. Their details and official PDF receipt are below and attached.
        </p>
        <table style="width: 100%; border-collapse: collapse; margin: 16px 0; background: #f8fafc;">
          <tr>
            <td style="padding: 9px 12px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Student Name</td>
            <td style="padding: 9px 12px; font-size: 13px; font-weight: 600; border-bottom: 1px solid #e2e8f0;">${escapeHtml(invoice.studentName)}</td>
          </tr>
          <tr>
            <td style="padding: 9px 12px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Email</td>
            <td style="padding: 9px 12px; font-size: 13px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(invoice.studentEmail)}</td>
          </tr>
          <tr>
            <td style="padding: 9px 12px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Phone / WhatsApp</td>
            <td style="padding: 9px 12px; font-size: 13px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(invoice.studentPhone)}</td>
          </tr>
          <tr>
            <td style="padding: 9px 12px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Address &amp; Country</td>
            <td style="padding: 9px 12px; font-size: 13px; border-bottom: 1px solid #e2e8f0;">${escapeHtml([invoice.studentAddress, invoice.cityState, invoice.pinCode ? `PIN/ZIP ${invoice.pinCode}` : '', invoice.country].filter(Boolean).join(', ') || '-')}</td>
          </tr>
          <tr>
            <td style="padding: 9px 12px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Qualification / Organization</td>
            <td style="padding: 9px 12px; font-size: 13px; border-bottom: 1px solid #e2e8f0;">${escapeHtml([invoice.qualification, invoice.organization].filter(Boolean).join(' | ') || '-')}</td>
          </tr>
          ${invoice.gstin ? `<tr>
            <td style="padding: 9px 12px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">GSTIN</td>
            <td style="padding: 9px 12px; font-size: 13px; font-family: monospace; font-weight: 600; border-bottom: 1px solid #e2e8f0;">${escapeHtml(invoice.gstin)}</td>
          </tr>` : ''}
          <tr>
            <td style="padding: 9px 12px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Course / Tier</td>
            <td style="padding: 9px 12px; font-size: 13px; font-weight: 600; border-bottom: 1px solid #e2e8f0;">${escapeHtml(invoice.courseTitle)}${invoice.tierLabel ? ` (${escapeHtml(invoice.tierLabel)})` : ''}</td>
          </tr>
          <tr>
            <td style="padding: 9px 12px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Amount Paid</td>
            <td style="padding: 9px 12px; font-size: 14px; font-weight: 700; color: #15803d; border-bottom: 1px solid #e2e8f0;">${amountText}</td>
          </tr>
          <tr>
            <td style="padding: 9px 12px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Razorpay Payment ID</td>
            <td style="padding: 9px 12px; font-size: 13px; font-family: monospace; border-bottom: 1px solid #e2e8f0;">${escapeHtml(invoice.paymentId)}</td>
          </tr>
          <tr>
            <td style="padding: 9px 12px; font-size: 13px; color: #64748b;">Razorpay Order ID</td>
            <td style="padding: 9px 12px; font-size: 13px; font-family: monospace;">${escapeHtml(invoice.orderId)}</td>
          </tr>
        </table>
      </div>
    </div>
  `;

  const [studentRes, teamRes] = await Promise.all([
    resend.emails.send(
      {
        from: fromEmail,
        to: [invoice.studentEmail],
        subject: `Payment Confirmed & Receipt — ${invoice.courseTitle} | Visionary Women`,
        html: studentHtml,
        attachments: [{ filename: pdfFilename, content: pdfBuffer }],
      },
      { idempotencyKey: `vw-student-${invoice.paymentId}` }
    ),
    resend.emails.send(
      {
        from: fromEmail,
        to: [teamEmail],
        replyTo: invoice.studentEmail,
        subject: `[Payment Received] ${invoice.studentName} — ${invoice.courseTitle} (${amountText})`,
        html: teamHtml,
        attachments: [{ filename: pdfFilename, content: pdfBuffer }],
      },
      { idempotencyKey: `vw-team-${invoice.paymentId}` }
    ),
  ]);

  if (studentRes.error) {
    throw new Error(`Student email failed: ${studentRes.error.message}`);
  }
  if (teamRes.error) {
    throw new Error(`Team email failed: ${teamRes.error.message}`);
  }

  return {
    studentEmailId: studentRes.data?.id,
    teamEmailId: teamRes.data?.id,
  };
}
