import logoImg from '../assets/images/cake_khatereh_logo.jpg';

export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  location: string;
  credential: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'cake_khatereh',
  persianName: 'کیک خاطره',
  latinName: 'Cake Khatereh',
  domainTitle: 'کیک‌های مدرن و سفارشی، کنوفه و باقلوا',
  location: 'زاهدان، سیستان و بلوچستان',
  credential: 'دارای مدرک بین‌المللی و فنی‌وحرفه‌ای کیک و شیرینی‌پزی',
  slogan: 'هر برش، یک خاطره شیرین',
  description:
    'پیش‌نمایش فروشگاه اینترنتی کیک خاطره در زاهدان؛ تهیه و فروش انواع کیک‌های مدرن و سفارشی، کیک تولد، کیک مناسبتی، کنوفه و باقلوا با تمرکز بر طراحی خلاقانه، کیفیت مواد اولیه و سفارش‌سازی متناسب با سلیقه شما همراه با مدرک بین‌المللی و فنی‌وحرفه‌ای.',
  previewNotice:
    'پیش‌نمایش طراحی؛ محصولات، وزن‌ها، قیمت‌ها و موجودی نمایش‌شده نمونه هستند.',
  logoUrl: logoImg,
  palette: {
    primary: '#b67f18',
    primaryHover: '#976710',
    primarySoft: 'rgba(207, 160, 52, 0.16)',
    secondary: '#1b879e',
    background: '#fcf9f2',
    surface: '#ffffff',
    surfaceAlt: '#f7f0df',
    text: '#2b2112',
    muted: '#6e5f47',
    border: '#eadfc8',
    dark: '#473311',
    darkElevated: '#5b4217',
  },
  searchKeywords: [
    'کیک تولد',
    'کیک مدرن',
    'کیک مناسبتی',
    'کنوفه پسته',
    'باقلوا',
    'بنتو کیک',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
