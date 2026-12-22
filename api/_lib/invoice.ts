import fs from 'node:fs';
import path from 'node:path';
import { PDFDocument, StandardFonts, rgb, PDFFont } from 'pdf-lib';

export interface InvoiceData {
  invoiceNumber: string;
  issuedAtIST: string;
  paymentId: string;
  orderId: string;
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  studentAddress?: string;
  pinCode?: string;
  cityState?: string;
  qualification?: string;
  organization?: string;
  courseTitle: string;
  tierLabel?: string;
  amountInr: number;
}

function formatInr(amount: number): string {
  return `INR ${amount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function safeText(value: string | undefined, fallback = '-'): string {
  if (!value) return fallback;
  return (
    value
      .replace(/[\u2013\u2014\u00B7]/g, '-')
      .replace(/[^\x20-\x7E\xA0-\xFF]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim() || fallback
  );
}

function wrapText(text: string, maxWidth: number, font: PDFFont, size: number): string[] {
  const words = safeText(text).split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(test, size) <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : ['-'];
}

function loadLogoPng(): Buffer | null {
  const candidates = [
    path.resolve(process.cwd(), 'public/assets/vw-logo-tm.png'),
    path.resolve(process.cwd(), 'public/assets/vw-logo.png'),
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) {
      return fs.readFileSync(p);
    }
  }
  return null;
}

/**
 * Generates an executive, branded Visionary Women(TM) PDF invoice as a Buffer.
 */
export async function generateVisionaryInvoicePdf(data: InvoiceData): Promise<Buffer> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]); // A4
  const { width, height } = page.getSize();

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  // Brand Palette
  const navy = rgb(23 / 255, 45 / 255, 85 / 255); // #172D55
  const gold = rgb(217 / 255, 166 / 255, 46 / 255); // #D9A62E
  const goldText = rgb(154 / 255, 107 / 255, 12 / 255); // #9A6B0C
  const darkText = rgb(23 / 255, 32 / 255, 51 / 255); // #172033
  const mutedText = rgb(95 / 255, 102 / 255, 115 / 255); // #5F6673
  const surfaceBg = rgb(247 / 255, 247 / 255, 244 / 255); // #F7F7F4
  const borderGray = rgb(229 / 255, 229 / 255, 224 / 255); // #E5E5E0
  const greenBg = rgb(220 / 255, 252 / 255, 231 / 255);
  const greenText = rgb(21 / 255, 128 / 255, 61 / 255);
  const white = rgb(1, 1, 1);

  const margin = 44;
  const contentWidth = width - margin * 2;

  // Top Dual Brand Accent Bars
  page.drawRectangle({ x: 0, y: height - 6, width, height: 6, color: navy });
  page.drawRectangle({ x: 0, y: height - 9, width, height: 3, color: gold });

  // Header Section (Clean White Background with Real Logo)
  const headerTop = height - 34;
  const logoBytes = loadLogoPng();
  let brandTextX = margin;

  if (logoBytes) {
    try {
      const logoImg = await pdfDoc.embedPng(logoBytes);
      const logoSize = 54;
      page.drawImage(logoImg, {
        x: margin,
        y: headerTop - logoSize,
        width: logoSize,
        height: logoSize,
      });
      brandTextX = margin + logoSize + 14;
    } catch {
      brandTextX = margin;
    }
  }

  // Brand Title & Contact Details (Left)
  page.drawText('VISIONARY WOMEN', {
    x: brandTextX,
    y: headerTop - 16,
    size: 16.5,
    font: fontBold,
    color: navy,
  });
  page.drawText('We Rise by Lifting Others  |  Women-Led CA, Tax & Upskilling Firm', {
    x: brandTextX,
    y: headerTop - 31,
    size: 8.5,
    font: fontBold,
    color: goldText,
  });
  page.drawText('408-415, Homeland City, Piplod, Surat - 395007  |  Pune, Maharashtra', {
    x: brandTextX,
    y: headerTop - 45,
    size: 8,
    font: fontRegular,
    color: mutedText,
  });
  page.drawText('+91-9408967987  |  vw.sessions@gmail.com  |  visionarywomen.in', {
    x: brandTextX,
    y: headerTop - 57,
    size: 8,
    font: fontRegular,
    color: mutedText,
  });

  // Right Side: INVOICE Title + PAID Badge + Invoice Meta
  const invoiceLabel = 'INVOICE';
  const invoiceLabelW = fontBold.widthOfTextAtSize(invoiceLabel, 22);
  page.drawText(invoiceLabel, {
    x: width - margin - invoiceLabelW,
    y: headerTop - 18,
    size: 22,
    font: fontBold,
    color: navy,
  });

  const badgeW = 54;
  const badgeH = 18;
  page.drawRectangle({
    x: width - margin - badgeW,
    y: headerTop - 42,
    width: badgeW,
    height: badgeH,
    color: greenBg,
  });
  const paidW = fontBold.widthOfTextAtSize('PAID', 9);
  page.drawText('PAID', {
    x: width - margin - badgeW / 2 - paidW / 2,
    y: headerTop - 36,
    size: 9,
    font: fontBold,
    color: greenText,
  });

  const invNoText = safeText(data.invoiceNumber);
  const invNoW = fontBold.widthOfTextAtSize(invNoText, 9);
  page.drawText(invNoText, {
    x: width - margin - invNoW,
    y: headerTop - 57,
    size: 9,
    font: fontBold,
    color: darkText,
  });

  // Divider below Header
  let cursorY = headerTop - 76;
  page.drawLine({
    start: { x: margin, y: cursorY },
    end: { x: width - margin, y: cursorY },
    thickness: 1.2,
    color: borderGray,
  });

  // Two-Column Info Cards (Billed To & Payment Details)
  cursorY -= 22;
  const colGap = 18;
  const leftColW = contentWidth * 0.52;
  const rightColW = contentWidth - leftColW - colGap;
  const rightColX = margin + leftColW + colGap;

  // Compute wrapped lines for address & profile
  const cityPin = [data.cityState, data.pinCode ? `PIN ${data.pinCode}` : '']
    .filter(Boolean)
    .join(' - ');
  const fullAddress = [data.studentAddress, cityPin].filter(Boolean).join(', ');
  const addressLines = fullAddress
    ? wrapText(fullAddress, leftColW - 24, fontRegular, 8.8)
    : [];
  const profileLine = [data.qualification, data.organization].filter(Boolean).join(' | ');
  const profileLines = profileLine
    ? wrapText(profileLine, leftColW - 24, fontRegular, 8.8)
    : [];

  const cardH = Math.max(124, 86 + addressLines.length * 13 + profileLines.length * 13);

  // Left Card: BILLED TO
  page.drawRectangle({
    x: margin,
    y: cursorY - cardH,
    width: leftColW,
    height: cardH,
    color: surfaceBg,
    borderColor: borderGray,
    borderWidth: 1,
  });
  page.drawRectangle({
    x: margin,
    y: cursorY - 3,
    width: leftColW,
    height: 3,
    color: navy,
  });

  let leftY = cursorY - 20;
  page.drawText('BILLED TO (STUDENT)', {
    x: margin + 12,
    y: leftY,
    size: 8,
    font: fontBold,
    color: goldText,
  });
  leftY -= 16;
  page.drawText(safeText(data.studentName), {
    x: margin + 12,
    y: leftY,
    size: 11.5,
    font: fontBold,
    color: darkText,
  });
  leftY -= 15;
  page.drawText(`Email: ${safeText(data.studentEmail)}`, {
    x: margin + 12,
    y: leftY,
    size: 8.8,
    font: fontRegular,
    color: mutedText,
  });
  leftY -= 13;
  page.drawText(`Phone: ${safeText(data.studentPhone)}`, {
    x: margin + 12,
    y: leftY,
    size: 8.8,
    font: fontRegular,
    color: mutedText,
  });
  for (const line of addressLines) {
    leftY -= 13;
    page.drawText(line, {
      x: margin + 12,
      y: leftY,
      size: 8.8,
      font: fontRegular,
      color: mutedText,
    });
  }
  for (const line of profileLines) {
    leftY -= 13;
    page.drawText(line, {
      x: margin + 12,
      y: leftY,
      size: 8.5,
      font: fontBold,
      color: navy,
    });
  }

  // Right Card: PAYMENT DETAILS
  page.drawRectangle({
    x: rightColX,
    y: cursorY - cardH,
    width: rightColW,
    height: cardH,
    color: surfaceBg,
    borderColor: borderGray,
    borderWidth: 1,
  });
  page.drawRectangle({
    x: rightColX,
    y: cursorY - 3,
    width: rightColW,
    height: 3,
    color: gold,
  });

  let rightY = cursorY - 20;
  page.drawText('PAYMENT SUMMARY', {
    x: rightColX + 12,
    y: rightY,
    size: 8,
    font: fontBold,
    color: goldText,
  });

  const metaRows: [string, string][] = [
    ['Issued On:', safeText(data.issuedAtIST)],
    ['Payment ID:', safeText(data.paymentId)],
    ['Order ID:', safeText(data.orderId)],
    ['Gateway:', 'Razorpay (Verified)'],
    ['Currency:', 'INR (Indian Rupee)'],
  ];

  rightY -= 18;
  for (const [label, val] of metaRows) {
    page.drawText(label, {
      x: rightColX + 12,
      y: rightY,
      size: 8.5,
      font: fontBold,
      color: mutedText,
    });
    page.drawText(val.slice(0, 28), {
      x: rightColX + 74,
      y: rightY,
      size: 8.5,
      font: fontRegular,
      color: darkText,
    });
    rightY -= 16;
  }

  // Line-Item Table
  cursorY = cursorY - cardH - 28;
  const tableHeaderH = 30;
  page.drawRectangle({
    x: margin,
    y: cursorY - tableHeaderH,
    width: contentWidth,
    height: tableHeaderH,
    color: navy,
  });

  page.drawText('COURSE / PROGRAM DESCRIPTION', {
    x: margin + 14,
    y: cursorY - 19,
    size: 8.8,
    font: fontBold,
    color: white,
  });
  page.drawText('QTY', {
    x: margin + contentWidth - 165,
    y: cursorY - 19,
    size: 8.8,
    font: fontBold,
    color: white,
  });
  page.drawText('AMOUNT', {
    x: margin + contentWidth - 92,
    y: cursorY - 19,
    size: 8.8,
    font: fontBold,
    color: white,
  });

  // Table Row
  cursorY -= tableHeaderH;
  const courseTitleLines = wrapText(data.courseTitle, contentWidth - 200, fontBold, 10.5);
  const rowH = Math.max(66, 42 + courseTitleLines.length * 14);

  page.drawRectangle({
    x: margin,
    y: cursorY - rowH,
    width: contentWidth,
    height: rowH,
    color: white,
    borderColor: borderGray,
    borderWidth: 1,
  });

  let itemY = cursorY - 22;
  for (const line of courseTitleLines) {
    page.drawText(line, {
      x: margin + 14,
      y: itemY,
      size: 10.5,
      font: fontBold,
      color: darkText,
    });
    itemY -= 14;
  }

  const tierDesc = data.tierLabel
    ? `${safeText(data.tierLabel)}  |  Live Online Batch & 30-Day Recordings`
    : 'Online Live Batch & 30-Day Recording Access';
  page.drawText(tierDesc, {
    x: margin + 14,
    y: itemY - 2,
    size: 8.5,
    font: fontRegular,
    color: mutedText,
  });

  page.drawText('1', {
    x: margin + contentWidth - 158,
    y: cursorY - 24,
    size: 10,
    font: fontRegular,
    color: darkText,
  });

  const amountStr = formatInr(data.amountInr);
  const amountW = fontBold.widthOfTextAtSize(amountStr, 10.5);
  page.drawText(amountStr, {
    x: margin + contentWidth - 14 - amountW,
    y: cursorY - 24,
    size: 10.5,
    font: fontBold,
    color: darkText,
  });

  // Total Summary Box (Right Aligned)
  cursorY -= rowH + 18;
  const totalBoxW = 245;
  const totalBoxX = margin + contentWidth - totalBoxW;

  page.drawRectangle({
    x: totalBoxX,
    y: cursorY - 70,
    width: totalBoxW,
    height: 70,
    color: surfaceBg,
    borderColor: borderGray,
    borderWidth: 1,
  });
  page.drawRectangle({
    x: totalBoxX,
    y: cursorY - 70,
    width: totalBoxW,
    height: 3,
    color: gold,
  });

  page.drawText('Subtotal', {
    x: totalBoxX + 14,
    y: cursorY - 22,
    size: 9,
    font: fontRegular,
    color: mutedText,
  });
  const subW = fontRegular.widthOfTextAtSize(amountStr, 9);
  page.drawText(amountStr, {
    x: totalBoxX + totalBoxW - 14 - subW,
    y: cursorY - 22,
    size: 9,
    font: fontRegular,
    color: darkText,
  });

  page.drawLine({
    start: { x: totalBoxX + 14, y: cursorY - 34 },
    end: { x: totalBoxX + totalBoxW - 14, y: cursorY - 34 },
    thickness: 1,
    color: borderGray,
  });

  page.drawText('TOTAL PAID', {
    x: totalBoxX + 14,
    y: cursorY - 54,
    size: 10.5,
    font: fontBold,
    color: navy,
  });
  const totalW = fontBold.widthOfTextAtSize(amountStr, 12.5);
  page.drawText(amountStr, {
    x: totalBoxX + totalBoxW - 14 - totalW,
    y: cursorY - 54,
    size: 12.5,
    font: fontBold,
    color: navy,
  });

  // Notes & Onboarding Info
  cursorY -= 106;
  page.drawText('ENROLLMENT & SUPPORT', {
    x: margin,
    y: cursorY,
    size: 8.8,
    font: fontBold,
    color: navy,
  });
  page.drawText(
    'Thank you for enrolling with Visionary Women(TM). Our team will share your session joining link & study material shortly.',
    {
      x: margin,
      y: cursorY - 16,
      size: 8.5,
      font: fontRegular,
      color: mutedText,
    }
  );
  page.drawText(
    'Questions or assistance? Email vw.sessions@gmail.com or WhatsApp +91-9408967987.',
    {
      x: margin,
      y: cursorY - 30,
      size: 8.5,
      font: fontRegular,
      color: mutedText,
    }
  );

  // Footer Bar
  page.drawLine({
    start: { x: margin, y: 58 },
    end: { x: width - margin, y: 58 },
    thickness: 1,
    color: borderGray,
  });
  page.drawText(
    'This is an official computer-generated invoice issued by Visionary Women(TM). No physical signature is required.',
    {
      x: margin,
      y: 42,
      size: 8,
      font: fontRegular,
      color: mutedText,
    }
  );

  const pdfBytes = await pdfDoc.save();
  return Buffer.from(pdfBytes);
}
