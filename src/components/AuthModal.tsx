import React, { useState } from 'react';
import { X, Lock, Mail, User, ShieldCheck, Key, CheckCircle2, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AuthModal: React.FC = () => {
  const { isAuthOpen, setIsAuthOpen, user, setUser, showToast, t } = useApp();
  const [tab, setTab] = useState<'login' | 'register' | 'forgot' | '2fa' | 'verify'>('login');
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [twoFactorCode, setTwoFactorCode] = useState('');

  if (!isAuthOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if ((email.trim().toLowerCase() === 'dvt' || email.trim().toLowerCase() === 'dvt@doomedia.com') && password === '1508') {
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
      showToast('Đăng nhập thành công với Tài khoản Admin: dvt');
      setIsAuthOpen(false);
      return;
    }

    if (user?.twoFactorEnabled) {
      setTab('2fa');
      return;
    }
    setUser({
      id: `usr_${Date.now()}`,
      name: name || 'Rightsholder',
      email: email || 'user@doomedia.com',
      role: 'User',
      storageUsedMB: 120,
      storageLimitMB: 5000,
      twoFactorEnabled: false,
      apiKey: `DOO_KEY_${Math.random().toString(36).substring(2, 9)}`,
      registeredAssetsCount: 1,
      tier: 'Starter',
    });
    showToast('Đăng nhập tài khoản thành công!');
    setIsAuthOpen(false);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setTab('verify');
  };

  const handleVerify = () => {
    setUser({
      id: `usr_${Date.now()}`,
      name,
      email,
      role: 'Rightsholder',
      storageUsedMB: 0,
      storageLimitMB: 5000,
      twoFactorEnabled: false,
      apiKey: `DOO_LIVE_KEY_${Math.random().toString(36).substring(2, 10)}`,
      registeredAssetsCount: 0,
      tier: 'Starter',
    });
    showToast('Account verified & logged in!');
    setIsAuthOpen(false);
  };

  const handle2FA = (e: React.FormEvent) => {
    e.preventDefault();
    if (twoFactorCode.length >= 4 || twoFactorCode === '123456') {
      showToast('Two-Factor Authentication verified!');
      setIsAuthOpen(false);
    } else {
      showToast('Invalid 2FA code. Try 123456');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md bg-slate-900 border border-amber-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl text-slate-100">
        
        {/* Close Button */}
        <button
          onClick={() => setIsAuthOpen(false)}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto mb-3">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h3 className="font-serif font-bold text-xl text-white">
            {tab === 'login' && 'DOO Media Vault Access'}
            {tab === 'register' && 'Register Rightsholder Account'}
            {tab === 'forgot' && 'Reset Vault Credentials'}
            {tab === '2fa' && 'Two-Factor Authentication'}
            {tab === 'verify' && 'Verify Your Email Address'}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {tab === 'login' && 'Access encrypted copyright logs and digital certificates'}
            {tab === 'register' && 'Create an account to protect and timestamp creative works'}
            {tab === 'forgot' && 'We will send a security recovery code to your email'}
            {tab === '2fa' && 'Enter the 6-digit code from your authenticator app'}
            {tab === 'verify' && 'Verification code dispatched to ' + email}
          </p>
        </div>

        {/* Form Switcher */}
        {tab === 'login' && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Tài khoản / Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Nhập tài khoản hoặc email"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-100 focus:border-cyan-400 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-semibold text-slate-300">Mật khẩu</label>
                <button
                  type="button"
                  onClick={() => setTab('forgot')}
                  className="text-[11px] text-cyan-400 hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-100 focus:border-cyan-400 focus:outline-none"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold py-3 rounded-xl text-xs shadow-lg shadow-amber-500/20 transition-all"
            >
              Log In to Vault
            </button>

            <div className="text-center text-xs text-slate-400 pt-2">
              Don't have a Rightsholder account?{' '}
              <button
                type="button"
                onClick={() => setTab('register')}
                className="text-amber-400 font-semibold hover:underline"
              >
                Sign Up
              </button>
            </div>
          </form>
        )}

        {tab === 'register' && (
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Full Legal Name / Entity</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Official Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold py-3 rounded-xl text-xs shadow-lg shadow-amber-500/20 transition-all"
            >
              Create Free Rightsholder Account
            </button>

            <div className="text-center text-xs text-slate-400 pt-2">
              Already registered?{' '}
              <button
                type="button"
                onClick={() => setTab('login')}
                className="text-amber-400 font-semibold hover:underline"
              >
                Log In
              </button>
            </div>
          </form>
        )}

        {tab === '2fa' && (
          <form onSubmit={handle2FA} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">6-Digit Security Code</label>
              <div className="relative">
                <Key className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="e.g. 123456"
                  value={twoFactorCode}
                  onChange={(e) => setTwoFactorCode(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs font-mono tracking-widest text-slate-100 focus:border-amber-400 focus:outline-none"
                  required
                />
              </div>
              <p className="text-[11px] text-slate-500 mt-1">Hint: Demo 2FA bypass code is 123456</p>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold py-3 rounded-xl text-xs shadow-lg shadow-amber-500/20 transition-all"
            >
              Verify & Enter Vault
            </button>
          </form>
        )}

        {tab === 'verify' && (
          <div className="text-center space-y-4">
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-left text-xs font-mono text-amber-300">
              <p>To: {email}</p>
              <p>Subject: DOO Media Vault Email Verification Code</p>
              <p className="mt-2 text-slate-300">Your single-use verification code is: <strong className="text-amber-400">882-910</strong></p>
            </div>

            <button
              onClick={handleVerify}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold py-3 rounded-xl text-xs flex items-center justify-center space-x-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Confirm & Activate Account</span>
            </button>
          </div>
        )}

        {tab === 'forgot' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Enter Account Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <button
              onClick={() => {
                showToast('Reset password link dispatched to ' + email);
                setTab('login');
              }}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold py-3 rounded-xl text-xs"
            >
              Send Password Reset Email
            </button>

            <button
              onClick={() => setTab('login')}
              className="w-full text-xs text-slate-400 hover:text-white"
            >
              Back to Login
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
