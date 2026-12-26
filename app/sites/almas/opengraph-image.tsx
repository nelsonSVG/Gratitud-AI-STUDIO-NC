import {ImageResponse} from 'next/og';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';

export const size = {width: 1200, height: 630};
export const contentType = 'image/png';
export const alt = 'Curso de Magia I — Almas en Gratitud';

export default async function Image() {
  const poster = readFileSync(join(process.cwd(), 'publichttps://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/afiches/magia-og-poster.png'));
  const posterSrc = `data:image/png;base64,${poster.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, #1A1426 0%, #0F0B18 65%, #120D1C 100%)',
          color: '#F4EFE6',
          padding: '52px',
          gap: '44px',
          alignItems: 'center',
        }}
      >
        <img
          src={posterSrc}
          alt=""
          width={300}
          height={450}
          style={{objectFit: 'cover', borderRadius: '10px', border: '1px solid rgba(217,183,121,0.45)'}}
        />
        <div style={{display: 'flex', flexDirection: 'column', gap: '14px', flex: 1}}>
          <div style={{fontSize: 20, letterSpacing: '0.22em', color: '#D9B779', textTransform: 'uppercase'}}>
            Almas en Gratitud
          </div>
          <div style={{fontSize: 66, fontWeight: 700, lineHeight: 1.02, letterSpacing: '-0.02em'}}>
            Curso de Magia I
          </div>
          <div style={{fontSize: 30, color: '#C9BFD6'}}>Fundamentos de la práctica mágica</div>
          <div style={{fontSize: 22, color: '#9C93AC'}}>8 encuentros en vivo por Zoom · Felipe Trujillo</div>
          <div style={{marginTop: '10px', fontSize: 22, color: '#D9B779'}}>Inicia el 23 de noviembre de 2026</div>
        </div>
      </div>
    ),
    {...size},
  );
}
