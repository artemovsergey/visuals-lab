import {defineConfig} from 'vite';
import motionCanvasNS from '@motion-canvas/vite-plugin';

const motionCanvas = (motionCanvasNS as any).default?.default ?? (motionCanvasNS as any).default ?? motionCanvasNS;

export default defineConfig({
  plugins: [motionCanvas()],
});
