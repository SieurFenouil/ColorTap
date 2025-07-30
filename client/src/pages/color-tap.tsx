import { useState, useEffect, useCallback } from "react";

interface Color {
  hex: string;
  r: number;
  g: number;
  b: number;
}

export default function ColorTap() {
  const [currentColor, setCurrentColor] = useState<Color>({
    hex: "#6366F1",
    r: 99,
    g: 102,
    b: 241
  });
  const [hasInteracted, setHasInteracted] = useState(false);

  // Generate random color function
  const generateRandomColor = useCallback((): Color => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    
    // Convert to hex format
    const hex = '#' + [r, g, b].map(x => {
      const hex = x.toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    }).join('').toUpperCase();
    
    return { hex, r, g, b };
  }, []);

  // Calculate if color is light or dark for text contrast
  const isLightColor = useCallback((r: number, g: number, b: number): boolean => {
    // Using relative luminance formula
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.5;
  }, []);

  // Handle color change interaction
  const handleColorChange = useCallback((event: React.MouseEvent | React.TouchEvent | React.KeyboardEvent) => {
    event.preventDefault();
    
    const newColor = generateRandomColor();
    setCurrentColor(newColor);
    
    // Hide instructions after first interaction
    if (!hasInteracted) {
      setHasInteracted(true);
    }
  }, [generateRandomColor, hasInteracted]);

  // Handle keyboard interaction for accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        handleColorChange(e as any);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleColorChange]);

  const textColorClass = isLightColor(currentColor.r, currentColor.g, currentColor.b) 
    ? 'text-black' 
    : 'text-white';

  return (
    <div
      className="color-canvas w-full h-screen cursor-pointer flex items-center justify-center relative select-none active:cursor-grabbing"
      style={{ backgroundColor: currentColor.hex }}
      onClick={handleColorChange}
      onTouchStart={handleColorChange}
      onContextMenu={(e) => e.preventDefault()}
      tabIndex={0}
    >
      {/* Instruction Overlay */}
      <div 
        className={`absolute inset-0 flex items-center justify-center bg-black bg-opacity-20 font-sans transition-opacity duration-500 ${
          hasInteracted ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
        style={{ display: hasInteracted ? 'none' : 'flex' }}
      >
        <div className="text-center text-white">
          <h1 className="text-4xl md:text-6xl font-light mb-4 tracking-wide">Color Tap</h1>
          <p className="text-lg md:text-xl font-light opacity-90">Tap anywhere to change color</p>
          <p className="text-sm md:text-base mt-2 opacity-70">Touch or click the screen</p>
        </div>
      </div>

      {/* Color Info */}
      <div 
        className={`absolute bottom-6 left-6 bg-black bg-opacity-30 px-4 py-2 rounded-lg font-mono text-sm transition-opacity duration-300 ${textColorClass} ${
          hasInteracted ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span>{currentColor.hex}</span>
      </div>
    </div>
  );
}
