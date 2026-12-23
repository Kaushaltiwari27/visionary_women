import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  buildInvoiceNumber,
  formatISTDateTime,
  getRazorpayClient,
  verifyRazorpayCheckoutSignature,
} from './_lib/razorpay.js';
import { sendPaymentInvoiceEmails } from './_lib/mailer.js';

interface VerifyPaymentBody {
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  razorpay_signature?: string;
  studentName?: string;
  studentEmail?: string;
  studentPhone?: string;
  studentAddress?: string;
  pinCode?: string;
  cityState?: string;
  country?: string;
  gstin?: string;
  qualification?: string;
  organization?: string;
  courseTitle?: string;
  tierLabel?: string;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = (req.body || {}) as VerifyPaymentBody;
    const orderId = (body.razorpay_order_id || '').trim();
    const paymentId = (body.razorpay_payment_id || '').trim();
    const signature = (body.razorpay_signature || '').trim();

    if (!orderId || !paymentId || !signature) {
      return res.status(400).json({ error: 'Missing Razorpay payment fields.' });
    }

    const isValid = verifyRazorpayCheckoutSignature(orderId, paymentId, signature);
    if (!isValid) {
      return res.status(400).json({ error: 'Invalid payment signature.' });
    }

    const razorpay = getRazorpayClient();
    const payment = await razorpay.payments.fetch(paymentId);
    const notes = (payment.notes || {}) as Record<string, string>;

    const amountInr = Number(payment.amount || 0) / 100;
    const invoiceNumber = buildInvoiceNumber(paymentId);
    const issuedAtIST = formatISTDateTime();

    const studentName = (body.studentName || notes.studentName || 'Student').trim();
    const studentEmail = (
      body.studentEmail ||
      notes.studentEmail ||
      payment.email ||
      ''
    ).trim();
    const studentPhone = (
      body.studentPhone ||
      notes.studentPhone ||
      String(payment.contact || '')
    ).trim();
    const studentAddress = (
      body.studentAddress ||
      notes.studentAddress ||
      ''
    ).trim();
    const pinCode = (body.pinCode || notes.pinCode || '').trim();
    const cityState = (body.cityState || notes.cityState || '').trim();
    const country = (body.country || notes.country || '').trim();
    const gstin = (body.gstin || notes.gstin || '').trim().toUpperCase();
    const qualification = (body.qualification || notes.qualification || '').trim();
    const organization = (body.organization || notes.organization || '').trim();
    const courseTitle = (
      body.courseTitle ||
      notes.courseTitle ||
      'Visionary Women Course'
    ).trim();
    const tierLabel = (body.tierLabel || notes.tierLabel || '').trim();

    if (!studentEmail) {
      return res.status(400).json({
        error: 'Student email is missing; cannot dispatch invoice.',
      });
    }

    const emailResult = await sendPaymentInvoiceEmails({
      invoiceNumber,
      issuedAtIST,
      paymentId,
      orderId,
      studentName,
      studentEmail,
      studentPhone,
      studentAddress,
      pinCode,
      cityState,
      country,
      gstin,
      qualification,
      organization,
      courseTitle,
      tierLabel,
      amountInr,
    });

    // Optional: also log to Google Sheets if configured
    const sheetsUrl =
      process.env.GOOGLE_SHEETS_URL || process.env.VITE_GOOGLE_SHEETS_URL;
    if (sheetsUrl && !sheetsUrl.includes('YOUR_SCRIPT_ID')) {
      try {
        await fetch(sheetsUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            formType: 'professional',
            fullName: studentName,
            email: studentEmail,
            phone: studentPhone,
            qualification: [qualification, organization].filter(Boolean).join(' | ') || 'Course Enrollment',
            community: `${courseTitle}${tierLabel ? ` (${tierLabel})` : ''}`,
            message: `PAID INR ${amountInr} | Payment ID: ${paymentId} | Address: ${[studentAddress, cityState, pinCode ? `PIN ${pinCode}` : ''].filter(Boolean).join(', ')}`,
          }),
        });
      } catch (sheetErr) {
        console.warn('Google Sheets log skipped:', sheetErr);
      }
    }

    return res.status(200).json({
      success: true,
      invoiceNumber,
      paymentId,
      orderId,
      amountInr,
      emailResult,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Payment verification failed.';
    console.error('verify-payment error:', message);
    return res.status(500).json({ error: message });
  }
}
