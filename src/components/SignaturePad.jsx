
import { useEffect, useRef, useState } from 'react';
import { Eraser, PenTool, Check, X } from 'lucide-react';

export default function SignaturePad({ label, value = '', onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const hasDrawnRef = useRef(false);
  const [hasStroke, setHasStroke] = useState(false);

  // Support both old Base64 strings and new Cloudinary objects.
  const signatureSrc =
    typeof value === 'string' ? value : value?.imageUrl || '';

  // Initialize canvas when modal opens.
  useEffect(() => {
    if (!isOpen) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hasDrawnRef.current = false;

    if (signatureSrc) {
      const img = new Image();
      if (signatureSrc.startsWith('http')) {
        img.crossOrigin = 'anonymous';
      }

      img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        setHasStroke(true);
      };

      img.onerror = () => {
        setHasStroke(false);
      };

      img.src = signatureSrc;
    } else {
      setHasStroke(false);
    }
  }, [isOpen, signatureSrc]);

  const getCoords = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();

    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const startDrawing = (e) => {
    e.preventDefault();

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    if (canvas.setPointerCapture) {
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore pointer capture errors.
      }
    }

    const { x, y } = getCoords(e);

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#0B1F4B';

    drawingRef.current = true;
    hasDrawnRef.current = true;
    setHasStroke(true);
  };

  const draw = (e) => {
    if (!drawingRef.current) return;

    e.preventDefault();

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const { x, y } = getCoords(e);

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    drawingRef.current = false;
  };

  const handleClearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    hasDrawnRef.current = true;
    setHasStroke(false);
  };

  const handleSave = () => {
    const canvas = canvasRef.current;

    if (onChange) {
      if (!hasStroke) {
        onChange('');
      } else if (!hasDrawnRef.current && value) {
        // Preserve existing Cloudinary object or string when no new strokes were drawn
        onChange(value);
      } else {
        onChange(canvas ? canvas.toDataURL('image/png') : '');
      }
    }

    setIsOpen(false);
  };

  const handleClearSaved = (e) => {
    e.stopPropagation();

    if (onChange) {
      onChange('');
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-semibold text-slate-600 uppercase">
          {label}
        </label>

        {signatureSrc && (
          <button
            type="button"
            onClick={handleClearSaved}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-red-600 px-2 py-1 rounded-lg hover:bg-red-50 transition-colors"
          >
            <Eraser className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        )}
      </div>

      {/* Trigger Box */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="w-full h-36 border-2 border-dashed border-slate-300 hover:border-rmk-royal rounded-xl bg-slate-50/70 hover:bg-rmk-light/40 transition-colors flex flex-col items-center justify-center p-3 group"
      >
        {signatureSrc ? (
          <div className="flex flex-col items-center justify-between h-full w-full">
            <img
              src={signatureSrc}
              alt={label}
              className="max-h-24 w-auto object-contain my-auto"
            />

            <span className="text-[11px] font-semibold text-rmk-royal group-hover:underline">
              Tap to re-sign
            </span>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 text-slate-500 group-hover:text-rmk-royal">
            <div className="p-3 rounded-full bg-white border border-slate-200 shadow-sm group-hover:border-rmk-border">
              <PenTool className="w-5 h-5" />
            </div>

            <span className="text-xs font-semibold">
              Click or Tap to Sign (Finger / Mouse)
            </span>
          </div>
        )}
      </button>

      {/* Popup Signature Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-4 bg-rmk-navy text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <PenTool className="w-5 h-5 text-blue-300" />

                <div>
                  <h3 className="text-base font-bold leading-tight">
                    {label}
                  </h3>

                  <p className="text-xs text-blue-200">
                    Draw your signature below using your finger or mouse
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-blue-200 hover:bg-white/10"
                aria-label="Close signature pad"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 bg-slate-50">
              <div className="relative bg-white border-2 border-dashed border-rmk-border rounded-xl overflow-hidden shadow-inner">
                <canvas
                  ref={canvasRef}
                  width={700}
                  height={320}
                  onPointerDown={startDrawing}
                  onPointerMove={draw}
                  onPointerUp={stopDrawing}
                  onPointerCancel={stopDrawing}
                  onPointerLeave={stopDrawing}
                  className="w-full h-64 sm:h-72 cursor-crosshair block"
                  style={{ touchAction: 'none' }}
                />

                {!hasStroke && (
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm text-slate-400 font-medium">
                    Sign here with your finger or mouse
                  </span>
                )}
              </div>
            </div>

            <div className="px-5 py-4 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleClearCanvas}
                className="px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors inline-flex items-center gap-2"
              >
                <Eraser className="w-4 h-4" />
                <span>Clear Pad</span>
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2.5 text-sm font-semibold text-slate-600 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleSave}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-rmk-royal hover:bg-rmk-dark rounded-xl shadow-sm transition-colors inline-flex items-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  <span>Save Signature</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
