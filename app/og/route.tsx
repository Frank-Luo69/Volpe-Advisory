import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const title = searchParams.get('title') || 'Volpe Advisory'

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          fontSize: 64,
          color: '#F5F4F1',
          background: 'linear-gradient(135deg, #0A1B2A 0%, #0E7C7B 100%)',
          padding: '60px',
          alignItems: 'flex-end'
        }}
      >
        <div style={{ fontWeight: 700, lineHeight: 1.1 }}>{title}</div>
      </div>
    ),
    { width: 1200, height: 630 }
  )
}
