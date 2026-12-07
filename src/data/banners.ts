import type { CategoryId } from './categories';

import heroModernFloralCakeImg from '../assets/images/hero_modern_floral_cake_1796636721262.jpg';
import birthdayFloralImg from '../assets/images/product_birthday_cake_floral_1796636721714.jpg';
import chocolateVelvetImg from '../assets/images/product_chocolate_velvet_cake_1796636722411.jpg';
import kunafaPistachioImg from '../assets/images/product_kunafa_pistachio_1796636722952.jpg';
import baklavaAssortedImg from '../assets/images/product_baklava_assorted_1796636722886.jpg';
import occasionMinimalImg from '../assets/images/product_occasion_minimal_cake_1796636723666.jpg';
import bentoCakeSvg from '../assets/images/product_bento_cake.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-modern-cakes',
    eyebrow: 'کارگاه تخصصی کیک خاطره · زاهدان',
    title: 'کیک‌های مدرن و سفارشی برای لحظه‌های ماندگار',
    subtitle:
      'طراحی خلاقانه متناسب با سلیقه شما، با مواد اولیه تازه و پشتوانه مدرک بین‌المللی و فنی‌وحرفه‌ای',
    ctaLabel: 'مشاهده کیک شاخص',
    targetProductId: 'khatereh-modern-floral',
    image: heroModernFloralCakeImg,
    gradientBg: 'from-[#473311] via-[#7A571A] to-[#2F210B]',
  },
  {
    id: 'slide-birthday',
    eyebrow: 'جشن تولد و مناسبت‌های خانوادگی',
    title: 'کیک‌های تولد تک‌طبقه و دوطبقه با تزیین دست‌ساز',
    subtitle:
      'امکان انتخاب تم رنگ، ماکارون، گل‌آرایی و طعم فیلینگ متناسب با مهمان‌های جشن شما در زاهدان',
    ctaLabel: 'بررسی کیک‌های تولد',
    targetProductId: 'khatereh-birthday-macaron',
    image: birthdayFloralImg,
    gradientBg: 'from-[#5C2938] via-[#8B4258] to-[#3B1E28]',
  },
  {
    id: 'slide-kunafa-baklava',
    eyebrow: 'دسرهای گرم و شیرینی‌های سنتی مدرن',
    title: 'کنوفه پنیری تازه و باقلوای پسته با شهد زعفران',
    subtitle:
      'پخت تازه با کره، کادایف طلایی، لایه‌های ترد فیلو و پسته فراوان برای دورهمی‌ها و هدیه',
    ctaLabel: 'مشاهده منوی کنوفه',
    targetCategory: 'kunafa',
    image: kunafaPistachioImg,
    gradientBg: 'from-[#144E5C] via-[#1B6E82] to-[#473311]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-modern',
    tag: 'طراحی اختصاصی',
    title: 'کیک‌های مدرن و بنتو',
    subtitle: 'مینیمال و مطابق سلیقه شما',
    categoryId: 'modern-cakes',
    image: bentoCakeSvg,
    surfaceGradient: 'from-[#8C6214] via-[#A9771E] to-[#4E360C]',
  },
  {
    id: 'quad-birthday',
    tag: 'جشن و شادی',
    title: 'کیک‌های تولد',
    subtitle: 'وانیلی، شکلاتی و دوطبقه',
    categoryId: 'birthday-cakes',
    image: chocolateVelvetImg,
    surfaceGradient: 'from-[#8E3A52] via-[#AF506A] to-[#522130]',
  },
  {
    id: 'quad-kunafa',
    tag: 'پخت تازه و گرم',
    title: 'کنوفه پنیری و شکلاتی',
    subtitle: 'کادایف طلایی و پسته سبز',
    categoryId: 'kunafa',
    image: kunafaPistachioImg,
    surfaceGradient: 'from-[#166273] via-[#1D8096] to-[#0E434F]',
  },
  {
    id: 'quad-baklava',
    tag: 'هدیه و پذیرایی',
    title: 'باقلوای پسته و گردو',
    subtitle: 'لایه ترد فیلو با شهد زعفران',
    categoryId: 'baklava',
    image: baklavaAssortedImg,
    surfaceGradient: 'from-[#8A4D1D] via-[#B0662A] to-[#522D10]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'sp-1', name: 'Modern Cakes', subtitle: 'کیک‌های مدرن با خامه مخملی' },
  { id: 'sp-2', name: 'Birthday Tiers', subtitle: 'کیک تولد تک‌طبقه و دوطبقه' },
  { id: 'sp-3', name: 'Pistachio Kunafa', subtitle: 'کنوفه گرم با پنیر کش‌دار و پسته' },
  { id: 'sp-4', name: 'Saffron Baklava', subtitle: 'باقلوای دست‌ساز با شهد زعفرانی' },
  { id: 'sp-5', name: 'Bento Cakes', subtitle: 'مینی کیک‌های سورپرایز دونفره' },
  { id: 'sp-6', name: 'Certified Craft', subtitle: 'مدرک بین‌المللی و فنی‌وحرفه‌ای' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'sp-7', name: 'Belgian Ganache', subtitle: 'روکش و فیلینگ شکلات غنی' },
  { id: 'sp-8', name: 'Floral Piping', subtitle: 'تاج گل‌های خامه‌ای دست‌ساز' },
  { id: 'sp-9', name: 'Custom Themes', subtitle: 'سفارش‌سازی رنگ و متن دلخواه' },
  { id: 'sp-10', name: 'Zahedan Studio', subtitle: 'تهیه و سفارش تازه در زاهدان' },
  { id: 'sp-11', name: 'Gift Cupcakes', subtitle: 'باکس کاپ‌کیک جشن و مهمانی' },
  { id: 'sp-12', name: 'Fresh Ingredients', subtitle: 'استفاده از مواد اولیه مرغوب و تازه' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-occasion',
    title: 'کیک‌های مناسبتی و سالگرد',
    subtitle: 'طراحی ظریف تاج گل، ماکارون و طعم‌های متعادل',
    categoryId: 'occasion-cakes',
    image: occasionMinimalImg,
  },
  {
    id: 'spot-baklava',
    title: 'باکس باقلوا و کنوفه مهمانی',
    subtitle: 'ترد و معطر با پسته سبز و زعفران برای پذیرایی',
    categoryId: 'baklava',
    image: baklavaAssortedImg,
  },
];
