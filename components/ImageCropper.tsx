
import React, { useState, useRef, useEffect } from 'react';
import { X, Check, ZoomIn, ZoomOut, Move } from 'lucide-react';

interface ImageCropperProps {
  imageSrc: string;
  onCancel: () => void;
  onCrop: (blob: Blob) => void;
}

const ImageCropper: React.FC<ImageCropperProps> = ({ imageSrc, onCancel, onCrop }) => {
  const [zoom, setZoom] = useState(1);
  const [minZoom, setMinZoom] = useState(0.1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [startPan, setStartPan] = useState({ x: 0, y: 0 });
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(new Image());
  const containerRef = useRef<HTMLDivElement>(null);

  // Load image
  useEffect(() => {
    imgRef.current.src = imageSrc;
    imgRef.current.onload = () => {
      const canvasSize = 300;
      const w = imgRef.current.width;
      const h = imgRef.current.height;
      
      // Calculate scale to fit the image completely within the canvas
      const fitScale = Math.min(canvasSize / w, canvasSize / h);
      
      // Update state
      setMinZoom(fitScale);
      setZoom(fitScale); // Start fully visible
      setOffset({ x: 0, y: 0 }); // Center
      
      // Trigger draw explicitly or rely on effect. 
      // Since setting state is async, we can rely on the effect hook on 'zoom'.
    };
  }, [imageSrc]);

  // Redraw when state changes
  useEffect(() => {
    draw();
  }, [zoom, offset]);

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas || !imgRef.current.complete) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 300; // Output size
    canvas.width = size;
    canvas.height = size;

    // Clear
    ctx.clearRect(0, 0, size, size);

    // Draw Image with transforms
    ctx.save();
    
    // Create circular clip path
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2, true);
    ctx.closePath();
    ctx.clip();

    const imgWidth = imgRef.current.width * zoom;
    const imgHeight = imgRef.current.height * zoom;
    
    // Center image + offset
    const x = (size - imgWidth) / 2 + offset.x;
    const y = (size - imgHeight) / 2 + offset.y;

    ctx.drawImage(imgRef.current, x, y, imgWidth, imgHeight);
    ctx.restore();
    
    // Draw border ring for visual guide
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2 - 2, 0, Math.PI * 2, true);
    ctx.strokeStyle = '#7c3aed'; // Violet-600
    ctx.lineWidth = 4;
    ctx.stroke();
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartPan({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setOffset({
      x: e.clientX - startPan.x,
      y: e.clientY - startPan.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleSave = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.toBlob((blob) => {
        if (blob) onCrop(blob);
      }, 'image/png');
    }
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-md animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-900">调整头像</h3>
          <button onClick={onCancel} className="text-slate-400 hover:text-slate-600">
            <X size={20} />
          </button>
        </div>

        {/* Workspace */}
        <div className="p-8 bg-slate-50 flex flex-col items-center">
           <div 
             ref={containerRef}
             className="relative cursor-move shadow-xl rounded-full overflow-hidden mb-6 bg-white"
             style={{ width: 300, height: 300 }}
             onMouseDown={handleMouseDown}
             onMouseMove={handleMouseMove}
             onMouseUp={handleMouseUp}
             onMouseLeave={handleMouseUp}
           >
              <canvas ref={canvasRef} className="block" />
              
              {/* Overlay Hint */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 hover:opacity-100 transition-opacity bg-black/10">
                 <Move className="text-white drop-shadow-md" size={32} />
              </div>
           </div>

           {/* Controls */}
           <div className="w-full flex items-center space-x-4 px-4">
              <ZoomOut size={16} className="text-slate-400" />
              <input 
                type="range" 
                min={minZoom} 
                max={Math.max(minZoom * 5, 3)} 
                step={minZoom / 50} 
                value={zoom}
                onChange={(e) => setZoom(parseFloat(e.target.value))}
                className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-violet-600"
              />
              <ZoomIn size={16} className="text-slate-400" />
           </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white border-t border-slate-100 flex justify-end space-x-3">
           <button 
             onClick={onCancel}
             className="px-4 py-2 rounded-lg text-sm font-bold text-slate-500 hover:bg-slate-100 transition-colors"
           >
             取消
           </button>
           <button 
             onClick={handleSave}
             className="px-6 py-2 rounded-lg text-sm font-bold bg-violet-600 text-white hover:bg-violet-700 transition-colors flex items-center"
           >
             <Check size={16} className="mr-2" /> 确认裁剪
           </button>
        </div>
      </div>
    </div>
  );
};

export default ImageCropper;
