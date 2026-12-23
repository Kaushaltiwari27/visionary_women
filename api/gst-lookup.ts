import type { VercelRequest, VercelResponse } from '@vercel/node';

const GST_STATE_CODES: Record<string, string> = {
  '01': 'Jammu & Kashmir',
  '02': 'Himachal Pradesh',
  '03': 'Punjab',
  '04': 'Chandigarh',
  '05': 'Uttarakhand',
  '06': 'Haryana',
  '07': 'Delhi',
  '08': 'Rajasthan',
  '09': 'Uttar Pradesh',
  '10': 'Bihar',
  '11': 'Sikkim',
  '12': 'Arunachal Pradesh',
  '13': 'Nagaland',
  '14': 'Manipur',
  '15': 'Mizoram',
  '16': 'Tripura',
  '17': 'Meghalaya',
  '18': 'Assam',
  '19': 'West Bengal',
  '20': 'Jharkhand',
  '21': 'Odisha',
  '22': 'Chhattisgarh',
  '23': 'Madhya Pradesh',
  '24': 'Gujarat',
  '26': 'Dadra & Nagar Haveli and Daman & Diu',
  '27': 'Maharashtra',
  '29': 'Karnataka',
  '30': 'Goa',
  '31': 'Lakshadweep',
  '32': 'Kerala',
  '33': 'Tamil Nadu',
  '34': 'Puducherry',
  '35': 'Andaman & Nicobar Islands',
  '36': 'Telangana',
  '37': 'Andhra Pradesh',
  '38': 'Ladakh',
};

const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const rawGstin = String((req.body as { gstin?: string } | undefined)?.gstin || '')
    .trim()
    .toUpperCase();

  if (!GSTIN_REGEX.test(rawGstin)) {
    return res.status(400).json({
      valid: false,
      error: 'Invalid GSTIN format. Please enter a valid 15-character GSTIN (e.g. 24ABCDE1234F1Z5).',
    });
  }

  const stateCode = rawGstin.slice(0, 2);
  const stateName = GST_STATE_CODES[stateCode] || '';

  const apiKey = (
    process.env.GST_LOOKUP_API_KEY ||
    process.env.GSTIN_API_KEY ||
    process.env.GST_API_KEY ||
    process.env.VITE_GST_LOOKUP_API_KEY ||
    ''
  ).trim();
  const customUrl = (process.env.GST_LOOKUP_API_URL || '').trim();
  let upstreamStatus: number | undefined;

  if (apiKey || customUrl) {
    try {
      const targetUrl = customUrl
        ? customUrl.replace('{gstin}', rawGstin).replace('{key}', apiKey)
        : `https://sheet.gstincheck.co.in/check/${encodeURIComponent(apiKey)}/${encodeURIComponent(rawGstin)}`;

      const upstream = await fetch(targetUrl, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'User-Agent': 'VisionaryWomen/1.0',
        },
      });
      upstreamStatus = upstream.status;
      if (upstream.ok) {
        const json = (await upstream.json()) as {
          flag?: boolean;
          message?: string;
          data?: {
            lgnm?: string;
            tradeNam?: string;
            sts?: string;
            pradr?: {
              adr?: string;
              addr?: {
                flno?: string;
                bno?: string;
                bnm?: string;
                st?: string;
                loc?: string;
                dst?: string;
                stcd?: string;
                pncd?: string;
              };
            };
          };
        };

        if (json?.flag && json.data) {
          const d = json.data;
          const addrObj = d.pradr?.addr;
          const city = (addrObj?.dst || addrObj?.loc || '').trim();
          const st = (addrObj?.stcd || stateName).trim();
          const cityState = [city, st].filter(Boolean).join(', ');
          const pinCode = (addrObj?.pncd || '').trim();
          const rawAdr = (d.pradr?.adr || '').trim();
          const streetParts = [addrObj?.flno, addrObj?.bno, addrObj?.bnm, addrObj?.st, addrObj?.loc]
            .map((s) => (s || '').trim())
            .filter((s) => Boolean(s) && s !== '0');
          const streetAddress = rawAdr || streetParts.join(', ');
          const firmName = (d.tradeNam || d.lgnm || '').trim();

          return res.status(200).json({
            valid: true,
            autoFetched: true,
            gstin: rawGstin,
            firmName,
            address: streetAddress,
            cityState,
            pinCode,
            stateName: st,
            status: d.sts || 'Active',
          });
        }
      }
    } catch (err) {
      console.warn('GST lookup upstream error:', err);
    }
  }

  return res.status(200).json({
    valid: true,
    autoFetched: false,
    hasKey: Boolean(apiKey),
    upstreamStatus,
    gstin: rawGstin,
    stateName,
    cityState: stateName || '',
    message: stateName
      ? `GSTIN format verified (${stateName}). Please enter or review your Firm Name & Address below.`
      : 'GSTIN format verified. Please enter your Firm Name & Address below.',
  });
}
