import { ImageResponse } from 'next/og';

export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#040608',
          color: '#00E676',
          fontSize: 30,
          fontStyle: 'italic',
          fontWeight: 700,
          borderRadius: 16,
          border: '2px solid #00E676',
        }}
      >
        SK
      </div>
    ),
    size,
  );
}
