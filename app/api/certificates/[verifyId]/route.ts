import { NextResponse } from 'next/server';
import { currentUser, getCertificateForUser } from '@/lib/db/queries';
import { buildCertificatePdf } from '@/lib/certificate-pdf';

/**
 * Downloads a certificate PDF. Only the certificate owner can download,
 * so a leaked verification id cannot be used to pull someone else's document.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ verifyId: string }> }) {
  const { verifyId } = await params;
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: 'UNAUTHENTICATED' }, { status: 401 });

  const cert = await getCertificateForUser(verifyId, user.id);
  if (!cert) return NextResponse.json({ error: 'Certificate not found for this account.' }, { status: 404 });

  const bytes = await buildCertificatePdf(cert);
  const filename = `COURSENO-${cert.verifyId}.pdf`;
  return new NextResponse(Buffer.from(bytes), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${filename}"`,
      'Cache-Control': 'private, no-store',
    },
  });
}
