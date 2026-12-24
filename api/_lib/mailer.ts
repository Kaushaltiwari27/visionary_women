import { Resend } from 'resend';
import {
  InvoiceData,
  SkillBridgeInvoiceData,
  generateSkillBridgeInvoicePdf,
  generateVisionaryInvoicePdf,
} from './invoice.js';

export interface DualEmailResult {
  studentEmailId?: string;
  teamEmailId?: string;
}

export interface EnquiryEmailData {
  formType: 'business' | 'professional';
  submissionId?: string;
  submittedAtIST: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  gstin?: string;
  address?: string;
  company?: string;
  service?: string;
  qualification?: string;
  expertise?: string;
  message?: string;
}

export interface EnquiryEmailResult {
  userEmailId?: string;
  teamEmailId?: string;
}

function getResendConfig() {
  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    throw new Error('RESEND_API_KEY is not configured in environment variables.');
  }

  const fromEmail =
    process.env.RESEND_FROM_EMAIL || 'Visionary Women <onboarding@resend.dev>';
  const teamEmail =
    process.env.TEAM_NOTIFICATION_EMAIL || 'vw.sessions@gmail.com';

  return {
    resend: new Resend(resendApiKey),
    fromEmail,
    teamEmail,
  };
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
  const { resend, fromEmail, teamEmail } = getResendConfig();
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

function buildTableRow(label: string, value: string, isLast = false): string {
  const borderStyle = isLast ? '' : 'border-bottom: 1px solid #e2e8f0;';
  return `
    <tr>
      <td style="padding: 10px 14px; font-size: 13px; color: #64748b; ${borderStyle} vertical-align: top; width: 38%;">${escapeHtml(label)}</td>
      <td style="padding: 10px 14px; font-size: 13px; font-weight: 600; color: #1e293b; ${borderStyle} vertical-align: top;">${escapeHtml(value)}</td>
    </tr>
  `;
}

function renderSummaryRows(rows: Array<[string, string | undefined]>): string {
  const filtered = rows.filter(([, value]) => Boolean(value && value.trim()));
  return filtered
    .map(([label, value], index) =>
      buildTableRow(label, value!.trim(), index === filtered.length - 1)
    )
    .join('');
}

/**
 * Sends two emails via Resend when a website enquiry/network form is submitted:
 * 1) Confirmation email to the submitter ("Thank you for submitting, our team will contact you soon")
 * 2) Notification email with full form details to the Visionary Women team
 */
