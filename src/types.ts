export type Language = 'en' | 'vi' | 'zh';
export type ThemeMode = 'dark' | 'light';

export type AssetType = 'image' | 'video' | 'music' | 'document' | 'audio';

export type AssetCategory =
  | 'Photography'
  | 'Artwork'
  | 'Video'
  | 'Music'
  | 'Document'
  | 'Design'
  | 'Legal Documents';

export type LicenseType =
  | 'All Rights Reserved'
  | 'Creative Commons'
  | 'Creative Commons (CC BY-NC)'
  | 'Commercial License'
  | 'Exclusive Royalty-Free'
  | 'Editorial Only';

export type WatermarkPosition =
  | 'bottom-right'
  | 'center'
  | 'bottom-left'
  | 'top-right'
  | 'top-left';

export interface CopyrightAsset {
  id: string;
  registrationId: string;
  title: string;
  description: string;
  type: AssetType;
  fileUrl: string;
  fileSize: string;
  mimeType: string;
  sha256Hash: string;
  timestamp: string;
  ownerName: string;
  ownerEmail: string;
  category: string;
  tags: string[];
  licenseType: LicenseType;
  status: 'Verified' | 'Pending Review' | 'Flagged' | 'Encrypted';
  watermarkEnabled: boolean;
  watermarkText?: string;
  watermarkPosition?: WatermarkPosition;
  exifData?: {
    camera?: string;
    dimensions?: string;
    resolution?: string;
    createdDate?: string;
    copyrightNotice?: string;
    author?: string;
  };
  viewsCount: number;
  downloadsCount: number;
  imageUrls?: string[];
  qrCodeUrl?: string;
}

export interface Certificate {
  certificateId: string;
  registrationId: string;
  assetTitle: string;
  assetType: AssetType;
  sha256Hash: string;
  ownerName: string;
  ownerEmail: string;
  issueDate: string;
  expirationDate: string;
  digitalSignature: string;
  blockchainRef: string;
  qrVerificationUrl: string;
  status: 'Active' | 'Revoked' | 'Transferred';
}

export interface DMCAReport {
  id: string;
  caseRef: string;
  complainantName: string;
  complainantEmail: string;
  copyrightWorkTitle: string;
  infringingUrl: string;
  infringingPlatform: string;
  status: 'Draft' | 'Sent' | 'Under Review' | 'Resolved' | 'Action Taken';
  createdAt: string;
  noticeText: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'User' | 'Creator' | 'Legal Admin' | 'System Admin' | 'Rightsholder';
  avatar: string;
  storageUsedMB: number;
  storageLimitMB: number;
  twoFactorEnabled: boolean;
  apiKey: string;
  registeredAssetsCount: number;
  tier: 'Free' | 'Pro Legal' | 'Enterprise' | 'Starter';
}

export interface AuditLog {
  id: string;
  timestamp: string;
  action: string;
  userEmail: string;
  ipAddress: string;
  status: 'Success' | 'Warning' | 'Failed';
}

export interface PricingPlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceYearly: number;
  storageGB: number;
  certificatesPerMonth: number;
  features: string[];
  popular?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  author: string;
  excerpt: string;
  content: string;
  readTime: string;
  image: string;
}

export interface Article {
  id: string | number;
  title: string;
  excerpt: string;
  content?: string;
  fullContent?: string;
  category: string;
  date: string;
  author: string;
  image?: string;
  imageUrl?: string;
  readTime?: string;
  caseId?: string;
  status?: string;
  photoCredit?: string;
  infringingImages?: string[];
}

export interface InfringementNoticeForm {
  complainantName: string;
  complainantEmail: string;
  workTitle: string;
  infringingUrl: string;
  platform: string;
}
