import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Alok Yadav - Full Stack Developer';
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(to bottom right, #0A101E, #0F1629)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
          color: 'white',
          padding: '40px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '20px' }}>
            <h1
            style={{
                fontSize: '80px',
                fontWeight: 'bold',
                marginBottom: '10px',
                background: 'linear-gradient(to right, #00D2FF, #00D2FF)',
                backgroundClip: 'text',
                color: 'transparent',
                textAlign: 'center',
            }}
            >
            Alok Yadav
            </h1>
            <p style={{ fontSize: '40px', color: '#CBD5E1', marginBottom: '0px' }}>
                Full Stack Developer & Startup Builder
            </p>
        </div>
        
        <div style={{ display: 'flex', gap: '20px', marginTop: '40px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <div style={{ padding: '10px 20px', backgroundColor: 'rgba(0, 210, 255, 0.1)', color: '#00D2FF', borderRadius: '20px', fontSize: '24px' }}>React</div>
            <div style={{ padding: '10px 20px', backgroundColor: 'rgba(0, 210, 255, 0.1)', color: '#00D2FF', borderRadius: '20px', fontSize: '24px' }}>Next.js</div>
            <div style={{ padding: '10px 20px', backgroundColor: 'rgba(0, 210, 255, 0.1)', color: '#00D2FF', borderRadius: '20px', fontSize: '24px' }}>Node.js</div>
            <div style={{ padding: '10px 20px', backgroundColor: 'rgba(0, 210, 255, 0.1)', color: '#00D2FF', borderRadius: '20px', fontSize: '24px' }}>MongoDB</div>
        </div>
        
        <div style={{ position: 'absolute', bottom: '40px', fontSize: '30px', color: '#94A3B8' }}>
            alokyadav.me
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
