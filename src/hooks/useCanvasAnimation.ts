import { RefObject, useEffect, useRef } from 'react';

export type CanvasFrame = (
  context: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  elapsedSeconds: number,
) => void;

/** Runs one stable requestAnimationFrame loop while consuming the latest renderer callback. */
export function useCanvasAnimation(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  onFrame: CanvasFrame,
  enabled = true,
) {
  const callbackRef = useRef<CanvasFrame>(onFrame);
  callbackRef.current = onFrame;

  useEffect(() => {
    if (!enabled) return;

    let frameId = 0;
    let lastTime = performance.now();
    const render = (now: number) => {
      const canvas = canvasRef.current;
      const context = canvas?.getContext('2d');
      if (canvas && context) {
        callbackRef.current(context, canvas, (now - lastTime) / 1000);
      }
      lastTime = now;
      frameId = requestAnimationFrame(render);
    };

    frameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frameId);
  }, [canvasRef, enabled]);
}

