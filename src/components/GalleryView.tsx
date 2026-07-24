import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Filter,
  Grid,
  List,
  ShieldCheck,
  Eye,
  Heart,
  Calendar,
  Camera,
  MapPin,
  Tag,
  User,
  Share2,
  Copy,
  Check,
  Download,
  AlertTriangle,
  Lock,
  ChevronLeft,
  ChevronRight,
  Award,
  Layers,
  Sparkles,
  ArrowLeft,
  SlidersHorizontal,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { CopyrightAsset } from '../types';
import { useApp } from '../context/AppContext';

export const GalleryView: React.FC = () => {
  const {
    assets,
    setSelectedAsset,
    selectedAsset,
    setActiveTab,
    certificates,
    setSelectedCert,
    showToast,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'latest' | 'popular' | 'verified'>('latest');
  const [viewMode, setViewMode] = useState<'grid' | 'compact'>('grid');
  
  // Active detail view asset (simulating /gallery?id=1784856490046 state)
  const [activeDetailAsset, setActiveDetailAsset] = useState<CopyrightAsset | null>(null);

  // Active Image index inside multi-image asset
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showWatermark, setShowWatermark] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedHash, setCopiedHash] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(148);

  const categories = [
    'All',
    'Photography',
    'Digital Art',
    'Branding',
    '3D Design',
    'Illustration',
  ];

  // Filter & Sort Assets
  const filteredAssets = assets.filter((asset) => {
    const matchesSearch =
      asset.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.ownerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.sha256Hash.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' || asset.category.toLowerCase() === selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  const sortedAssets = [...filteredAssets].sort((a, b) => {
    if (sortBy === 'popular') {
      return (b.viewsCount || 0) - (a.viewsCount || 0);
    }
    return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
  });

  const handleSelectAsset = (asset: CopyrightAsset) => {
    setActiveDetailAsset(asset);
    setActiveImageIndex(0);
    setIsLiked(false);
    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const galleryImages = activeDetailAsset
    ? activeDetailAsset.imageUrls && activeDetailAsset.imageUrls.length > 0
      ? activeDetailAsset.imageUrls
      : [activeDetailAsset.fileUrl]
    : [];

  const currentImage = activeDetailAsset ? galleryImages[activeImageIndex] || activeDetailAsset.fileUrl : '';

  const activeAssetIdNum = activeDetailAsset
    ? activeDetailAsset.registrationId.replace(/[^0-9]/g, '') || '1784856490046'
    : '1784856490046';

  const assetGalleryUrl = `https://legalbrandprotect.com/gallery?id=${activeAssetIdNum}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(assetGalleryUrl);
    setCopiedLink(true);
    showToast('Đã sao chép đường dẫn tác phẩm Gallery!');
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopyHash = () => {
    if (activeDetailAsset) {
      navigator.clipboard.writeText(activeDetailAsset.sha256Hash);
      setCopiedHash(true);
      showToast('Đã sao chép mã băm SHA-256 Hash!');
      setTimeout(() => setCopiedHash(false), 2000);
    }
  };

  const handleOpenCertificate = () => {
    if (!activeDetailAsset) return;
    const cert = certificates.find((c) => c.registrationId === activeDetailAsset.registrationId);
    if (cert) {
      setSelectedCert(cert);
      setSelectedAsset(activeDetailAsset);
    }
    setActiveTab('verification');
  };

  const handleFileDMCATakedown = () => {
    if (!activeDetailAsset) return;
    setSelectedAsset(activeDetailAsset);
    setActiveTab('dmca');
  };

  const handleDownloadActiveImage = () => {
    if (!activeDetailAsset) return;
    const a = document.createElement('a');
    a.href = currentImage;
    a.download = `${activeDetailAsset.title.replace(/\s+/g, '_')}_Image_${activeImageIndex + 1}.jpg`;
    a.target = '_blank';
    a.click();
    showToast(`Đã tải xuống hình ảnh #${activeImageIndex + 1}!`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* SECTION 1: IF AN ASSET IS SELECTED -> DISPLAY DETAILED INFO VIEW (matching legalbrandprotect.com/gallery?id=1784856490046) */}
      <AnimatePresence mode="wait">
        {activeDetailAsset ? (
          <motion.div
            key="detailView"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            {/* Top Breadcrumb & Back to Gallery Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setActiveDetailAsset(null)}
                  className="flex items-center space-x-2 px-3 py-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/40 text-slate-200 text-xs font-semibold rounded-xl transition-all"
                >
                  <ArrowLeft className="w-4 h-4 text-cyan-400" />
                  <span>Quay lại Thư viện Tác phẩm</span>
                </button>

                <div className="hidden sm:flex items-center space-x-2 text-xs font-mono text-slate-400">
                  <span>Gallery</span>
                  <span>/</span>
                  <span className="text-cyan-400 font-semibold">{activeDetailAsset.category}</span>
                  <span>/</span>
                  <span className="text-amber-300 font-bold">ID: {activeAssetIdNum}</span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <span className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-3 py-1 rounded-full text-xs font-mono font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  WIPO PROTECTED
                </span>
                <button
                  onClick={handleCopyLink}
                  className="flex items-center space-x-1.5 px-3 py-1 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-mono rounded-lg transition-colors"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5 text-cyan-400" />}
                  <span>{copiedLink ? 'Copied Link' : 'Chia Sẻ URL'}</span>
                </button>
              </div>
            </div>

            {/* Main Detail Layout: Left Image Canvas (7 cols) + Right Information Panel (5 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* LEFT COLUMN: Image Showcase Stage */}
              <div className="lg:col-span-7 space-y-4">
                
                {/* Main Large Display Image */}
                <div className="relative bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden group shadow-2xl min-h-[350px] flex items-center justify-center">
                  <img
                    src={currentImage}
                    alt={activeDetailAsset.title}
                    className="w-full h-auto max-h-[500px] object-contain mx-auto bg-black/40 transition-all duration-300"
                    referrerPolicy="no-referrer"
                  />

                  {/* Dynamic Watermark Stamp Overlay */}
                  {showWatermark && activeDetailAsset.watermarkEnabled && (
                    <div className="absolute bottom-4 right-4 bg-slate-950/85 backdrop-blur-md border border-cyan-500/30 px-3.5 py-1.5 rounded-xl text-[11px] font-mono text-cyan-300 shadow-2xl pointer-events-none flex items-center space-x-2">
                      <Lock className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{activeDetailAsset.watermarkText || `© ${activeDetailAsset.ownerName} - DOO MEDIA`}</span>
                    </div>
                  )}

                  {/* Top Left Badge */}
                  <div className="absolute top-3 left-3 flex items-center space-x-2">
                    <div className="bg-slate-950/85 backdrop-blur px-3 py-1 rounded-full text-[10px] font-mono text-emerald-400 border border-emerald-500/30 font-bold flex items-center space-x-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>OFFICIAL REGISTRY SEAL</span>
                    </div>
                    {galleryImages.length > 1 && (
                      <div className="bg-slate-950/85 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-mono text-cyan-300 border border-cyan-500/30 font-bold">
                        {activeImageIndex + 1} / {galleryImages.length}
                      </div>
                    )}
                  </div>

                  {/* Multi-Image Carousel Prev/Next Arrows */}
                  {galleryImages.length > 1 && (
                    <>
                      <button
                        onClick={() => setActiveImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)}
                        className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 bg-slate-950/80 hover:bg-cyan-500/80 text-white rounded-full border border-slate-700/80 transition-all shadow-xl"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => setActiveImageIndex((prev) => (prev + 1) % galleryImages.length)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-slate-950/80 hover:bg-cyan-500/80 text-white rounded-full border border-slate-700/80 transition-all shadow-xl"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>

                {/* Gallery Images Strip (Thumbnail List if multi-images) */}
                {galleryImages.length > 1 && (
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono uppercase text-slate-400 font-bold tracking-wider block">
                      DANH SÁCH HÌNH ẢNH TRONG BỘ TÁC PHẨM ({galleryImages.length})
                    </span>
                    <div className="flex items-center space-x-3 overflow-x-auto pb-2 custom-scrollbar">
                      {galleryImages.map((imgUrl, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveImageIndex(idx)}
                          className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 bg-slate-950 ${
                            idx === activeImageIndex
                              ? 'border-cyan-400 ring-2 ring-cyan-400/30 scale-105 shadow-lg'
                              : 'border-slate-800 opacity-60 hover:opacity-100 hover:border-slate-600'
                          }`}
                        >
                          <img src={imgUrl} alt={`Thumb ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          <span className="absolute bottom-1 right-1 bg-black/80 px-1 py-0.2 rounded text-[9px] font-mono text-cyan-300 font-bold">
                            #{idx + 1}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Toolbar under Image */}
                <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 border border-slate-800 p-4 rounded-2xl text-xs font-mono">
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => {
                        setIsLiked(!isLiked);
                        setLikesCount(isLiked ? likesCount - 1 : likesCount + 1);
                        showToast(isLiked ? 'Đã bỏ yêu thích' : 'Đã thêm vào tác phẩm yêu thích!');
                      }}
                      className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border transition-all ${
                        isLiked ? 'bg-red-500/10 border-red-500/40 text-red-400' : 'bg-slate-950 border-slate-800 text-slate-300'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                      <span>{likesCount}</span>
                    </button>

                    <button
                      onClick={() => setShowWatermark(!showWatermark)}
                      className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border text-xs transition-colors ${
                        showWatermark ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300' : 'bg-slate-950 border-slate-800 text-slate-400'
                      }`}
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>Đóng Dấu Watermark: {showWatermark ? 'BẬT' : 'TẮT'}</span>
                    </button>
                  </div>

                  <button
                    onClick={handleDownloadActiveImage}
                    className="flex items-center space-x-2 px-4 py-2 bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/40 text-slate-200 rounded-xl transition-all font-semibold"
                  >
                    <Download className="w-4 h-4 text-cyan-400" />
                    <span>Tải Ảnh Đã Đóng Dấu</span>
                  </button>
                </div>

              </div>

              {/* RIGHT COLUMN: Detailed Information & Metadata Panel (inspired by legalbrandprotect.com/gallery?id=1784856490046) */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Metadata Card */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-2xl">
                  
                  {/* Header Row */}
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <span className="text-[11px] font-mono font-bold uppercase text-cyan-400 tracking-wider flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-cyan-400" />
                      THÔNG TIN TÁC PHẨM & BẢO CHỨNG
                    </span>
                    <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 px-2.5 py-0.5 rounded border border-emerald-500/30 font-bold">
                      VERIFIED
                    </span>
                  </div>

                  {/* Title & Registration Details */}
                  <div className="space-y-4 text-xs">
                    
                    {/* TITLE */}
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">
                        TÊN TÁC PHẨM (TITLE)
                      </span>
                      <h1 className="font-serif font-bold text-xl sm:text-2xl text-white tracking-tight">
                        {activeDetailAsset.title}
                      </h1>
                    </div>

                    {/* AUTHOR & DATE */}
                    <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-800/80">
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">
                          TÁC GIẢ / CHỦ SỞ HỮU
                        </span>
                        <p className="font-semibold text-cyan-300 font-sans flex items-center gap-1.5 text-sm">
                          <User className="w-4 h-4 text-cyan-400 shrink-0" />
                          <span>{activeDetailAsset.ownerName}</span>
                        </p>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">
                          NGÀY ĐĂNG KÝ
                        </span>
                        <p className="font-mono text-slate-300 flex items-center gap-1.5 text-xs">
                          <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{activeDetailAsset.exifData?.createdDate || '24/07/2026'}</span>
                        </p>
                      </div>
                    </div>

                    {/* CATEGORY & GEAR */}
                    <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-800/80">
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">
                          DANH MỤC (CATEGORY)
                        </span>
                        <p className="font-sans text-slate-200 font-medium flex items-center gap-1.5">
                          <Tag className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{activeDetailAsset.category}</span>
                        </p>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">
                          THIẾT BỊ / CÔNG CỤ
                        </span>
                        <p className="font-sans text-slate-300 flex items-center gap-1.5">
                          <Camera className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{activeDetailAsset.exifData?.cameraModel || 'Sony A7IV / DOO Engine'}</span>
                        </p>
                      </div>
                    </div>

                    {/* LOCATION */}
                    <div className="space-y-1 pt-2 border-t border-slate-800/80">
                      <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">
                        ĐỊA ĐIỂM / BỐI CẢNH (LOCATION)
                      </span>
                      <p className="font-sans text-slate-300 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{activeDetailAsset.exifData?.location || 'Tokyo, Japan (International Registry)'}</span>
                      </p>
                    </div>

                    {/* DESCRIPTION / STORY */}
                    <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                      <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">
                        MÔ TẢ & CÂU CHUYỆN TÁC PHẨM
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed font-sans bg-slate-950/70 p-3.5 rounded-xl border border-slate-800">
                        {activeDetailAsset.description ||
                          'Tác phẩm nghệ thuật số được đăng ký niêm phong dấu thời gian và mã băm mã hóa SHA-256 chính thức tại DOO Media Vault Network.'}
                      </p>
                    </div>

                  </div>
                </div>

                {/* SHA-256 Fingerprint Block */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2 font-mono text-xs shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 text-[10px] uppercase font-bold text-cyan-400">
                      MÃ BĂM NGHỆ THUẬT SHA-256 (HASH)
                    </span>
                    <button
                      onClick={handleCopyHash}
                      className="text-cyan-400 hover:text-cyan-300 text-[11px] flex items-center gap-1"
                    >
                      {copiedHash ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedHash ? 'Đã Sao Chép' : 'Sao Chép'}</span>
                    </button>
                  </div>
                  <p className="text-cyan-300 break-all bg-slate-950 p-3 rounded-xl border border-slate-800 text-[11px]">
                    {activeDetailAsset.sha256Hash}
                  </p>
                </div>

                {/* Legal Action Buttons */}
                <div className="space-y-3">
                  <button
                    onClick={handleOpenCertificate}
                    className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center space-x-2"
                  >
                    <Award className="w-4 h-4 text-cyan-200" />
                    <span>Xem Chứng Nhận Bản Quyền WIPO</span>
                  </button>

                  <button
                    onClick={handleFileDMCATakedown}
                    className="w-full bg-slate-900 border border-slate-800 hover:border-red-500/40 text-slate-300 hover:text-red-400 font-semibold py-3 rounded-xl text-xs transition-colors flex items-center justify-center space-x-2"
                  >
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                    <span>Gửi Đơn Tố Cáo Vi Phạm DMCA</span>
                  </button>
                </div>

              </div>

            </div>
          </motion.div>
        ) : (
          
          /* SECTION 2: GALLERY EXPLORER MAIN GRID (matching https://legalbrandprotect.com/gallery layout) */
          <motion.div
            key="galleryMain"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-8"
          >
            {/* Gallery Header Banner */}
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center space-x-2 text-xs font-semibold text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 px-3.5 py-1 rounded-full">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Thư Viện Tác Phẩm Đã Bảo Chứng Pháp Lý</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-black text-white tracking-tight">
                Public Protection Gallery Explorer
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Khám phá danh mục các tác phẩm số, nhiếp ảnh và tài sản thương hiệu đã được niêm phong mã băm SHA-256 và cấp chứng nhận bảo hộ toàn cầu.
              </p>
            </div>

            {/* Filter, Search & View Controls Bar */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4 shadow-xl">
              
              {/* Row 1: Search Input & Category Selector */}
              <div className="flex flex-col md:flex-row items-center gap-3">
                {/* Search Bar */}
                <div className="relative w-full md:w-96">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm theo tên tác phẩm, tác giả hoặc mã băm SHA-256..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>

                {/* Category Pills */}
                <div className="flex items-center space-x-1.5 overflow-x-auto w-full pb-1 no-scrollbar">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                        selectedCategory === cat
                          ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-md shadow-blue-600/25'
                          : 'bg-slate-950 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                      }`}
                    >
                      {cat === 'All' ? 'Tất Cả' : cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 2: Sort dropdown & View switcher */}
              <div className="flex items-center justify-between border-t border-slate-800/80 pt-3 text-xs font-mono text-slate-400">
                <div className="flex items-center space-x-2">
                  <span>Sắp xếp:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-slate-950 text-cyan-400 font-bold border border-slate-800 rounded-lg px-2.5 py-1 focus:outline-none"
                  >
                    <option value="latest">Mới nhất (Latest)</option>
                    <option value="popular">Xem nhiều nhất (Popular)</option>
                    <option value="verified">Đã xác thực (Verified)</option>
                  </select>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="hidden sm:inline text-slate-500">
                    Hiển thị <strong className="text-cyan-400">{sortedAssets.length}</strong> tác phẩm
                  </span>

                  <div className="flex items-center space-x-1 bg-slate-950 border border-slate-800 p-1 rounded-lg">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-slate-800 text-cyan-400' : 'text-slate-500 hover:text-slate-300'}`}
                      title="Lưới Lớn (Grid)"
                    >
                      <Grid className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('compact')}
                      className={`p-1.5 rounded ${viewMode === 'compact' ? 'bg-slate-800 text-cyan-400' : 'text-slate-500 hover:text-slate-300'}`}
                      title="Xem Dạng Danh Sách Nhỏ (Compact)"
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

            </div>

            {/* Gallery Grid Showcase */}
            {sortedAssets.length === 0 ? (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-3">
                <Search className="w-8 h-8 text-slate-500 mx-auto" />
                <h3 className="font-serif font-bold text-lg text-white">Không tìm thấy tác phẩm</h3>
                <p className="text-xs text-slate-400">Vui lòng thử từ khóa tìm kiếm hoặc chọn danh mục khác.</p>
              </div>
            ) : (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                    : 'grid grid-cols-1 gap-4'
                }
              >
                {sortedAssets.map((asset) => {
                  const hasMultiImages = asset.imageUrls && asset.imageUrls.length > 1;
                  return (
                    <motion.div
                      key={asset.id}
                      whileHover={{ y: -4 }}
                      onClick={() => handleSelectAsset(asset)}
                      className="group bg-slate-900 border border-slate-800 hover:border-cyan-500/50 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 shadow-xl flex flex-col justify-between"
                    >
                      {/* Card Image Container */}
                      <div className="relative aspect-video sm:aspect-[4/3] bg-slate-950 overflow-hidden">
                        <img
                          src={asset.fileUrl}
                          alt={asset.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />

                        {/* Protective Watermark Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                        {/* Top Badge Overlay */}
                        <div className="absolute top-3 left-3 flex items-center space-x-2">
                          <div className="bg-slate-950/85 backdrop-blur px-2.5 py-1 rounded-md text-[10px] font-mono text-cyan-400 border border-blue-500/30 flex items-center space-x-1 font-bold">
                            <ShieldCheck className="w-3 h-3 text-cyan-400" />
                            <span>PROTECTED</span>
                          </div>

                          {hasMultiImages && (
                            <div className="bg-slate-950/85 backdrop-blur px-2 py-1 rounded-md text-[10px] font-mono text-cyan-300 border border-cyan-500/30 flex items-center space-x-1">
                              <Layers className="w-3 h-3 text-cyan-400" />
                              <span>{asset.imageUrls?.length} ảnh</span>
                            </div>
                          )}
                        </div>

                        {/* Bottom Corner Rightsholder tag */}
                        <div className="absolute bottom-3 right-3 bg-slate-950/85 backdrop-blur px-2.5 py-1 rounded-lg text-[10px] font-mono text-slate-300 border border-slate-800">
                          © {asset.ownerName}
                        </div>
                      </div>

                      {/* Card Body Info */}
                      <div className="p-4 space-y-3">
                        {/* Author/Rightsholder Banner - OUTSIDE IMAGE */}
                        <div className="bg-slate-950/80 border border-slate-800 p-2.5 rounded-xl flex items-center space-x-2.5">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 p-0.5 shrink-0 shadow-md">
                            <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center text-cyan-300 font-bold text-xs">
                              <User className="w-4 h-4 text-cyan-400" />
                            </div>
                          </div>
                          <div className="overflow-hidden">
                            <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block -mb-0.5">
                              TÁC GIẢ / CHỦ SỞ HỮU (AUTHOR)
                            </span>
                            <span className="text-xs font-bold text-cyan-300 font-sans truncate block">
                              {asset.ownerName}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-wider bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                            {asset.category}
                          </span>
                          <h3 className="font-serif font-bold text-base text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                            {asset.title}
                          </h3>
                        </div>

                        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                          {asset.description || 'Tác phẩm được bảo hộ với chứng nhận bảo chứng SHA-256.'}
                        </p>

                        <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-[11px] font-mono text-slate-500">
                          <span className="text-slate-400 flex items-center gap-1.5 font-sans">
                            <User className="w-3.5 h-3.5 text-cyan-400" />
                            <strong className="text-slate-200">{asset.ownerName}</strong>
                          </span>

                          <span className="text-cyan-400 group-hover:underline font-semibold flex items-center gap-1">
                            Xem Chi Tiết <ExternalLink className="w-3 h-3" />
                          </span>
                        </div>
                      </div>

                    </motion.div>
                  );
                })}
              </div>
            )}

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