export async function sendEnquiryEmails(
  enquiry: EnquiryEmailData
): Promise<EnquiryEmailResult> {
  const { resend, fromEmail, teamEmail } = getResendConfig();

  const isBusiness = enquiry.formType === 'business';
  const formTitle = isBusiness ? 'Business Enquiry' : 'Professional Network Application';
  const primaryInterestLabel = isBusiness ? 'Service Required' : 'Community / Program';
  const primaryInterestValue = isBusiness ? enquiry.service : enquiry.expertise;

  const userSummaryRows = renderSummaryRows([
    ['Reference ID', enquiry.submissionId],
    ['Form Type', formTitle],
    [primaryInterestLabel, primaryInterestValue],
    ['Company / Firm', enquiry.company],
    ['Submitted At', enquiry.submittedAtIST],
  ]);

  const userHtml = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; color: #1e293b;">
      <div style="background-color: #1E3A5F; padding: 24px 28px; border-bottom: 4px solid #B8860B;">
        <h1 style="margin: 0; color: #ffffff; font-size: 20px;">Visionary Women&trade;</h1>
        <p style="margin: 4px 0 0; color: #cbd5e1; font-size: 13px;">We Rise by Lifting Others</p>
      </div>
      <div style="padding: 28px;">
        <p style="margin-top: 0; font-size: 15px;">Dear <strong>${escapeHtml(enquiry.name)}</strong>,</p>
        <p style="font-size: 14px; line-height: 1.6; color: #334155;">
          Thank you for submitting the <strong>${escapeHtml(formTitle)}</strong> form on <strong>Visionary Women&trade;</strong>. We have received your details and our team will contact you soon.
        </p>
        ${
          userSummaryRows
            ? `<table style="width: 100%; border-collapse: collapse; margin: 20px 0; background: #f8fafc; border-radius: 8px; overflow: hidden;">
                ${userSummaryRows}
              </table>`
            : ''
        }
        <p style="font-size: 13px; color: #475569; line-height: 1.6;">
          If you have any urgent questions or additional details to share, simply reply to this email, write to us at <a href="mailto:visionarywomen1809@gmail.com" style="color: #1E3A5F; font-weight: 600;">visionarywomen1809@gmail.com</a>, or WhatsApp us at <strong>+91-9408967987</strong>.
        </p>
        <p style="margin-bottom: 0; font-size: 14px; font-weight: 600; color: #1E3A5F;">
          Warm regards,<br/>Team Visionary Women&trade;
        </p>
      </div>
    </div>
  `;

  const teamDetailsRows = renderSummaryRows([
    ['Submission ID', enquiry.submissionId],
    ['Form Type', formTitle],
    ['Full Name', enquiry.name],
    ['Email Address', enquiry.email],
    ['WhatsApp / Phone', enquiry.phone],
    ['Country', enquiry.country],
    ['Company / Firm', enquiry.company],
    ['GSTIN', enquiry.gstin],
    ['Address', enquiry.address],
    ['Qualification', isBusiness ? undefined : enquiry.qualification],
    [primaryInterestLabel, primaryInterestValue],
    ['Message', enquiry.message],
    ['Submitted At', enquiry.submittedAtIST],
  ]);

  const teamHtml = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; color: #1e293b;">
      <div style="background-color: #1E3A5F; padding: 20px 24px; border-bottom: 4px solid #B8860B;">
        <h2 style="margin: 0; color: #ffffff; font-size: 18px;">New ${escapeHtml(formTitle)}</h2>
        <p style="margin: 4px 0 0; color: #fde68a; font-size: 13px;">${escapeHtml(enquiry.name)}${primaryInterestValue ? ` &bull; ${escapeHtml(primaryInterestValue)}` : ''}</p>
      </div>
      <div style="padding: 24px;">
        <p style="margin-top: 0; font-size: 14px; color: #334155;">
          <strong>${escapeHtml(enquiry.name)}</strong> has submitted the <strong>${escapeHtml(formTitle)}</strong> form on the Visionary Women website. Full details are below:
        </p>
        <table style="width: 100%; border-collapse: collapse; margin: 16px 0; background: #f8fafc;">
          ${teamDetailsRows}
        </table>
      </div>
    </div>
  `;

  const userSubject = isBusiness
    ? 'Thank You for Your Business Enquiry | Visionary Women'
    : 'Thank You for Submitting Your Application | Visionary Women';

  const teamSubject = isBusiness
    ? `[Business Enquiry] ${enquiry.name}${enquiry.service ? ` — ${enquiry.service}` : ''}`
    : `[Network Application] ${enquiry.name}${enquiry.expertise ? ` — ${enquiry.expertise}` : ''}`;

  const [userRes, teamRes] = await Promise.all([
    resend.emails.send({
      from: fromEmail,
      to: [enquiry.email],
      subject: userSubject,
      html: userHtml,
    }),
    resend.emails.send({
      from: fromEmail,
      to: [teamEmail],
      replyTo: enquiry.email,
      subject: teamSubject,
      html: teamHtml,
    }),
  ]);

  if (userRes.error) {
    throw new Error(`User confirmation email failed: ${userRes.error.message}`);
  }
  if (teamRes.error) {
    throw new Error(`Team notification email failed: ${teamRes.error.message}`);
  }

  return {
    userEmailId: userRes.data?.id,
    teamEmailId: teamRes.data?.id,
  };
}

/**
 * Generates the SkillBridge Membership Tax Invoice PDF and sends two emails via Resend:
 * 1) Welcome & thank-you email with the SB50 promo code + PDF invoice to the member
 * 2) Member details + same PDF invoice to the Visionary Women team
 */
