import type { VercelRequest, VercelResponse } from '@vercel/node';
import {
  getRazorpayClient,
  isValidSkillBridgeCode,
  isValidWingCode,
} from './_lib/razorpay.js';

interface CreateOrderBody {
  courseId?: string;
  courseTitle?: string;
  tierId?: string;
  tierLabel?: string;
  skillbridgeCode?: string;
  promoCode?: string;
  amountInr?: number;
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
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = (req.body || {}) as CreateOrderBody;
    const studentName = (body.studentName || '').trim();
    const studentEmail = (body.studentEmail || '').trim();
    const studentPhone = (body.studentPhone || '').trim();
    const studentAddress = (body.studentAddress || '').trim();
    const pinCode = (body.pinCode || '').trim();
    const cityState = (body.cityState || '').trim();
    const country = (body.country || '').trim();
    const gstin = (body.gstin || '').trim().toUpperCase();
    const courseTitle = (body.courseTitle || '').trim();
    const courseId = (body.courseId || 'course').trim();
    const tierId = (body.tierId || '').trim().toLowerCase();
    const tierLabel = (body.tierLabel || 'Standard').trim();
    const promoCode = (body.promoCode || body.skillbridgeCode || '').trim();
    const qualification = (body.qualification || '').trim();
    const organization = (body.organization || '').trim();
    const amountInr = Number(body.amountInr);

    if (
      (tierId === 'skillbridge' || tierLabel.toLowerCase().includes('skillbridge')) &&
      !isValidSkillBridgeCode(promoCode)
    ) {
      return res.status(403).json({
        error: 'Valid SkillBridge promo code is required for the 50% OFF fee.',
      });
    }

    if (
      (tierId === 'wing' || tierLabel.toLowerCase().includes('wing')) &&
      !isValidWingCode(promoCode)
    ) {
      return res.status(403).json({
        error: 'Valid Wing Member promo code is required for the 25% OFF fee.',
      });
    }

    if (!studentName || !studentEmail || !studentPhone || !courseTitle) {
      return res.status(400).json({
        error: 'Student name, email, phone, and course are required.',
      });
    }

    if (!Number.isFinite(amountInr) || amountInr <= 0) {
      return res.status(400).json({ error: 'Invalid payment amount.' });
    }

    const razorpay = getRazorpayClient();
    const amountPaise = Math.round(amountInr * 100);
    const receipt = `vw_${Date.now()}`.slice(0, 40);

    const cleanNote = (val: string, maxLen: number) =>
      val
        .replace(/[\u2013\u2014\u00B7]/g, '-')
        .replace(/[^\x20-\x7E]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, maxLen);

    const order = await razorpay.orders.create({
      amount: amountPaise,
      currency: 'INR',
      receipt,
      notes: {
        courseId: cleanNote(courseId, 120),
        courseTitle: cleanNote(courseTitle, 200),
        tierLabel: cleanNote(tierLabel, 100),
        studentName: cleanNote(studentName, 150),
        studentEmail: cleanNote(studentEmail, 150),
        studentPhone: cleanNote(studentPhone, 40),
        studentAddress: cleanNote(studentAddress, 200),
        pinCode: cleanNote(pinCode, 20),
        cityState: cleanNote(cityState, 120),
        country: cleanNote(country, 80),
        gstin: cleanNote(gstin, 20),
        qualification: cleanNote(qualification, 120),
        organization: cleanNote(organization, 120),
      },
    });

    return res.status(200).json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (err: unknown) {
    const rzpErr = err as { error?: { description?: string; code?: string }; message?: string };
    const message =
      rzpErr?.error?.description ||
      rzpErr?.message ||
      (err instanceof Error ? err.message : 'Unable to create Razorpay order.');
    console.error('create-order error:', JSON.stringify(err));
    return res.status(500).json({ error: message });
  }
}
