export interface WhatsappCountryCode {
  code: string;
  label: string;
  format: string;
}

export const WHATSAPP_COUNTRY_CODES: WhatsappCountryCode[] = [
  { code: '+91', label: 'IN +91', format: '98765 43210' },
  { code: '+1', label: 'US/CA +1', format: '(555) 234-5678' },
  { code: '+44', label: 'UK +44', format: '7700 900123' },
  { code: '+971', label: 'UAE +971', format: '50 123 4567' },
  { code: '+65', label: 'SG +65', format: '8123 4567' },
  { code: '+61', label: 'AU +61', format: '412 345 678' },
  { code: '+49', label: 'DE +49', format: '151 23456789' },
  { code: '+33', label: 'FR +33', format: '6 12 34 56 78' },
  { code: '+31', label: 'NL +31', format: '6 12345678' },
  { code: '+41', label: 'CH +41', format: '79 123 45 67' },
  { code: '+966', label: 'SA +966', format: '50 123 4567' },
  { code: '+974', label: 'QA +974', format: '5512 3456' },
  { code: '+965', label: 'KW +965', format: '5012 3456' },
  { code: '+968', label: 'OM +968', format: '9212 3456' },
  { code: '+973', label: 'BH +973', format: '3612 3456' },
  { code: '+60', label: 'MY +60', format: '12-345 6789' },
  { code: '+81', label: 'JP +81', format: '90-1234-5678' },
  { code: '+64', label: 'NZ +64', format: '21 123 4567' },
  { code: '+353', label: 'IE +353', format: '87 123 4567' },
  { code: '+27', label: 'ZA +27', format: '82 123 4567' },
  { code: '+852', label: 'HK +852', format: '9123 4567' },
  { code: '+39', label: 'IT +39', format: '320 123 4567' },
  { code: '+34', label: 'ES +34', format: '612 34 56 78' },
  { code: '+46', label: 'SE +46', format: '70 123 45 67' },
  { code: '+47', label: 'NO +47', format: '412 34 567' },
  { code: '+45', label: 'DK +45', format: '20 12 34 56' },
  { code: '+358', label: 'FI +358', format: '40 123 4567' },
  { code: '+32', label: 'BE +32', format: '470 12 34 56' },
  { code: '+43', label: 'AT +43', format: '664 1234567' },
  { code: '+48', label: 'PL +48', format: '501 234 567' },
  { code: '+351', label: 'PT +351', format: '912 345 678' },
  { code: '+972', label: 'IL +972', format: '50-123-4567' },
  { code: '+82', label: 'KR +82', format: '10-1234-5678' },
  { code: '+66', label: 'TH +66', format: '81 234 5678' },
  { code: '+62', label: 'ID +62', format: '812-3456-7890' },
  { code: '+63', label: 'PH +63', format: '917 123 4567' },
  { code: '+84', label: 'VN +84', format: '91 234 56 78' },
  { code: '+880', label: 'BD +880', format: '1712-345678' },
  { code: '+94', label: 'LK +94', format: '71 234 5678' },
  { code: '+977', label: 'NP +977', format: '984-1234567' },
  { code: '+254', label: 'KE +254', format: '712 345678' },
  { code: '+234', label: 'NG +234', format: '803 123 4567' },
  { code: '+55', label: 'BR +55', format: '(11) 91234-5678' },
  { code: '+52', label: 'MX +52', format: '55 1234 5678' },
];

export const COUNTRIES = [
  'India',
  'United States',
  'United Kingdom',
  'United Arab Emirates',
  'Singapore',
  'Australia',
  'Canada',
  'Germany',
  'France',
  'Netherlands',
  'Switzerland',
  'Saudi Arabia',
  'Qatar',
  'Malaysia',
  'New Zealand',
  'Ireland',
  'Japan',
  'Other',
];

export function getWhatsappPlaceholder(code: string): string {
  return (
    WHATSAPP_COUNTRY_CODES.find((c) => c.code === code)?.format ||
    'Enter WhatsApp number'
  );
}
