import { NextResponse } from 'next/server';
import { findCertificate } from '@/lib/db/queries';

/**
 * Public certificate verification.
 * Returns only the fields printed on the certificate — never the user id,
 * email, or any other account data.
 */
export async function GET(req: Request) {
  const verifyId = (new URL(req.url).searchParams.get('verifyId') ?? '').trim().toUpperCase();
  if (!verifyId || verifyId.length > 60) return NextResponse.json({ certificate: null }, { status: 400 });

  const cert = await findCertificate(verifyId);
  if (!cert) return NextResponse.json({ certificate: null });
  return NextResponse.json({
    certificate: {
      verifyId: cert.verifyId,
      studentName: cert.studentName,
      courseTitle: cert.courseTitle,
      level: cert.level,
      issuedAt: cert.issuedAt,
    },
  });
}
