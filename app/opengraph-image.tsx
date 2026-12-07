import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const runtime = 'nodejs';
export const alt = 'COURSENO — Learn More. Speak Better. Go Further.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/**
 * Site-wide social card. Rendered at request time with the Edge-style ImageResponse
 * API so no binary asset needs to live in the repo.
 */
export default async function OpengraphImage() {
  // Load a bundled font instead of relying on the Google Fonts CDN, which is
  // unreachable from air-gapped or restricted deployments (and from our sandbox).
  const [sans, bold] = await Promise.all([
    readFile(join(process.cwd(), 'assets/fonts/DejaVuSans.ttf')),
    readFile(join(process.cwd(), 'assets/fonts/DejaVuSans-Bold.ttf')),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          background: 'linear-gradient(135deg, #0B1736 0%, #13235A 58%, #2A3F9E 100%)',
          fontFamily: 'DejaVu Sans',
          position: 'relative',
        }}
      >
        {/* decorative glow */}
        <div
          style={{
            position: 'absolute',
            right: '-120px',
            top: '-140px',
            width: '520px',
            height: '520px',
            borderRadius: '9999px',
            background: 'radial-gradient(circle, rgba(90,130,255,0.55) 0%, rgba(90,130,255,0) 70%)',
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: '-160px',
            bottom: '-200px',
            width: '560px',
            height: '560px',
            borderRadius: '9999px',
            background: 'radial-gradient(circle, rgba(255,196,64,0.28) 0%, rgba(255,196,64,0) 70%)',
            display: 'flex',
          }}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '18px',
              background: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '30px', fontWeight: 800, color: '#13235A',
            }}
          >
            CN
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ color: '#FFFFFF', fontSize: '34px', fontWeight: 800, letterSpacing: '-0.5px' }}>COURSENO</div>
            <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '17px', fontWeight: 600, letterSpacing: '2px' }}>ENGLISH, DONE PROPERLY</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
          <div style={{ color: '#FFFFFF', fontSize: '68px', fontWeight: 800, lineHeight: 1.08, letterSpacing: '-2px', display: 'flex', flexDirection: 'column' }}>
            <span>Learn more.</span>
            <span>Speak better.</span>
            <span style={{ color: '#FFC440' }}>Go further.</span>
          </div>
          <div style={{ color: 'rgba(255,255,255,0.68)', fontSize: '26px', fontWeight: 500, maxWidth: '820px', lineHeight: 1.35 }}>
            CEFR A1→C2 · Grammar, speaking & writing · Kids units with COCO · Certificates
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            {['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((l) => (
              <div
                key={l}
                style={{
                  padding: '8px 16px',
                  borderRadius: '9999px',
                  border: '1px solid rgba(255,255,255,0.25)',
                  color: 'rgba(255,255,255,0.85)',
                  fontSize: '18px',
                  fontWeight: 700,
                  display: 'flex',
                }}
              >
                {l}
              </div>
            ))}
          </div>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '20px', fontWeight: 600, display: 'flex' }}>courseno.app</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'DejaVu Sans', data: sans, weight: 400, style: 'normal' },
        { name: 'DejaVu Sans', data: bold, weight: 700, style: 'normal' },
        { name: 'DejaVu Sans', data: bold, weight: 800, style: 'normal' },
      ],
    },
  );
}
