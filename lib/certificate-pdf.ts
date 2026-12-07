import { LineCapStyle, PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import type { Certificate } from '@/lib/types';
import { siteUrl } from '@/lib/seo';

const NAVY = rgb(0.043, 0.055, 0.15);
const ROYAL = rgb(0.19, 0.29, 0.72);
const SUN = rgb(0.97, 0.76, 0.2);
const INK = rgb(0.32, 0.36, 0.44);
const MINT = rgb(0.06, 0.63, 0.49);

/**
 * Generates a real, downloadable A4 landscape PDF certificate with pdf-lib.
 * Uses only standard PDF fonts (no external assets, no network, no paid API).
 */
/**
 * WinAnsi-safe text. Course titles and names are user/seed data, so a single
 * emoji or Arabic letter would otherwise throw at draw time.
 */
function safe(text: string, max = 200): string {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/[^\x00-\xFF]/g, '')
    .slice(0, max)
    .trim();
}

export async function buildCertificatePdf(cert: Certificate): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  pdf.setTitle(`COURSENO Certificate — ${cert.courseTitle}`);
  pdf.setAuthor('COURSENO English Learning Academy');
  pdf.setSubject('Certificate of completion');
  pdf.setKeywords(['COURSENO', 'English', 'certificate', cert.verifyId]);

  const page = pdf.addPage([842, 595]); // A4 landscape in points
  const { width, height } = page.getSize();
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const body = await pdf.embedFont(StandardFonts.Helvetica);
  const mono = await pdf.embedFont(StandardFonts.Courier);

  // Background
  page.drawRectangle({ x: 0, y: 0, width, height, color: rgb(0.99, 0.99, 1) });
  page.drawRectangle({ x: 0, y: height - 96, width, height: 96, color: NAVY });
  page.drawRectangle({ x: 0, y: 0, width, height: 10, color: ROYAL });

  // Header
  page.drawText('COURSENO', { x: 56, y: height - 58, size: 26, font: bold, color: rgb(1, 1, 1) });
  page.drawText('English Learning Academy  ·  Learn More. Speak Better. Go Further.', { x: 56, y: height - 78, size: 9, font: body, color: rgb(0.7, 0.78, 0.9) });
  page.drawText('CERTIFICATE OF COMPLETION', { x: width - 330, y: height - 60, size: 13, font: bold, color: SUN });

  // Body
  page.drawText('This certificate is proudly awarded to', { x: 56, y: height - 160, size: 12, font: body, color: INK });
  page.drawText(safe(cert.studentName, 40), { x: 56, y: height - 205, size: 34, font: bold, color: NAVY });
  page.drawLine({ start: { x: 56, y: height - 216 }, end: { x: Math.min(width - 56, 56 + bold.widthOfTextAtSize(safe(cert.studentName, 40), 34) + 20), y: height - 216 }, thickness: 2, color: SUN });

  page.drawText('for successfully completing the course', { x: 56, y: height - 250, size: 12, font: body, color: INK });
  const titleSize = cert.courseTitle.length > 52 ? 18 : 23;
  page.drawText(safe(cert.courseTitle, 60), { x: 56, y: height - 286, size: titleSize, font: bold, color: ROYAL });
  page.drawText(`CEFR level ${cert.level.toUpperCase()}`, { x: 56, y: height - 310, size: 11, font: body, color: INK });

  // Details box
  const boxY = 130;
  page.drawRectangle({ x: 56, y: boxY, width: width - 112, height: 78, color: rgb(0.96, 0.97, 1), borderColor: rgb(0.86, 0.89, 0.95), borderWidth: 1 });
  page.drawText('CERTIFICATE ID', { x: 74, y: boxY + 52, size: 8, font: bold, color: INK });
  page.drawText(safe(cert.verifyId, 32), { x: 74, y: boxY + 32, size: 14, font: mono, color: NAVY });
  page.drawText('ISSUED', { x: 330, y: boxY + 52, size: 8, font: bold, color: INK });
  page.drawText(cert.issuedAt.slice(0, 10), { x: 330, y: boxY + 34, size: 11, font: body, color: NAVY });
  page.drawText('VERIFY AT', { x: 470, y: boxY + 52, size: 8, font: bold, color: INK });
  const verifyUrl = `${siteUrl().replace(/^https?:\/\//, '')}/verify?id=${cert.verifyId}`;
  page.drawText(safe(verifyUrl.length > 46 ? `${verifyUrl.slice(0, 43)}...` : verifyUrl, 60), { x: 470, y: boxY + 34, size: 9, font: body, color: ROYAL });

  // Footer
  page.drawText('This certificate confirms completion of every lesson in the course.', { x: 56, y: 92, size: 9, font: body, color: INK });
  page.drawText('COURSENO · Verify the authenticity of this document at /verify', { x: 56, y: 76, size: 9, font: body, color: rgb(0.45, 0.48, 0.55) });
  // Seal. The tick is drawn as two line segments rather than a glyph: pdf-lib's
  // standard fonts are WinAnsi-encoded and cannot encode U+2713.
  page.drawCircle({ x: width - 92, y: 92, size: 30, color: MINT });
  page.drawLine({ start: { x: width - 104, y: 92 }, end: { x: width - 96, y: 84 }, thickness: 3.2, color: rgb(1, 1, 1), lineCap: LineCapStyle.Round });
  page.drawLine({ start: { x: width - 96, y: 84 }, end: { x: width - 81, y: 100 }, thickness: 3.2, color: rgb(1, 1, 1), lineCap: LineCapStyle.Round });

  return pdf.save();
}
