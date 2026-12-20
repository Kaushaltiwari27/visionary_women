import type { VercelRequest, VercelResponse } from '@vercel/node';
import { isValidSkillBridgeCode } from './_lib/razorpay.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const code = String((req.body as { code?: string } | undefined)?.code || '').trim();
  if (!code) {
    return res.status(400).json({
      valid: false,
      error: 'Please enter your SkillBridge membership code.',
    });
  }

  const valid = isValidSkillBridgeCode(code);
  if (!valid) {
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
