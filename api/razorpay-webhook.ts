import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  buildInvoiceNumber,
  formatISTDateTime,
  verifyRazorpayWebhookSignature,
} from './_lib/razorpay.js';
import { sendPaymentInvoiceEmails } from './_lib/mailer.js';

export const config = {
  api: {
    bodyParser: false,
  },
};

async function readRawBody(req: VercelRequest): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

/**
 * Razorpay Webhook safety net (`payment.captured`).
 * Ensures both Student & Team Member receive the Visionary Women(TM) PDF invoice
 * even if the user closes the browser immediately after paying.
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const rawBody = await readRawBody(req);
    const signature = String(req.headers['x-razorpay-signature'] || '');

    if (!signature || !verifyRazorpayWebhookSignature(rawBody, signature)) {
      return res.status(401).json({ error: 'Invalid webhook signature' });
    }

    const event = JSON.parse(rawBody);
    if (event.event !== 'payment.captured') {
      return res.status(200).json({ received: true, ignored: event.event });
    }

    const payment = event.payload?.payment?.entity;
    if (!payment?.id) {
      return res.status(400).json({ error: 'Missing payment entity' });
    }

    const notes = (payment.notes || {}) as Record<string, string>;
    const studentEmail = (notes.studentEmail || payment.email || '').trim();
    if (!studentEmail) {
      return res.status(200).json({
        received: true,
        skipped: 'No student email found on payment',
      });
    }

    const paymentId = String(payment.id);
    const orderId = String(payment.order_id || '-');
    const amountInr = Number(payment.amount || 0) / 100;

    await sendPaymentInvoiceEmails({
      invoiceNumber: buildInvoiceNumber(paymentId),
      issuedAtIST: formatISTDateTime(),
      paymentId,
      orderId,
      studentName: (notes.studentName || 'Student').trim(),
      studentEmail,
      studentPhone: (notes.studentPhone || String(payment.contact || '')).trim(),
      studentAddress: (notes.studentAddress || '').trim(),
      pinCode: (notes.pinCode || '').trim(),
      cityState: (notes.cityState || '').trim(),
      country: (notes.country || '').trim(),
      gstin: (notes.gstin || '').trim(),
      qualification: (notes.qualification || '').trim(),
      organization: (notes.organization || '').trim(),
      courseTitle: (notes.courseTitle || 'Visionary Women Course').trim(),
      tierLabel: (notes.tierLabel || '').trim(),
      amountInr,
    });

    return res.status(200).json({ received: true, processed: paymentId });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Webhook processing failed.';
    console.error('razorpay-webhook error:', message);
    return res.status(500).json({ error: message });
  }
}
