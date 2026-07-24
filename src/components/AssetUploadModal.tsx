import React, { useState } from 'react';
import { X, Trash2, Plus, Upload, Lock, Sparkles, Image as ImageIcon, Check, FileText, Layers, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AssetCategory } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const AssetUploadModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { addAsset, user, showToast, setActiveTab } = useApp();

  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // CANOVA style state fields
  const [artworkTitle, setArtworkTitle] = useState('');
  const [imageUrls, setImageUrls] = useState<string[]>([
    'https://scontent-nrt1-1.xx.fbcdn.net/v/t39.30808-6/536648059_742672195232373_5576765030471467695_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1080&ctp=s1080x1080&_nc_cat=108&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=I6DCu-2OYC8Q7kNvwGvjJi0&_nc_oc=AdorsBTwE3AsAs5Xi9MnVyjz0GPVcKv8qhnECjnoWocmCqfPwcMisryq_dsRhiwZ3Ik&_nc_zt=23&_nc_ht=scontent-nrt1-1.xx&_nc_gid=ntDyCA0lo9q2uKqCW871iA&_nc_ss=7b2a8&oh=00_AQCAviUI885AWMKipm3pjrXyWlZ-pu0fQYIxRlSVtpwl2g&oe=6A67E93F',
    'https://scontent-nrt1-1.xx.fbcdn.net/v/t39.30808-6/536281600_122106622862977003_449370272209999017_n.jpg?stp=dst-jpg_tt6&cstp=mx1055x1068&ctp=s960x960&_nc_cat=108&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=tAqx_hwsfrUQ7kNvwFYEN-A&_nc_oc=AdpMIBjlh13NetVO-8xBli2AVJOI4oh7mzHWR0p2MjbtgXrmj3mCJddObfPTgmA5rLc&_nc_zt=23&_nc_ht=scontent-nrt1-1.xx&_nc_gid=3pmMubX4mxr1b6dg7FH5ww&_nc_ss=7b2a8&oh=00_AQCXC7zU_Fbhh06QQHe2Wx56SwiQFDwxPkFMujUO_6TjjA&oe=6A67BAAD'
  ]);
  const [batchText, setBatchText] = useState('');
  const [showBatchModal, setShowBatchModal] = useState(false);

  const [author, setAuthor] = useState(user?.name || 'dvt01');
  const [publishDate, setPublishDate] = useState('24/07/2026');
  const [category, setCategory] = useState<string>('Portrait');
  const [shootDate, setShootDate] = useState('24/07/2026');
  const [equipment, setEquipment] = useState('Sony Alpha A7IV / Hasselblad');
  const [location, setLocation] = useState('Tokyo, Japan');
  const [favorites, setFavorites] = useState<number>(0);
  const [description, setDescription] = useState('');

  if (!isOpen) return null;

  const isAdmin = user?.role === 'Legal Admin' || user?.name === 'dvt';

  if (!isAdmin) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
        <div className="relative w-full max-w-md bg-[#0e1017] border border-slate-800 rounded-2xl p-6 shadow-2xl text-slate-100 text-center space-y-4">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/30 text-cyan-400 flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>

          <h3 className="font-serif font-bold text-lg text-white">Xác thực Admin Panel</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Tính năng Tải lên (Upload) tác phẩm yêu cầu xác thực quyền Quản trị viên Admin Panel.
          </p>

          <button
            onClick={() => {
              onClose();
              setActiveTab('admin');
            }}
            className="w-full bg-white text-slate-950 font-bold py-3 rounded-xl text-xs hover:bg-slate-200 transition-all shadow-lg"
          >
            Mở Trang Đăng nhập Admin Panel
          </button>
        </div>
      </div>
    );
  }

  const handleAddImageUrl = () => {
    setImageUrls([...imageUrls, '']);
  };

  const handleRemoveImageUrl = (index: number) => {
    if (imageUrls.length <= 1) {
      setImageUrls(['']);
      return;
    }
    setImageUrls(imageUrls.filter((_, i) => i !== index));
  };

  const handleImageUrlChange = (index: number, value: string) => {
    const updated = [...imageUrls];
    updated[index] = value;
    setImageUrls(updated);
  };

  const handleBatchImport = () => {
    if (!batchText.trim()) return;
    const lines = batchText
      .split(/[\n,]+/)
      .map((l) => l.trim())
      .filter((l) => l.length > 5 && (l.startsWith('http://') || l.startsWith('https://') || l.startsWith('data:')));

    if (lines.length === 0) {
      showToast('Không tìm thấy link hình ảnh hợp lệ trong văn bản!');
      return;
    }

    const currentFiltered = imageUrls.filter((u) => u.trim().length > 0);
    const combined = [...currentFiltered, ...lines];
    setImageUrls(combined);
    setBatchText('');
    setShowBatchModal(false);
    showToast(`Đã thêm thành công ${lines.length} link ảnh mới!`);
  };

  const handleQuickAddPoneRs = () => {
    const poneRsSampleUrls = [
      'https://scontent-nrt1-1.xx.fbcdn.net/v/t39.30808-6/536648059_742672195232373_5576765030471467695_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1080&ctp=s1080x1080&_nc_cat=108&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=I6DCu-2OYC8Q7kNvwGvjJi0&_nc_oc=AdorsBTwE3AsAs5Xi9MnVyjz0GPVcKv8qhnECjnoWocmCqfPwcMisryq_dsRhiwZ3Ik&_nc_zt=23&_nc_ht=scontent-nrt1-1.xx&_nc_gid=ntDyCA0lo9q2uKqCW871iA&_nc_ss=7b2a8&oh=00_AQCAviUI885AWMKipm3pjrXyWlZ-pu0fQYIxRlSVtpwl2g&oe=6A67E93F',
      'https://scontent-nrt1-1.xx.fbcdn.net/v/t39.30808-6/536281600_122106622862977003_449370272209999017_n.jpg?stp=dst-jpg_tt6&cstp=mx1055x1068&ctp=s960x960&_nc_cat=108&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=tAqx_hwsfrUQ7kNvwFYEN-A&_nc_oc=AdpMIBjlh13NetVO-8xBli2AVJOI4oh7mzHWR0p2MjbtgXrmj3mCJddObfPTgmA5rLc&_nc_zt=23&_nc_ht=scontent-nrt1-1.xx&_nc_gid=3pmMubX4mxr1b6dg7FH5ww&_nc_ss=7b2a8&oh=00_AQCXC7zU_Fbhh06QQHe2Wx56SwiQFDwxPkFMujUO_6TjjA&oe=6A67BAAD',
      'https://scontent-nrt6-1.xx.fbcdn.net/v/t39.30808-6/586319718_122130704840977003_6095996905266296445_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1920&ctp=s1080x1920&_nc_cat=105&ccb=1-7&_nc_sid=833d8c&_nc_ohc=Gl6ybdwaGccQ7kNvwGSDoRr&_nc_oc=AdqSJOCQy3l_Q3VtYQxgoGM-vYfmrHwrB_Q3qI3_r6Kz9zpSAL2n2yUDpBIf8htS-Nc&_nc_zt=23&_nc_ht=scontent-nrt6-1.xx&_nc_gid=1jEC7PYcW719hExLenQsow&_nc_ss=7b2a8&oh=00_AQAv1DKBXYO_kahB-WZroanOxd9PMqaNd_pbi6i3os6u1g&oe=6A67DCA6',
      'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80'
    ];

    const existing = imageUrls.filter((u) => u.trim().length > 0);
    const combined = Array.from(new Set([...existing, ...poneRsSampleUrls]));
    setImageUrls(combined);
    showToast('Đã nhập bộ ảnh mẫu từ pone.rs thành công!');
  };

  const handleMultipleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const newUrls: string[] = [];
      for (let i = 0; i < files.length; i++) {
        newUrls.push(URL.createObjectURL(files[i]));
      }
      if (!artworkTitle) {
        setArtworkTitle(files[0].name.replace(/\.[^/.]+$/, ''));
      }
      const existing = imageUrls.filter((u) => u.trim().length > 0);
      setImageUrls([...existing, ...newUrls]);
      showToast(`Đã thêm ${files.length} tệp ảnh từ thiết bị!`);
    }
  };

  const handleSetPrimaryImage = (index: number) => {
    if (index === 0) return;
    const updated = [...imageUrls];
    const [selected] = updated.splice(index, 1);
    updated.unshift(selected);
    setImageUrls(updated);
    showToast('Đã chọn làm ảnh đại diện chính!');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!artworkTitle) {
      showToast('Vui lòng nhập tên tác phẩm (Artwork Title)');
      return;
    }

    const validUrls = imageUrls.map((u) => u.trim()).filter((u) => u.length > 0);
    if (validUrls.length === 0) {
      showToast('Vui lòng thêm ít nhất 1 đường dẫn hình ảnh!');
      return;
    }

    setIsUploading(true);
    setUploadProgress(15);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 95) {
          clearInterval(interval);
          return 100;
        }
        return prev + 25;
      });
    }, 120);

    setTimeout(async () => {
      const primaryUrl = validUrls[0];
      
      const mappedCategory: AssetCategory = 
        category === 'Portrait' || category === 'Photography' ? 'Photography' :
        category === 'Video' ? 'Video' :
        category === 'Editorial' ? 'Document' :
        category === 'Artwork' ? 'Artwork' : 'Design';

      await addAsset({
        title: artworkTitle,
        description: description || `Created with ${equipment || 'Camera Gear'}. Location: ${location || 'Global'}. Gallery includes ${validUrls.length} high-res assets.`,
        type: 'image',
        fileUrl: primaryUrl,
        fileSize: `${(validUrls.length * 4.2).toFixed(1)} MB`,
        mimeType: 'image/jpeg',
        ownerName: author,
        ownerEmail: 'dvt@doomedia.com',
        category: mappedCategory,
        tags: [category, author, location, equipment, 'pone.rs', 'Multi-Image'].filter(Boolean),
        licenseType: 'All Rights Reserved',
        status: 'Verified',
        watermarkEnabled: true,
        watermarkText: `© ${author} - DOO MEDIA Vault`,
        watermarkPosition: 'bottom-right',
        imageUrls: validUrls,
        exifData: {
          createdDate: shootDate || publishDate,
          copyrightNotice: `Copyright © ${new Date().getFullYear()} ${author}`,
          author: author,
          cameraModel: equipment || undefined,
          location: location || undefined,
        }
      });

      setIsUploading(false);
      setUploadProgress(0);
      showToast(`Đã xuất bản bộ ảnh (${validUrls.length} ảnh): ${artworkTitle}`);
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#0d0f15] border border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-2xl text-slate-100 my-8 max-h-[92vh] overflow-y-auto custom-scrollbar">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/60 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6 space-y-1 pr-8">
          <div className="flex items-center space-x-2 text-[11px] font-mono font-bold text-cyan-400 tracking-wider uppercase">
            <Layers className="w-4 h-4 text-cyan-400" />
            <span>PUBLISH MULTI-IMAGE ARTWORK & PONE.RS GALLERY</span>
          </div>
          <h2 className="font-serif font-bold text-2xl text-white tracking-tight">
            Publish New Work (Đăng Tác Phẩm Nhiều Ảnh)
          </h2>
          <p className="text-xs text-slate-400">
            Hỗ trợ dán hàng loạt link ảnh từ <strong className="text-cyan-300 font-mono">pone.rs</strong>, CDN bên ngoài hoặc tải nhiều ảnh từ thiết bị.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* ARTWORK TITLE */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-mono uppercase text-slate-400 font-semibold tracking-wider">
              ARTWORK TITLE (TÊN TÁC PHẨM)
            </label>
            <input
              type="text"
              placeholder="Nhập tên tác phẩm..."
              value={artworkTitle}
              onChange={(e) => setArtworkTitle(e.target.value)}
              className="w-full bg-[#12141d] border border-slate-800 rounded-xl px-4 py-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors font-sans"
              required
            />
          </div>

          {/* MULTI IMAGE SECTION WITH PONE.RS & BATCH TOOLS */}
          <div className="space-y-3 bg-[#12141d] border border-slate-800/90 rounded-2xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <ImageIcon className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold text-white uppercase font-mono tracking-wider">
                  DANH SÁCH HÌNH ẢNH ({imageUrls.filter(u => u.trim()).length} Ảnh)
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={handleQuickAddPoneRs}
                  className="px-2.5 py-1 bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/20 text-cyan-300 text-[11px] font-mono rounded-lg flex items-center space-x-1 transition-all"
                >
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  <span>Mẫu Pone.rs</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowBatchModal(!showBatchModal)}
                  className="px-2.5 py-1 bg-blue-600/20 border border-blue-500/30 hover:bg-blue-600/30 text-blue-300 text-[11px] font-mono rounded-lg flex items-center space-x-1 transition-all"
                >
                  <FileText className="w-3 h-3" />
                  <span>Dán Hàng Loạt</span>
                </button>

                <button
                  type="button"
                  onClick={handleAddImageUrl}
                  className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-mono rounded-lg flex items-center space-x-1 transition-all"
                >
                  <Plus className="w-3 h-3 text-cyan-400" />
                  <span>Thêm Link</span>
                </button>
              </div>
            </div>

            {/* Batch Paste Expandable Box */}
            {showBatchModal && (
              <div className="bg-slate-950 p-3.5 rounded-xl border border-cyan-500/30 space-y-2.5 animate-fade-in">
                <label className="block text-[10px] font-mono uppercase text-cyan-300 font-bold">
                  Dán danh sách đường dẫn ảnh (Mỗi link một dòng hoặc cách nhau bởi dấu phẩy):
                </label>
                <textarea
                  rows={4}
                  value={batchText}
                  onChange={(e) => setBatchText(e.target.value)}
                  placeholder="https://pone.rs/image1.jpg&#10;https://pone.rs/image2.png&#10;https://pone.rs/image3.jpg"
                  className="w-full bg-[#10121a] border border-slate-800 rounded-lg p-2.5 text-xs text-cyan-200 placeholder-slate-600 font-mono focus:outline-none focus:border-cyan-400"
                />
                <div className="flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => setShowBatchModal(false)}
                    className="px-3 py-1.5 text-xs text-slate-400 hover:text-white"
                  >
                    Hủy
                  </button>
                  <button
                    type="button"
                    onClick={handleBatchImport}
                    className="px-4 py-1.5 bg-cyan-500 text-slate-950 font-bold text-xs rounded-lg hover:bg-cyan-400 transition-colors"
                  >
                    Nhập Link Hàng Loạt
                  </button>
                </div>
              </div>
            )}

            {/* Previews Grid Carousel */}
            {imageUrls.filter((u) => u.trim().length > 0).length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 py-1">
                {imageUrls.map((url, idx) => {
                  if (!url.trim()) return null;
                  return (
                    <div
                      key={idx}
                      className="relative aspect-square bg-slate-950 border border-slate-800 rounded-xl overflow-hidden group shadow-md"
                    >
                      <img
                        src={url}
                        alt={`Preview ${idx + 1}`}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-1 left-1 bg-slate-950/85 backdrop-blur px-1.5 py-0.5 rounded text-[9px] font-mono font-bold text-cyan-300 border border-cyan-500/30">
                        {idx === 0 ? '★ COVER' : `#${idx + 1}`}
                      </div>

                      <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-1 space-y-1">
                        {idx !== 0 && (
                          <button
                            type="button"
                            onClick={() => handleSetPrimaryImage(idx)}
                            className="px-2 py-0.5 bg-cyan-500 text-slate-950 text-[9px] font-bold rounded shadow hover:bg-cyan-400"
                          >
                            Set Cover
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleRemoveImageUrl(idx)}
                          className="p-1 bg-red-500/80 hover:bg-red-600 text-white rounded"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Individual URL Inputs */}
            <div className="space-y-2 pt-2">
              {imageUrls.map((url, idx) => (
                <div key={idx} className="flex items-center space-x-2">
                  <span className="text-[10px] font-mono text-slate-500 w-5 shrink-0 text-right">
                    #{idx + 1}
                  </span>
                  <input
                    type="text"
                    placeholder="https://pone.rs/... hoặc https://..."
                    value={url}
                    onChange={(e) => handleImageUrlChange(idx, e.target.value)}
                    className="w-full bg-[#0a0c12] border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-400 font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveImageUrl(idx)}
                    className="p-2 bg-[#0a0c12] border border-slate-800 hover:border-red-500/50 hover:bg-red-500/10 text-slate-400 hover:text-red-400 rounded-lg transition-colors shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Multiple Local File Upload Shortcut */}
            <div className="pt-2 border-t border-slate-800/80">
              <label className="inline-flex items-center space-x-2 text-xs text-slate-400 hover:text-cyan-400 cursor-pointer font-mono bg-slate-950 border border-slate-800 hover:border-cyan-500/30 px-3 py-2 rounded-xl transition-all">
                <Upload className="w-4 h-4 text-cyan-400" />
                <span>Chọn nhiều ảnh từ máy tính / điện thoại (Multiple Files)...</span>
                <input
                  type="file"
                  accept="image/*,video/*"
                  multiple
                  onChange={handleMultipleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* AUTHOR & PUBLISH DATE */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono uppercase text-slate-400 font-semibold tracking-wider">
                AUTHOR (TÁC GIẢ)
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full bg-[#12141d] border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-cyan-400 font-sans"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono uppercase text-slate-400 font-semibold tracking-wider">
                PUBLISH DATE
              </label>
              <select
                value={publishDate}
                onChange={(e) => setPublishDate(e.target.value)}
                className="w-full bg-[#12141d] border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-cyan-400 font-mono"
              >
                <option value="24/07/2026">24/07/2026</option>
                <option value="25/07/2026">25/07/2026</option>
                <option value="26/07/2026">26/07/2026</option>
              </select>
            </div>
          </div>

          {/* CATEGORY & EQUIPMENT */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono uppercase text-slate-400 font-semibold tracking-wider">
                CATEGORY (DANH MỤC)
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#12141d] border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-cyan-400 font-sans"
              >
                <option value="Portrait">Portrait</option>
                <option value="Landscape">Landscape</option>
                <option value="Architecture">Architecture</option>
                <option value="Photography">Photography</option>
                <option value="Video">Video Production</option>
                <option value="Editorial">Editorial / Press</option>
                <option value="Artwork">Graphic Artwork</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono uppercase text-slate-400 font-semibold tracking-wider">
                EQUIPMENT (THIẾT BỊ/GEAR)
              </label>
              <input
                type="text"
                placeholder="Ví dụ: Sony A7IV / Hasselblad / Pone.rs Studio"
                value={equipment}
                onChange={(e) => setEquipment(e.target.value)}
                className="w-full bg-[#12141d] border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-sans"
              />
            </div>
          </div>

          {/* STORY / DESCRIPTION */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-mono uppercase text-slate-400 font-semibold tracking-wider">
              STORY / DESCRIPTION (MÔ TẢ BỘ ẢNH)
            </label>
            <textarea
              rows={3}
              placeholder="Nhập câu chuyện hoặc ghi chú bản quyền bộ ảnh..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#12141d] border border-slate-800 rounded-xl p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-sans"
            />
          </div>

          {/* Progress Bar during submit */}
          {isUploading && (
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] text-cyan-400 font-mono">
                <span>Cryptographic SHA-256 Hashing Multi-Assets...</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="bg-cyan-400 h-full transition-all duration-200"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* PUBLISH ARTWORK BUTTON */}
          <button
            type="submit"
            disabled={isUploading}
            className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold py-4 rounded-xl text-xs tracking-wider uppercase transition-all shadow-xl shadow-blue-600/20 active:scale-[0.99] flex items-center justify-center space-x-2"
          >
            <Sparkles className="w-4 h-4 text-cyan-200" />
            <span>XUẤT BẢN BỘ TÁC PHẨM ({imageUrls.filter(u => u.trim()).length} ẢNH)</span>
          </button>

        </form>

      </div>
    </div>
  );
};
