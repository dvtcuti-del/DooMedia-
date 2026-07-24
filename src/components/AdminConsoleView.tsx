import React, { useState } from 'react';
import { ShieldCheck, Activity, Key, Database, Users, Lock, Search, AlertCircle, FileText, RefreshCw, LogIn, Upload, Plus, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AssetUploadModal } from './AssetUploadModal';
import { ArtworkGalleryDetailModal } from './ArtworkGalleryDetailModal';
import { CopyrightAsset } from '../types';

export const AdminConsoleView: React.FC = () => {
  const { auditLogs, assets, setSelectedAsset, setActiveTab, user, setUser, showToast } = useApp();
  const [logFilter, setLogFilter] = useState('');
  const [artworkFilter, setArtworkFilter] = useState('');
  const [selectedAdminGalleryAsset, setSelectedAdminGalleryAsset] = useState<CopyrightAsset | null>(null);
  
  // Admin Login Credentials State
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const isAdmin = user?.role === 'Legal Admin' || user?.name === 'dvt';

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (usernameInput.trim() === 'dvt' && passwordInput === '1508') {
      setUser({
        id: 'usr_dvt_admin',
        name: 'dvt',
        email: 'dvt@doomedia.com',
        role: 'Legal Admin',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
        storageUsedMB: 3420,
        storageLimitMB: 50000,
        twoFactorEnabled: false,
        apiKey: 'DOO_LIVE_KEY_88a91c7429d3f102e',
        registeredAssetsCount: 14,
        tier: 'Enterprise',
      });
      showToast('Đăng nhập Admin thành công!');
    } else {
      showToast('Tài khoản hoặc mật khẩu không chính xác!');
    }
  };

  const handleAdminLogout = () => {
    setUser(null);
    showToast('Đã đăng xuất khỏi Admin Panel');
  };

  const filteredLogs = auditLogs.filter(
    (log) =>
      log.action.toLowerCase().includes(logFilter.toLowerCase()) ||
      log.userEmail.toLowerCase().includes(logFilter.toLowerCase())
  );

  // If not logged in as Admin, show Admin Login Form
  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto my-12 px-4">
        <div className="bg-slate-900 border border-amber-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto shadow-inner">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h1 className="font-serif font-bold text-2xl text-white">Đăng nhập Admin Panel</h1>
            <p className="text-xs text-slate-400">
              Vui lòng đăng nhập tài khoản Quản trị viên để mở khóa Admin Console và Quyền Tải lên (Upload).
            </p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Tài khoản Admin</label>
              <div className="relative">
                <Users className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  placeholder="Tài khoản Admin"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-100 focus:border-cyan-400 focus:outline-none font-mono"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Mật khẩu Admin</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-100 focus:border-cyan-400 focus:outline-none font-mono"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-xs shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center space-x-2"
            >
              <LogIn className="w-4 h-4" />
              <span>Đăng nhập Admin Console</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Admin Title & Logged In Header */}
      <div className="border-b border-slate-800 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-semibold text-cyan-400 bg-blue-500/10 border border-blue-500/30 px-3 py-1 rounded-full mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>DOO Media System Administration & Audit Console</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            System Security & Audit Log Management
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Đang đăng nhập dưới quyền Quản trị viên (Role: Legal Admin)
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="flex items-center space-x-2 bg-white hover:bg-slate-200 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-white/10"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Artwork</span>
          </button>

          <button
            onClick={handleAdminLogout}
            className="flex items-center space-x-1.5 bg-slate-900 border border-slate-800 hover:border-red-500/40 text-slate-300 hover:text-red-300 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>

          <span className="text-xs font-mono bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-3 py-2.5 rounded-xl hidden sm:flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 animate-pulse" /> System Operational
          </span>
        </div>
      </div>

      {/* Admin Quick Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-mono">CRYPTOGRAPHIC HASH ENGINE</span>
            <Lock className="w-4 h-4 text-amber-400" />
          </div>
          <p className="font-serif font-bold text-2xl text-white">SHA-256 + RSA-4096</p>
          <p className="text-[11px] text-emerald-400 font-mono">0.02ms Avg Hash latency</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-mono">CLOUD S3 VAULT CAPACITY</span>
            <Database className="w-4 h-4 text-amber-400" />
          </div>
          <p className="font-serif font-bold text-2xl text-white">3.42 GB / 50.00 GB</p>
          <p className="text-[11px] text-slate-400 font-mono">Encrypting at rest (AES-256)</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-mono">MASTER API ACCESS KEY</span>
            <Key className="w-4 h-4 text-amber-400" />
          </div>
          <p className="font-mono font-bold text-xs text-amber-300 truncate bg-slate-950 p-2 rounded border border-slate-800">
            {user?.apiKey || 'DOO_LIVE_KEY_88a91c7429d3f102e'}
          </p>
          <button
            onClick={() => showToast('API Master Secret key rotated')}
            className="text-[11px] text-amber-400 hover:underline font-mono block"
          >
            Rotate Master Key
          </button>
        </div>

      </div>

      {/* ARTWORK INDEX SECTION (CANOVA CORE STYLE) */}
      <div className="space-y-4 pt-4 border-t border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-sans font-bold text-slate-100 text-lg uppercase tracking-wider flex items-center space-x-2">
              <span>ARTWORK INDEX</span>
              <span className="text-xs text-cyan-400 font-mono bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 font-normal">
                {assets.length} Registered
              </span>
            </h3>
            <p className="text-xs text-slate-400">Manage published creative works & cryptographic registrations</p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search title or author..."
              value={artworkFilter}
              onChange={(e) => setArtworkFilter(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-sans"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {assets
            .filter(
              (a) =>
                a.title.toLowerCase().includes(artworkFilter.toLowerCase()) ||
                a.ownerName.toLowerCase().includes(artworkFilter.toLowerCase()) ||
                a.category.toLowerCase().includes(artworkFilter.toLowerCase())
            )
            .map((asset) => (
              <div
                key={asset.id}
                onClick={() => setSelectedAdminGalleryAsset(asset)}
                className="bg-[#0f1118] border border-slate-800/80 rounded-xl p-3.5 flex items-center space-x-3.5 hover:border-cyan-500/40 transition-all group cursor-pointer"
              >
                <div className="w-16 h-16 rounded-lg bg-slate-950 border border-slate-800 overflow-hidden shrink-0 flex items-center justify-center">
                  {asset.fileUrl ? (
                    <img
                      src={asset.fileUrl}
                      alt={asset.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span className="text-xs font-mono text-slate-500">Img</span>
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <h4 className="text-xs font-bold text-white truncate font-sans group-hover:text-cyan-300 transition-colors">
                    {asset.title}
                  </h4>
                  <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wider truncate">
                    BY {asset.ownerName} • {asset.category}
                  </p>
                  <p className="text-[10px] text-emerald-400 font-mono font-bold truncate">
                    STATUS: {asset.status}
                  </p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedAdminGalleryAsset(asset);
                  }}
                  className="px-2.5 py-1.5 bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-[10px] font-mono text-slate-300 hover:text-cyan-300 rounded-lg shrink-0 uppercase tracking-wider"
                >
                  VIEW DETAIL
                </button>
              </div>
            ))}
        </div>
      </div>

      <ArtworkGalleryDetailModal
        asset={selectedAdminGalleryAsset}
        onClose={() => setSelectedAdminGalleryAsset(null)}
      />

      {/* Audit Logs Table */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="font-serif font-bold text-slate-100 text-lg flex items-center space-x-2">
            <FileText className="w-5 h-5 text-amber-400" />
            <span>Cryptographic System Audit Logs</span>
          </h3>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Filter audit logs..."
              value={logFilter}
              onChange={(e) => setLogFilter(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400 font-mono"
            />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden divide-y divide-slate-800">
          <div className="grid grid-cols-12 bg-slate-950 p-3 text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
            <div className="col-span-3">Timestamp</div>
            <div className="col-span-5">Action Performed</div>
            <div className="col-span-3">Initiated By</div>
            <div className="col-span-1 text-right">Status</div>
          </div>

          {filteredLogs.map((log) => (
            <div key={log.id} className="grid grid-cols-12 p-3 text-xs font-mono items-center hover:bg-slate-800/40 transition-colors">
              <div className="col-span-3 text-slate-400">{log.timestamp}</div>
              <div className="col-span-5 text-slate-100 font-semibold">{log.action}</div>
              <div className="col-span-3 text-amber-300 truncate">{log.userEmail}</div>
              <div className="col-span-1 text-right">
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                  {log.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AssetUploadModal isOpen={isUploadModalOpen} onClose={() => setIsUploadModalOpen(false)} />

    </div>
  );
};
