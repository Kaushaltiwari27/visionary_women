import Razorpay from 'razorpay';
import crypto from 'crypto';

export type RazorpayAccount = 'default' | 'skillbridge';

export function getRazorpayCredentials(account: RazorpayAccount = 'default'): {
  keyId: string;
  keySecret: string;
} {
  if (account === 'skillbridge') {
    const sbKeyId = process.env.SKILLBRIDGE_RAZORPAY_KEY_ID;
    const sbKeySecret = process.env.SKILLBRIDGE_RAZORPAY_KEY_SECRET;
    if (!sbKeyId || !sbKeySecret) {
      throw new Error('SKILLBRIDGE_RAZORPAY_KEY_ID or SKILLBRIDGE_RAZORPAY_KEY_SECRET is missing.');
    }
    return { keyId: sbKeyId, keySecret: sbKeySecret };
  }

  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    throw new Error('RAZORPAY_KEY_ID or RAZORPAY_KEY_SECRET is missing.');
  }

  return { keyId, keySecret };
}

export function getRazorpayClient(account: RazorpayAccount = 'default'): Razorpay {
  const { keyId, keySecret } = getRazorpayCredentials(account);

  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });
}

export function verifyRazorpayCheckoutSignature(
  orderId: string,
  paymentId: string,
  signature: string,
  account: RazorpayAccount = 'default'
): boolean {
  let keySecret: string;
  try {
    keySecret = getRazorpayCredentials(account).keySecret;
  } catch {
    return false;
  }

  const expected = crypto
    .createHmac('sha256', keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  const signatureBuf = Buffer.from(signature, 'utf8');
  if (expectedBuf.length !== signatureBuf.length) return false;

  return crypto.timingSafeEqual(expectedBuf, signatureBuf);
}

export function verifyRazorpayWebhookSignature(
  rawBody: string,
  signature: string
): boolean {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!webhookSecret) return false;

  const expected = crypto
    .createHmac('sha256', webhookSecret)
    .update(rawBody)
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  const signatureBuf = Buffer.from(signature, 'utf8');
  if (expectedBuf.length !== signatureBuf.length) return false;

  return crypto.timingSafeEqual(expectedBuf, signatureBuf);
}

export function formatISTDateTime(date = new Date()): string {
  return (
    new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(date) + ' IST'
  );
}

function isValidPromoCode(
  code: string | undefined,
  envValue: string | undefined,
  defaultCode: string
): boolean {
  const normalized = (code || '').trim().toUpperCase();
  if (!normalized) return false;

  const allowedCodes = (envValue || defaultCode)
    .split(',')
    .map((c) => c.trim().toUpperCase())
    .filter(Boolean);

  return allowedCodes.includes(normalized);
}

export function isValidSkillBridgeCode(code: string | undefined): boolean {
  return isValidPromoCode(code, process.env.SKILLBRIDGE_PROMO_CODES, 'SB50');
}

export function isValidWingCode(code: string | undefined): boolean {
  return isValidPromoCode(code, process.env.WING_PROMO_CODES, 'WM25');
}

export function getPrimarySkillBridgeCode(): string {
  const raw = process.env.SKILLBRIDGE_PROMO_CODES || 'SB50';
  return raw.split(',')[0]?.trim().toUpperCase() || 'SB50';
}

export function buildInvoiceNumber(
  paymentId: string,
  prefix = 'VW',
  suffixLength = prefix === 'SB' ? 3 : 6
): string {
  const now = new Date();
  const ym = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
  })
    .format(now)
    .replace('-', '');
  const suffix = paymentId.replace(/^pay_/, '').slice(-suffixLength).toUpperCase();
  return `${prefix}-${ym}-${suffix}`;
}
