import { ImageResponse } from '@vercel/og';

export const runtime = 'edge';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get('title') || 'Digital Fraud Alert';
  const source = searchParams.get('source') || 'India';

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #0f172a 0%, #1f2937 100%)',
          color: 'white',
          padding: 48,
          fontSize: 48,
          fontFamily: 'Inter, Arial'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <div style={{ width: 24, height: 24, borderRadius: 999, background: '#22d3ee' }} />
          <div style={{ fontSize: 28, opacity: 0.9 }}>Digital Fraud Watch</div>
        </div>
        <div style={{ fontSize: 60, lineHeight: 1.2 }}>{title}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 28, opacity: 0.85 }}>Source: {source}</div>
          <div style={{ fontSize: 24, opacity: 0.65 }}>#CyberSafety #India</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630
    }
  );
}
