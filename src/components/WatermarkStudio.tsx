import React, { useState } from 'react';
import { ShieldCheck, Download, Sliders, Type, Layout, Eye, RefreshCw, Image as ImageIcon } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { WatermarkPosition } from '../types';

export const WatermarkStudio: React.FC = () => {
  const { assets, showToast } = useApp();
  
  const [selectedAssetUrl, setSelectedAssetUrl] = useState(
    assets[0]?.fileUrl ||
    'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1200&q=80'
  );
  
  const [watermarkText, setWatermarkText] = useState('© 2026 DOO Media Group - All Rights Reserved');
  const [position, setPosition] = useState<WatermarkPosition>('bottom-right');
  const [opacity, setOpacity] = useState(85);
  const [fontSize, setFontSize] = useState(16);
  const [bgColor, setBgColor] = useState('dark'); // 'dark' | 'light' | 'transparent'
  const [showQrCode, setShowQrCode] = useState(true);

  const getPositionClasses = () => {
    switch (position) {
      case 'top-left':
        return 'top-4 left-4';
      case 'top-right':
        return 'top-4 right-4';
      case 'bottom-left':
        return 'bottom-4 left-4';
      case 'center':
        return 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2';
      case 'bottom-right':
      default:
        return 'bottom-4 right-4';
    }
  };

  const handleExportWatermarkedImage = () => {
    showToast('Watermarked asset exported successfully!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>DOO Media Watermark Studio</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Digital Watermark Customizer & Protection Studio
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Embed anti-piracy text overlays, logo stamps, and verification codes directly into your creative works.
          </p>
        </div>

        <button
          onClick={handleExportWatermarkedImage}
          className="flex items-center space-x-2 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-slate-950 font-bold px-5 py-3 rounded-xl text-xs shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-all"
        >
          <Download className="w-4 h-4" />
          <span>Export Protected Asset</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Panel: Preview Canvas */}
        <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-2xl">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
            <span className="flex items-center space-x-2">
              <Eye className="w-4 h-4 text-amber-400" />
              <span>LIVE WATERMARK PREVIEW</span>
            </span>
            <span>Scale 100%</span>
          </div>

          <div className="relative aspect-video bg-slate-950 rounded-xl overflow-hidden border border-slate-800 flex items-center justify-center">
            <img
              src={selectedAssetUrl}
              alt="Preview"
              className="w-full h-full object-cover"
            />

            {/* Live Watermark Overlay Element */}
            <div
              className={`absolute ${getPositionClasses()} transition-all duration-200 pointer-events-none`}
              style={{ opacity: opacity / 100 }}
            >
              <div
                className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg border shadow-2xl backdrop-blur-md font-mono ${
                  bgColor === 'dark'
                    ? 'bg-slate-950/80 text-amber-300 border-amber-500/40'
                    : bgColor === 'light'
                    ? 'bg-white/90 text-slate-950 border-slate-300'
                    : 'bg-transparent text-amber-400 border-transparent drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]'
                }`}
                style={{ fontSize: `${fontSize}px` }}
              >
                <ShieldCheck className="w-4 h-4 shrink-0 text-amber-400" />
                <span className="font-bold whitespace-nowrap">{watermarkText}</span>
                {showQrCode && (
                  <span className="text-[10px] bg-amber-500 text-slate-950 px-1 py-0.5 rounded font-bold">
                    REG-VERIFIED
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Quick Asset Selector */}
          <div className="pt-2">
            <label className="block text-xs font-semibold text-slate-300 mb-2">Select Registered Asset</label>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {assets.map((ast) => (
                <div
                  key={ast.id}
                  onClick={() => setSelectedAssetUrl(ast.fileUrl)}
                  className={`relative aspect-video rounded-lg overflow-hidden border cursor-pointer transition-all ${
                    selectedAssetUrl === ast.fileUrl
                      ? 'border-amber-400 ring-2 ring-amber-400/30'
                      : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <img src={ast.fileUrl} alt={ast.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-slate-950/40 flex items-end p-1">
                    <p className="text-[9px] text-white truncate font-medium">{ast.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Panel: Customizer Controls */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex items-center space-x-2 text-sm font-bold text-slate-100 border-b border-slate-800 pb-3">
            <Sliders className="w-4 h-4 text-amber-400" />
            <span>Watermark Parameters</span>
          </div>

          {/* Text Input */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-300">Watermark Text</label>
            <input
              type="text"
              value={watermarkText}
              onChange={(e) => setWatermarkText(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
            />
          </div>

          {/* Position Selector Grid */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-300">Position</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'top-left', label: 'Top Left' },
                { id: 'top-right', label: 'Top Right' },
                { id: 'center', label: 'Center' },
                { id: 'bottom-left', label: 'Bottom Left' },
                { id: 'bottom-right', label: 'Bottom Right' },
              ].map((pos) => (
                <button
                  key={pos.id}
                  onClick={() => setPosition(pos.id as WatermarkPosition)}
                  className={`py-2 px-1 rounded-lg text-xs font-medium border text-center transition-all ${
                    position === pos.id
                      ? 'bg-amber-500/20 text-amber-300 border-amber-400'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                  }`}
                >
                  {pos.label}
                </button>
              ))}
            </div>
          </div>

          {/* Opacity Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-slate-300">
              <label className="font-semibold">Opacity</label>
              <span className="font-mono text-amber-400">{opacity}%</span>
            </div>
            <input
              type="range"
              min="20"
              max="100"
              value={opacity}
              onChange={(e) => setOpacity(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          {/* Font Size Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-slate-300">
              <label className="font-semibold">Font Size</label>
              <span className="font-mono text-amber-400">{fontSize}px</span>
            </div>
            <input
              type="range"
              min="10"
              max="32"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          {/* Background Overlay Style */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-300">Background Overlay</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'dark', label: 'Dark Glass' },
                { id: 'light', label: 'Light Solid' },
                { id: 'transparent', label: 'Transparent' },
              ].map((style) => (
                <button
                  key={style.id}
                  onClick={() => setBgColor(style.id)}
                  className={`py-2 px-1 rounded-lg text-xs font-medium border text-center transition-all ${
                    bgColor === style.id
                      ? 'bg-amber-500/20 text-amber-300 border-amber-400'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                  }`}
                >
                  {style.label}
                </button>
              ))}
            </div>
          </div>

          {/* QR Verification Tag Toggle */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-800">
            <span className="text-xs font-semibold text-slate-300">Include Verification Badge</span>
            <input
              type="checkbox"
              checked={showQrCode}
              onChange={(e) => setShowQrCode(e.target.checked)}
              className="w-4 h-4 text-amber-500 rounded bg-slate-950 border-slate-700"
            />
          </div>

        </div>

      </div>

    </div>
  );
};
