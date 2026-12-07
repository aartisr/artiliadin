/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';

interface MathViewProps {
  latex: string;
  display?: boolean;
}

export const MathView: React.FC<MathViewProps> = React.memo(({ latex, display = false }) => {
  const containerRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const katexGlobal = (window as any).katex;
    if (katexGlobal) {
      try {
        katexGlobal.render(latex, el, {
          displayMode: display,
          throwOnError: false,
        });
      } catch (e) {
        el.textContent = latex;
      }
    } else {
      el.textContent = latex;
    }
  }, [latex, display]);

  return <span ref={containerRef} className={display ? 'block my-3 overflow-x-auto py-2 text-center' : 'inline-block'} />;
});

MathView.displayName = 'MathView';
