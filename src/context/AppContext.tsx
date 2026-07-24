import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  CopyrightAsset,
  Certificate,
  DMCAReport,
  UserProfile,
  AuditLog,
  Language,
  ThemeMode,
} from '../types';
import {
  INITIAL_USER,
  INITIAL_ASSETS,
  INITIAL_CERTIFICATES,
  INITIAL_DMCA_REPORTS,
  INITIAL_AUDIT_LOGS,
} from '../data/mockDatabase';
import { translations } from '../data/translations';
import { generateSHA256, generateRegistrationId, generateCaseRef } from '../utils/crypto';

export type PageTab =
  | 'home'
  | 'gallery'
  | 'dashboard'
  | 'verification'
  | 'dmca'
  | 'admin'
  | 'pricing'
  | 'knowledge'
  | 'watermark';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  activeTab: PageTab;
  setActiveTab: (tab: PageTab) => void;
  user: UserProfile | null;
  setUser: React.Dispatch<React.SetStateAction<UserProfile | null>>;
  isAuthOpen: boolean;
  setIsAuthOpen: (open: boolean) => void;
  assets: CopyrightAsset[];
  certificates: Certificate[];
  dmcaReports: DMCAReport[];
  auditLogs: AuditLog[];
  selectedAsset: CopyrightAsset | null;
  setSelectedAsset: (asset: CopyrightAsset | null) => void;
  selectedCert: Certificate | null;
  setSelectedCert: (cert: Certificate | null) => void;
  toast: string | null;
  showToast: (msg: string) => void;
  t: (key: keyof typeof translations['en']) => string;
  addAsset: (assetData: Omit<CopyrightAsset, 'id' | 'registrationId' | 'sha256Hash' | 'timestamp' | 'viewsCount' | 'downloadsCount'>) => Promise<CopyrightAsset>;
  addDMCAReport: (report: Omit<DMCAReport, 'id' | 'caseRef' | 'createdAt'>) => DMCAReport;
  deleteAsset: (id: string) => void;
  verifyByHashOrId: (query: string) => { asset?: CopyrightAsset; certificate?: Certificate } | null;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [activeTab, setActiveTab] = useState<PageTab>('home');
  const [user, setUser] = useState<UserProfile | null>(INITIAL_USER);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const [assets, setAssets] = useState<CopyrightAsset[]>(INITIAL_ASSETS);
  const [certificates, setCertificates] = useState<Certificate[]>(INITIAL_CERTIFICATES);
  const [dmcaReports, setDmcaReports] = useState<DMCAReport[]>(INITIAL_DMCA_REPORTS);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);

  const [selectedAsset, setSelectedAsset] = useState<CopyrightAsset | null>(null);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  const t = (key: keyof typeof translations['en']): string => {
    return translations[language][key] || translations['en'][key] || key;
  };

  const addAsset = async (
    data: Omit<CopyrightAsset, 'id' | 'registrationId' | 'sha256Hash' | 'timestamp' | 'viewsCount' | 'downloadsCount'>
  ): Promise<CopyrightAsset> => {
    const regId = generateRegistrationId();
    const hash = await generateSHA256(data.title + data.ownerName);
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC';

    const newAsset: CopyrightAsset = {
      ...data,
      id: `ast-${Date.now()}`,
      registrationId: regId,
      sha256Hash: hash,
      timestamp: now,
      viewsCount: 1,
      downloadsCount: 0,
    };

    const newCert: Certificate = {
      certificateId: `CERT-2026-${Math.floor(100000 + Math.random() * 900000)}`,
      registrationId: regId,
      assetTitle: data.title,
      assetType: data.type,
      sha256Hash: hash,
      ownerName: data.ownerName,
      ownerEmail: data.ownerEmail,
      issueDate: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      expirationDate: 'Perpetual (100 Years)',
      digitalSignature: `DOO_SEAL_RSA_4096_VERIFIED_${Math.random().toString(36).substring(2, 9)}`,
      blockchainRef: `0x${hash.substring(0, 20)}`,
      qrVerificationUrl: `https://doocopyright.github.io/verify?reg=${regId}`,
      status: 'Active',
    };

    setAssets((prev) => [newAsset, ...prev]);
    setCertificates((prev) => [newCert, ...prev]);

    // Log Audit
    const log: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: now,
      action: `Asset "${data.title.substring(0, 25)}..." Registered (${regId})`,
      userEmail: data.ownerEmail,
      ipAddress: '150.249.192.11 (Tokyo, JP)',
      status: 'Success',
    };
    setAuditLogs((prev) => [log, ...prev]);

    if (user) {
      setUser((prevUser) =>
        prevUser
          ? {
              ...prevUser,
              registeredAssetsCount: prevUser.registeredAssetsCount + 1,
            }
          : null
      );
    }

    showToast(`Asset "${data.title}" successfully registered and timestamped!`);
    return newAsset;
  };

  const addDMCAReport = (reportData: Omit<DMCAReport, 'id' | 'caseRef' | 'createdAt'>): DMCAReport => {
    const caseRef = generateCaseRef();
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC';

    const newReport: DMCAReport = {
      ...reportData,
      id: `dmca-${Date.now()}`,
      caseRef,
      createdAt: now,
    };

    setDmcaReports((prev) => [newReport, ...prev]);

    const log: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: now,
      action: `DMCA Notice Dispatched (${caseRef})`,
      userEmail: reportData.complainantEmail,
      ipAddress: '150.249.192.11 (Tokyo, JP)',
      status: 'Success',
    };
    setAuditLogs((prev) => [log, ...prev]);

    showToast(`DMCA Notice ${caseRef} created successfully`);
    return newReport;
  };

  const deleteAsset = (id: string) => {
    setAssets((prev) => prev.filter((a) => a.id !== id));
    showToast('Asset removed from database');
  };

  const verifyByHashOrId = (query: string) => {
    const q = query.trim().toLowerCase();
    if (!q) return null;

    const asset = assets.find(
      (a) =>
        a.registrationId.toLowerCase() === q ||
        a.sha256Hash.toLowerCase() === q ||
        a.id.toLowerCase() === q
    );

    const certificate = certificates.find(
      (c) =>
        c.registrationId.toLowerCase() === q ||
        c.sha256Hash.toLowerCase() === q ||
        c.certificateId.toLowerCase() === q
    );

    if (asset || certificate) {
      return { asset, certificate };
    }
    return null;
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        theme,
        toggleTheme,
        activeTab,
        setActiveTab,
        user,
        setUser,
        isAuthOpen,
        setIsAuthOpen,
        assets,
        certificates,
        dmcaReports,
        auditLogs,
        selectedAsset,
        setSelectedAsset,
        selectedCert,
        setSelectedCert,
        toast,
        showToast,
        t,
        addAsset,
        addDMCAReport,
        deleteAsset,
        verifyByHashOrId,
      }}
    >
      <div className={theme === 'dark' ? 'dark' : ''}>{children}</div>
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