export async function sendSkillBridgeInvoiceEmails(
  invoice: SkillBridgeInvoiceData
): Promise<DualEmailResult> {
  const { resend, fromEmail } = getResendConfig();
  const skillBridgeTeamEmail =
    process.env.SKILLBRIDGE_NOTIFICATION_EMAIL || 'visionarywomen1809@gmail.com';
  const pdfBuffer = await generateSkillBridgeInvoicePdf(invoice);
  const pdfFilename = `SkillBridge_Receipt_${invoice.paymentId}.pdf`;

  const totalInr = Number(invoice.amountInr) || 2360;
  const taxableValue = Math.round((totalInr / 1.18) * 100) / 100;
  const gstAmount = Math.round((totalInr - taxableValue) * 100) / 100;

  const baseText = formatInrDisplay(taxableValue);
  const gstText = formatInrDisplay(gstAmount);
  const amountText = formatInrDisplay(totalInr);

  const memberHtml = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; color: #1e293b;">
      <div style="background-color: #172D55; padding: 24px 28px; border-bottom: 4px solid #D9A62E;">
        <h1 style="margin: 0; color: #ffffff; font-size: 20px;">SkillBridge Membership</h1>
        <p style="margin: 4px 0 0; color: #fde68a; font-size: 13px;">Marvwings Consultant Pvt. Ltd. &bull; Valid till March 2027</p>
      </div>
      <div style="padding: 28px;">
        <p style="margin-top: 0; font-size: 15px;">Dear <strong>${escapeHtml(invoice.studentName)}</strong>,</p>
        <p style="font-size: 14px; line-height: 1.6; color: #334155;">
          Thank you for enrolling and becoming a member of <strong>SkillBridge</strong>! Your annual membership (valid till <strong>March 2027</strong>) is now active, and your official Payment Receipt is attached to this email.
        </p>

        <div style="margin: 20px 0; padding: 18px; background: linear-gradient(135deg, #fef9e7, #fef3c7); border: 2px dashed #D9A62E; border-radius: 10px; text-align: center;">
          <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #9A6B0C;">Your Exclusive 50% OFF Promo Code</div>
          <div style="margin: 6px 0; font-size: 26px; font-weight: 800; letter-spacing: 2px; color: #172D55; font-family: monospace;">${escapeHtml(invoice.promoCode)}</div>
          <div style="font-size: 12.5px; color: #475569;">Use code <strong>${escapeHtml(invoice.promoCode)}</strong> during course checkout to unlock <strong>50% OFF</strong> on eligible courses plus 30-day session recordings.</div>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin: 20px 0; background: #f8fafc; border-radius: 8px; overflow: hidden;">
          <tr>
            <td style="padding: 10px 14px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Membership Fee (Base)</td>
            <td style="padding: 10px 14px; font-size: 13px; border-bottom: 1px solid #e2e8f0;">${baseText}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">GST (18% Included)</td>
            <td style="padding: 10px 14px; font-size: 13px; border-bottom: 1px solid #e2e8f0;">${gstText}</td>
          </tr>
          <tr>
            <td style="padding: 10px 14px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Total Paid</td>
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

        <p style="font-size: 13px; color: #475569; line-height: 1.6;">
          For any assistance with your membership or receipt, email us at <a href="mailto:visionarywomen1809@gmail.com" style="color: #172D55; font-weight: 600;">visionarywomen1809@gmail.com</a> or WhatsApp us at <strong>+91-9408967987</strong>.
        </p>
        <p style="margin-bottom: 0; font-size: 14px; font-weight: 600; color: #172D55;">
          Welcome aboard!<br/>Team SkillBridge &mdash; Marvwings Consultant Pvt. Ltd.
        </p>
      </div>
    </div>
  `;

  const teamHtml = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; color: #1e293b;">
      <div style="background-color: #172D55; padding: 20px 24px; border-bottom: 4px solid #D9A62E;">
        <h2 style="margin: 0; color: #ffffff; font-size: 18px;">New SkillBridge Membership Enrolled</h2>
        <p style="margin: 4px 0 0; color: #fde68a; font-size: 13px;">${escapeHtml(invoice.studentName)} &bull; ${amountText} (incl. 18% GST) &bull; Code: ${escapeHtml(invoice.promoCode)}</p>
      </div>
      <div style="padding: 24px;">
        <p style="margin-top: 0; font-size: 14px; color: #334155;">
          A new member has enrolled in <strong>SkillBridge Membership</strong>. Their details and official Payment Receipt PDF are below and attached.
        </p>
        <table style="width: 100%; border-collapse: collapse; margin: 16px 0; background: #f8fafc;">
          <tr>
            <td style="padding: 9px 12px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Member Name</td>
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
            <td style="padding: 9px 12px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Buyer GSTIN</td>
            <td style="padding: 9px 12px; font-size: 13px; font-family: monospace; font-weight: 600; border-bottom: 1px solid #e2e8f0;">${escapeHtml(invoice.gstin)}</td>
          </tr>` : ''}
          <tr>
            <td style="padding: 9px 12px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Issued Promo Code</td>
            <td style="padding: 9px 12px; font-size: 13px; font-family: monospace; font-weight: 700; color: #172D55; border-bottom: 1px solid #e2e8f0;">${escapeHtml(invoice.promoCode)}</td>
          </tr>
          <tr>
            <td style="padding: 9px 12px; font-size: 13px; color: #64748b; border-bottom: 1px solid #e2e8f0;">Amount Paid (incl. 18% GST)</td>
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

  const [memberRes, teamRes] = await Promise.all([
    resend.emails.send(
      {
        from: fromEmail,
        to: [invoice.studentEmail],
        replyTo: skillBridgeTeamEmail,
        subject: `Welcome to SkillBridge! Membership Confirmed & Receipt (Code: ${invoice.promoCode})`,
        html: memberHtml,
        attachments: [{ filename: pdfFilename, content: pdfBuffer }],
      },
      { idempotencyKey: `sb-member-${invoice.paymentId}` }
    ),
    resend.emails.send(
      {
        from: fromEmail,
        to: [skillBridgeTeamEmail],
        replyTo: invoice.studentEmail,
        subject: `[SkillBridge Membership] ${invoice.studentName} — ${amountText} (Code: ${invoice.promoCode})`,
        html: teamHtml,
        attachments: [{ filename: pdfFilename, content: pdfBuffer }],
      },
      { idempotencyKey: `sb-team-${invoice.paymentId}` }
    ),
  ]);

  if (memberRes.error) {
    throw new Error(`Member email failed: ${memberRes.error.message}`);
  }
  if (teamRes.error) {
    throw new Error(`Team email failed: ${teamRes.error.message}`);
  }

  return {
    studentEmailId: memberRes.data?.id,
    teamEmailId: teamRes.data?.id,
  };
}
