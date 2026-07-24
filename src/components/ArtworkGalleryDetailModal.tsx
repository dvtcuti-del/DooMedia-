import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  Award,
  Share2,
  Copy,
  Check,
  Eye,
  Heart,
  Calendar,
  Camera,
  MapPin,
  Tag,
  User,
  AlertTriangle,
  Lock,
  Download,
  ChevronLeft,
  ChevronRight,
  Layers,
  Sparkles,
} from 'lucide-react';
import { CopyrightAsset } from '../types';
import { useApp } from '../context/AppContext';

interface Props {
  asset: CopyrightAsset | null;
  onClose: () => void;
  onOpenCert?: () => void;
}

export const ArtworkGalleryDetailModal: React.FC<Props> = ({ asset, onClose, onOpenCert }) => {
  const { showToast, setActiveTab, certificates, setSelectedCert, setSelectedAsset } = useApp();

  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedHash, setCopiedHash] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(142);
  const [showWatermark, setShowWatermark] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!asset) return null;

  const galleryImages = asset.imageUrls && asset.imageUrls.length > 0
    ? asset.imageUrls
    : [asset.fileUrl];

  const currentImage = galleryImages[activeImageIndex] || asset.fileUrl;

  const galleryUrl = `https://legalbrandprotect.com/gallery?id=${asset.registrationId.replace(/[^0-9]/g, '') || '1784856490046'}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(galleryUrl);
    setCopiedLink(true);
    showToast('Đã sao chép liên kết tác phẩm Gallery!');
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopyHash = () => {
    navigator.clipboard.writeText(asset.sha256Hash);
    setCopiedHash(true);
    showToast('Đã sao chép mã băm SHA-256 Hash!');
    setTimeout(() => setCopiedHash(false), 2000);
  };

  const handleLikeToggle = () => {
    if (isLiked) {
      setLikesCount((prev) => prev - 1);
      setIsLiked(false);
    } else {
      setLikesCount((prev) => prev + 1);
      setIsLiked(true);
      showToast('Đã thêm tác phẩm vào danh sách yêu thích!');
    }
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const handleOpenCertificate = () => {
    const cert = certificates.find((c) => c.registrationId === asset.registrationId);
    if (cert) {
      setSelectedCert(cert);
      setSelectedAsset(asset);
    }
    if (onOpenCert) {
      onOpenCert();
    } else {
      setActiveTab('verification');
    }
  };

  const handleFileDMCATakedown = () => {
    setSelectedAsset(asset);
    setActiveTab('dmca');
    onClose();
  };

  const handleDownloadActiveImage = () => {
    const a = document.createElement('a');
    a.href = currentImage;
    a.download = `${asset.title.replace(/\s+/g, '_')}_Image_${activeImageIndex + 1}.jpg`;
    a.target = '_blank';
    a.click();
    showToast(`Đã bắt đầu tải xuống ảnh #${activeImageIndex + 1}!`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/90 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-[#0b0d13] border border-slate-800 rounded-2xl p-5 sm:p-8 shadow-2xl text-slate-100 my-auto max-h-[92vh] overflow-y-auto custom-scrollbar">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800/80 transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Gallery Top Brand Header */}
        <div className="mb-6 space-y-1 pr-8">
          <div className="flex items-center space-x-2 text-xs font-mono font-bold text-cyan-400 tracking-wider uppercase">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>LEGAL BRAND PROTECT / DOO MEDIA REGISTRY</span>
          </div>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-white tracking-tight">
            {asset.title}
          </h2>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-mono">
            <span className="flex items-center space-x-1 text-slate-300">
              <Layers className="w-3.5 h-3.5 text-cyan-400" />
              <span>{galleryImages.length} Hình ảnh trong bộ tác phẩm</span>
            </span>
          </div>
        </div>

        {/* Main Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Image Canvas Showcase (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Main Active Image Display */}
            <div className="relative bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden group shadow-2xl min-h-[300px] flex items-center justify-center">
              <img
                src={currentImage}
                alt={`${asset.title} - Image ${activeImageIndex + 1}`}
                className="w-full h-auto max-h-[460px] object-contain mx-auto bg-black/40 transition-all duration-300"
                referrerPolicy="no-referrer"
              />

              {/* Watermark Overlay Preview */}
              {showWatermark && asset.watermarkEnabled && (
                <div className="absolute bottom-4 right-4 bg-black/75 backdrop-blur-md border border-cyan-500/30 px-3 py-1.5 rounded-lg text-[11px] font-mono text-cyan-300 shadow-xl pointer-events-none flex items-center space-x-1.5">
                  <Lock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{asset.watermarkText || `© ${asset.ownerName} - DOO MEDIA Vault`}</span>
                </div>
              )}

              {/* Top Badge & Counter Overlay */}
              <div className="absolute top-3 left-3 flex items-center space-x-2">
                <div className="bg-slate-950/85 backdrop-blur px-3 py-1 rounded-full text-[10px] font-mono text-emerald-400 border border-emerald-500/30 font-bold flex items-center space-x-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>WIPO PROTECTED</span>
                </div>

                {galleryImages.length > 1 && (
                  <div className="bg-slate-950/85 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-mono text-cyan-300 border border-cyan-500/30 font-bold">
                    {activeImageIndex + 1} / {galleryImages.length}
                  </div>
                )}
              </div>

              {/* Carousel Navigation Arrows if multiple images */}
              {galleryImages.length > 1 && (
                <>
                  <button
                    onClick={handlePrevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 bg-slate-950/80 hover:bg-cyan-500/80 text-white rounded-full border border-slate-700/80 transition-all opacity-80 hover:opacity-100 shadow-xl"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-slate-950/80 hover:bg-cyan-500/80 text-white rounded-full border border-slate-700/80 transition-all opacity-80 hover:opacity-100 shadow-xl"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Gallery Thumbnail Strip (If multiple or single) */}
            {galleryImages.length > 1 && (
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono uppercase text-slate-400 font-bold tracking-wider block">
                  CÁC HÌNH ẢNH TRONG BỘ TÁC PHẨM ({galleryImages.length})
                </span>
                <div className="flex items-center space-x-2.5 overflow-x-auto pb-2 custom-scrollbar">
                  {galleryImages.map((imgUrl, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveImageIndex(index)}
                      className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 bg-slate-950 ${
                        index === activeImageIndex
                          ? 'border-cyan-400 ring-2 ring-cyan-400/30 scale-105 shadow-lg'
                          : 'border-slate-800 opacity-60 hover:opacity-100 hover:border-slate-600'
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`Thumb ${index + 1}`}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute bottom-1 right-1 bg-black/80 px-1 py-0.2 rounded text-[9px] font-mono text-cyan-300 font-bold">
                        #{index + 1}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Author Name Banner - Outside Image Canvas */}
            <div className="bg-[#11131c] border border-slate-800/80 p-3 rounded-xl flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-500 via-indigo-600 to-blue-600 p-0.5 shadow-md shrink-0">
                  <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center text-cyan-300 font-bold text-xs">
                    <User className="w-4 h-4 text-cyan-400" />
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block -mb-0.5">
                    TÁC GIẢ / BẢN QUYỀN TÁC PHẨM (AUTHOR & RIGHTSHOLDER)
                  </span>
                  <span className="text-sm font-bold text-cyan-300 font-sans">
                    {asset.ownerName}
                  </span>
                </div>
              </div>

              <div className="hidden sm:flex items-center space-x-1.5 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>CHỨNG NHẬN ĐẦY ĐỦ</span>
              </div>
            </div>

            {/* Quick Action Toolbar Below Image */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-[#11131c] border border-slate-800/80 p-3.5 rounded-xl text-xs font-mono">
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleLikeToggle}
                  className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border transition-all ${
                    isLiked
                      ? 'bg-red-500/10 border-red-500/40 text-red-400'
                      : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                  <span>{likesCount}</span>
                </button>

                <button
                  onClick={() => setShowWatermark(!showWatermark)}
                  className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg border text-[11px] transition-colors ${
                    showWatermark
                      ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Lock className="w-3 h-3" />
                  <span>Watermark {showWatermark ? 'ON' : 'OFF'}</span>
                </button>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={handleDownloadActiveImage}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Tải ảnh #{activeImageIndex + 1}</span>
                </button>

                <button
                  onClick={handleCopyLink}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-300 hover:text-cyan-300 transition-colors"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? 'Copied' : 'Chia sẻ Link Gallery'}</span>
                </button>
              </div>
            </div>

          </div>

          {/* Right Info Column matching legalbrandprotect.com/gallery (5 cols) */}
          <div className="lg:col-span-5 space-y-5 flex flex-col justify-between">
            
            {/* Metadata Fields Box */}
            <div className="bg-[#11131c] border border-slate-800/80 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-[11px] font-mono font-bold uppercase text-slate-400 tracking-wider">
                  Artwork Metadata & Information
                </span>
                <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20 font-bold">
                  VERIFIED
                </span>
              </div>

              <div className="space-y-3 text-xs">
                {/* ARTWORK TITLE */}
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono uppercase text-slate-500 block">ARTWORK TITLE</span>
                  <p className="font-bold text-white text-sm font-sans">{asset.title}</p>
                </div>

                {/* AUTHOR / CREATOR */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono uppercase text-slate-500 block">AUTHOR / RIGHTSHOLDER</span>
                    <p className="font-semibold text-cyan-300 font-sans flex items-center gap-1">
                      <User className="w-3 h-3 text-cyan-400" />
                      <span>{asset.ownerName}</span>
                    </p>
                  </div>

                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono uppercase text-slate-500 block">PUBLISH DATE</span>
                    <p className="font-mono text-slate-300 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      <span>{asset.exifData?.createdDate || '24/07/2026'}</span>
                    </p>
                  </div>
                </div>

                {/* CATEGORY & SHOOT DATE */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono uppercase text-slate-500 block">CATEGORY</span>
                    <p className="font-sans text-slate-200 font-medium flex items-center gap-1">
                      <Tag className="w-3 h-3 text-slate-400" />
                      <span>{asset.category}</span>
                    </p>
                  </div>

                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono uppercase text-slate-500 block">SHOOT DATE</span>
                    <p className="font-mono text-slate-300">{asset.exifData?.createdDate || '24/07/2026'}</p>
                  </div>
                </div>

                {/* EQUIPMENT & LOCATION */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono uppercase text-slate-500 block">EQUIPMENT (GEAR)</span>
                    <p className="font-sans text-slate-300 flex items-center gap-1">
                      <Camera className="w-3 h-3 text-slate-400" />
                      <span>{asset.exifData?.cameraModel || 'Sony A7IV / Pone.rs Studio'}</span>
                    </p>
                  </div>

                  <div className="space-y-0.5">
                    <span className="text-[10px] font-mono uppercase text-slate-500 block">LOCATION</span>
                    <p className="font-sans text-slate-300 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span>{asset.exifData?.location || 'Tokyo, Japan'}</span>
                    </p>
                  </div>
                </div>

                {/* STORY / DESCRIPTION */}
                <div className="pt-2 border-t border-slate-800 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-slate-500 block">STORY / DESCRIPTION</span>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans bg-slate-950/60 p-3 rounded-lg border border-slate-800/60">
                    {asset.description || 'Bộ tác phẩm nghệ thuật kỹ thuật số được lưu trữ và bảo chứng bản quyền tại DOO Media Vault.'}
                  </p>
                </div>

              </div>
            </div>

            {/* SHA-256 Fingerprint Box */}
            <div className="bg-[#11131c] border border-slate-800/80 rounded-2xl p-4 space-y-2 font-mono text-[11px]">
              <div className="flex items-center justify-between">
                <span className="text-slate-400 text-[10px] uppercase font-bold">SHA-256 Cryptographic Hash</span>
                <button
                  onClick={handleCopyHash}
                  className="text-cyan-400 hover:text-cyan-300 text-[10px] flex items-center gap-1"
                >
                  {copiedHash ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedHash ? 'Copied' : 'Copy Hash'}</span>
                </button>
              </div>
              <p className="text-slate-300 break-all bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-[10px] text-cyan-300">
                {asset.sha256Hash}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 pt-1">
              <button
                onClick={handleOpenCertificate}
                className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center space-x-2"
              >
                <Award className="w-4 h-4 text-cyan-200" />
                <span>Xem Bằng Chứng Nhận Bản Quyền (Certificate)</span>
              </button>

              <button
                onClick={handleFileDMCATakedown}
                className="w-full bg-slate-900 border border-slate-800 hover:border-red-500/40 text-slate-300 hover:text-red-400 font-semibold py-3 rounded-xl text-xs transition-colors flex items-center justify-center space-x-2"
              >
                <AlertTriangle className="w-4 h-4 text-red-400" />
                <span>Yêu Cầu Gỡ Bỏ Vi Phạm (DMCA Takedown)</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
