import { useEffect, useRef, useState } from 'react';
import { Eye } from 'lucide-react';
import ReceiptTemplate from './ReceiptTemplate';

const A4_WIDTH = 794;
const A4_HEIGHT = 1123;

export default function LiveReceiptPreview({ receipt }) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0.65);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(Math.min(1, width / A4_WIDTH));
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-4 py-3 bg-rmk-navy text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Eye className="w-4 h-4 text-blue-300" />
          <span className="text-sm font-semibold">Live Receipt Preview</span>
        </div>
        <span className="text-[11px] text-blue-200 font-medium">A4 Portrait</span>
      </div>

      <div className="p-3 bg-slate-100">
        <div
          ref={containerRef}
          className="w-full overflow-hidden rounded-lg shadow-sm bg-white"
          style={{ height: `${Math.round(A4_HEIGHT * scale)}px` }}
        >
          <div
            style={{
              width: `${A4_WIDTH}px`,
              height: `${A4_HEIGHT}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
          >
            <ReceiptTemplate receipt={receipt} />
          </div>
        </div>
      </div>
    </div>
  );
}
