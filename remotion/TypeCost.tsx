import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';

const data = [
  { type: 'int', ns: 2.3, color: '#14b8a6' },
  { type: 'long', ns: 2.2, color: '#0ea5e9' },
  { type: 'double', ns: 2.8, color: '#f59e0b' },
  { type: 'decimal', ns: 13.4, color: '#ef4444' },
];
const max = 13.4;

export const TypeCost: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: '#f8fafc', fontFamily: 'Inter, Arial, sans-serif', padding: 70 }}>
      <div style={{ color: '#0f2740', fontSize: 46, fontWeight: 800 }}>Сколько стоит тип</div>
      <div style={{ color: '#64748b', fontSize: 24, marginTop: 8 }}>20 млн операций, .NET 10 Release, нс/оп</div>
      <div style={{ position: 'absolute', left: 90, right: 90, bottom: 90, height: 430, display: 'flex', alignItems: 'flex-end', gap: 60, borderBottom: '3px solid #cbd5e1' }}>
        {data.map((d, i) => {
          const p = spring({ frame: frame - i * 8, fps, config: { damping: 18, stiffness: 90 } });
          const h = (d.ns / max) * 330 * p;
          return (
            <div key={d.type} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ fontSize: 28, color: '#0f2740', opacity: p, marginBottom: 8 }}>{d.ns.toFixed(1)} нс</div>
              <div style={{ width: '100%', height: h, background: d.color, borderRadius: '12px 12px 0 0' }} />
              <div style={{ fontSize: 28, color: '#0f2740', marginTop: 12 }}>{d.type}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 70, bottom: 30, color: '#64748b', fontSize: 20 }}>
        decimal медленнее в 6 раз; для денег это цена точности
      </div>
    </AbsoluteFill>
  );
};
