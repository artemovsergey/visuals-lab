import React from 'react';
import { Composition } from 'remotion';
import { TypeCost } from './TypeCost';
export const RemotionRoot: React.FC = () => (
  <Composition id="TypeCost" component={TypeCost} durationInFrames={180} fps={30} width={1280} height={720} />
);
