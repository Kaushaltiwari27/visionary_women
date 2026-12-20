import type { VercelRequest, VercelResponse } from '@vercel/node';
import { isValidSkillBridgeCode, isValidWingCode } from './_lib/razorpay.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = (req.body || {}) as { code?: string; offerType?: string };
  const code = String(body.code || '').trim();
  const offerType = String(body.offerType || 'skillbridge').trim().toLowerCase();

  if (!code) {
    return res.status(400).json({
      valid: false,
      error:
        offerType === 'wing'
          ? 'Please enter your Wing Member code (e.g. WM25).'
          : 'Please enter your SkillBridge membership code (e.g. SB50).',
    });
  }

  if (offerType === 'wing') {
    if (!isValidWingCode(code)) {
      return res.status(400).json({
        valid: false,
        error: 'Invalid Wing Member code. Please check your code or choose Standard Enrollment.',
      });
    }
    return res.status(200).json({
      valid: true,
      message: 'Wing Member verified! 25% OFF applied.',
    });
  }

  if (!isValidSkillBridgeCode(code)) {
    return res.status(400).json({
      valid: false,
      error: 'Invalid SkillBridge code. Please check your code or choose Standard Enrollment.',
    });
  }

  return res.status(200).json({
    valid: true,
    message: 'SkillBridge membership verified! 50% OFF applied.',
  });
}
