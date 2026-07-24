import React, { useState } from 'react';
import {
  Upload,
  Search,
  Filter,
  Grid,
  List,
  ShieldCheck,
  Award,
  Eye,
  Trash2,
  Lock,
  HardDrive,
  CheckSquare,
  Square,
  FileCheck2,
  Tag,
  ExternalLink,
  Plus,
  Layers,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AssetCategory, CopyrightAsset } from '../types';
import { AssetUploadModal } from './AssetUploadModal';
import { CertificateView } from './CertificateView';
import { ArtworkGalleryDetailModal } from './ArtworkGalleryDetailModal';

export const DashboardView: React.FC = () => {
  const {
    assets,
    certificates,
    user,
    setSelectedAsset,
    setSelectedCert,
    setActiveTab,
    deleteAsset,
    showToast,
  } = useApp();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [activeCertModalAsset, setActiveCertModalAsset] = useState<CopyrightAsset | null>(null);
  const [activeGalleryModalAsset, setActiveGalleryModalAsset] = useState<CopyrightAsset | null>(null);

  const [selectedAssetIds, setSelectedAssetIds] = useState<string[]>([]);

  const filteredAssets = assets.filter((asset) => {
    const matchCat = selectedCategory === 'All' || asset.category === selectedCategory;
    const q = search.toLowerCase();
    const matchSearch =
      !search ||
      asset.title.toLowerCase().includes(q) ||
      asset.registrationId.toLowerCase().includes(q) ||
      asset.sha256Hash.toLowerCase().includes(q) ||
      asset.tags.some((t) => t.toLowerCase().includes(q));

    return matchCat && matchSearch;
  });

  const toggleSelectAsset = (id: string) => {
    if (selectedAssetIds.includes(id)) {
      setSelectedAssetIds(selectedAssetIds.filter((i) => i !== id));
    } else {
      setSelectedAssetIds([...selectedAssetIds, id]);
    }
  };

  const handleBulkDelete = () => {
    selectedAssetIds.forEach((id) => deleteAsset(id));
    setSelectedAssetIds([]);
    showToast('Selected assets deleted');
  };

  const isAdmin = user?.role === 'Legal Admin' || user?.name === 'dvt';

  const handleUploadClick = () => {
    if (!isAdmin) {
      showToast('Tính năng Tải lên (Upload) yêu cầu quyền Quản trị viên Admin');
      setActiveTab('admin');
      return;
    }
    setIsUploadModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Storage & Header Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <h1 className="font-serif text-2xl font-bold text-white">Digital Asset Vault</h1>
            <span className="bg-amber-500/10 text-amber-400 border border-amber-500/30 text-[10px] font-mono px-2 py-0.5 rounded font-bold">
              {isAdmin ? 'Admin Vault Access' : 'Public Vault View'}
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Encrypted storage & cryptographic proof ledger {user ? `for ${user.name}` : '(Chế độ xem công khai)'}
          </p>
        </div>

        {/* Cloud Storage Gauge & Upload Action */}
        <div className="flex items-center space-x-6">
          <div className="space-y-1 w-48 hidden sm:block">
            <div className="flex justify-between text-[11px] font-mono">
              <span className="text-slate-400 flex items-center gap-1">
                <HardDrive className="w-3.5 h-3.5 text-amber-400" /> Storage
              </span>
              <span className="text-amber-300 font-bold">3.4 GB / 50 GB</span>
            </div>
            <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
              <div className="bg-gradient-to-r from-amber-500 to-amber-400 h-full w-[12%]" />
            </div>
          </div>

          <button
            onClick={handleUploadClick}
            className="flex items-center space-x-2 bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-bold px-5 py-3 rounded-xl text-xs shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-all shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Upload New Work</span>
            {!isAdmin && <Lock className="w-3.5 h-3.5 text-slate-950 ml-1" />}
          </button>
        </div>

      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Search */}
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Filter by title, ID, tag, or SHA-256..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400 font-mono"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
          {['All', 'Photography', 'Artwork', 'Video', 'Music', 'Document', 'Design'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* View mode & Bulk delete */}
        <div className="flex items-center space-x-2 self-end md:self-auto">
          {selectedAssetIds.length > 0 && (
            <button
              onClick={handleBulkDelete}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-red-500/20 text-red-300 border border-red-500/40 text-xs font-semibold hover:bg-red-500/30 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete ({selectedAssetIds.length})</span>
            </button>
          )}

          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-amber-500/20 text-amber-300' : 'text-slate-400'}`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-amber-500/20 text-amber-300' : 'text-slate-400'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Asset Grid / List Display */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAssets.map((asset) => {
            const isSelected = selectedAssetIds.includes(asset.id);
            return (
              <div
                key={asset.id}
                className={`bg-slate-900 border rounded-2xl overflow-hidden transition-all flex flex-col justify-between ${
                  isSelected ? 'border-amber-400 ring-2 ring-amber-400/20' : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div
                  onClick={() => setActiveGalleryModalAsset(asset)}
                  className="relative aspect-video bg-slate-950 overflow-hidden group cursor-pointer"
                >
                  <img src={asset.fileUrl} alt={asset.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  
                  {/* Select Checkbox */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSelectAsset(asset.id);
                    }}
                    className="absolute top-3 left-3 p-1 bg-slate-950/80 rounded-lg border border-slate-700 text-amber-400 z-10"
                  >
                    {isSelected ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4 text-slate-500" />}
                  </button>

                  <div className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur px-2.5 py-1 rounded text-[10px] font-mono text-cyan-400 border border-cyan-500/30 flex items-center space-x-1.5">
                    {asset.imageUrls && asset.imageUrls.length > 1 && (
                      <span className="text-amber-400 font-bold flex items-center space-x-0.5 border-r border-slate-700 pr-1.5">
                        <Layers className="w-3 h-3 text-amber-400" />
                        <span>{asset.imageUrls.length}</span>
                      </span>
                    )}
                    <span>{asset.category}</span>
                  </div>
                </div>

                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div
                    onClick={() => setActiveGalleryModalAsset(asset)}
                    className="cursor-pointer group"
                  >
                    <h3 className="font-serif font-bold text-sm text-slate-100 group-hover:text-cyan-300 transition-colors line-clamp-1">{asset.title}</h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">{asset.description}</p>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-slate-800 text-[11px] font-mono">
                    <div className="flex justify-between text-slate-400">
                      <span>SHA-256 Hash:</span>
                      <span className="text-slate-200 truncate max-w-[120px]">{asset.sha256Hash}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>License:</span>
                      <span className="text-emerald-400 font-sans font-semibold">{asset.licenseType}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <button
                      onClick={() => setActiveGalleryModalAsset(asset)}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs py-2 rounded-xl border border-slate-700 transition-colors flex items-center justify-center space-x-1"
                    >
                      <Eye className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Gallery Detail</span>
                    </button>

                    <button
                      onClick={() => {
                        const cert = certificates.find((c) => c.registrationId === asset.registrationId);
                        if (cert) {
                          setSelectedCert(cert);
                          setSelectedAsset(asset);
                          setActiveCertModalAsset(asset);
                        }
                      }}
                      className="bg-slate-900 hover:bg-slate-800 text-slate-300 font-semibold text-xs py-2 rounded-xl border border-slate-800 transition-colors flex items-center justify-center space-x-1"
                    >
                      <Award className="w-3.5 h-3.5 text-amber-400" />
                      <span>Certificate</span>
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden divide-y divide-slate-800">
          {filteredAssets.map((asset) => (
            <div key={asset.id} className="p-4 flex items-center justify-between gap-4 hover:bg-slate-800/50 transition-colors">
              <div className="flex items-center space-x-4">
                <img src={asset.fileUrl} alt={asset.title} className="w-16 h-12 object-cover rounded-lg border border-slate-800" />
                <div>
                  <h4 className="font-serif font-bold text-sm text-slate-100">{asset.title}</h4>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">SHA-256: {asset.sha256Hash.substring(0, 16)}...</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <span className="text-xs text-emerald-400 font-semibold px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-full">
                  {asset.status}
                </span>

                <button
                  onClick={() => {
                    const cert = certificates.find((c) => c.registrationId === asset.registrationId);
                    if (cert) {
                      setSelectedCert(cert);
                      setSelectedAsset(asset);
                      setActiveCertModalAsset(asset);
                    }
                  }}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700"
                >
                  View Certificate
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Asset Certificate Popup Modal */}
      {activeCertModalAsset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in overflow-y-auto">
          <div className="relative w-full max-w-3xl my-8">
            {certificates.find((c) => c.registrationId === activeCertModalAsset.registrationId) ? (
              <CertificateView
                cert={certificates.find((c) => c.registrationId === activeCertModalAsset.registrationId)!}
                asset={activeCertModalAsset}
                onClose={() => setActiveCertModalAsset(null)}
              />
            ) : null}
          </div>
        </div>
      )}

      <AssetUploadModal isOpen={isUploadModalOpen} onClose={() => setIsUploadModalOpen(false)} />

      <ArtworkGalleryDetailModal
        asset={activeGalleryModalAsset}
        onClose={() => setActiveGalleryModalAsset(null)}
        onOpenCert={() => {
          if (activeGalleryModalAsset) {
            const cert = certificates.find((c) => c.registrationId === activeGalleryModalAsset.registrationId);
            if (cert) {
              setSelectedCert(cert);
              setSelectedAsset(activeGalleryModalAsset);
              setActiveCertModalAsset(activeGalleryModalAsset);
            }
          }
          setActiveGalleryModalAsset(null);
        }}
      />

    </div>
  );
};
