import type { CategoryId } from './categories';

import heroModernFloralCakeImg from '../assets/images/hero_modern_floral_cake_1796636721262.jpg';
import birthdayFloralImg from '../assets/images/product_birthday_cake_floral_1796636721714.jpg';
import chocolateVelvetImg from '../assets/images/product_chocolate_velvet_cake_1796636722411.jpg';
import kunafaPistachioImg from '../assets/images/product_kunafa_pistachio_1796636722952.jpg';
import baklavaAssortedImg from '../assets/images/product_baklava_assorted_1796636722886.jpg';
import occasionMinimalImg from '../assets/images/product_occasion_minimal_cake_1796636723666.jpg';
import bentoCakeSvg from '../assets/images/product_bento_cake.svg';
import cupcakeBoxSvg from '../assets/images/product_cupcake_box.svg';

export type StoryIconKey =
  | 'cake'
  | 'party'
  | 'bento'
  | 'chocolate'
  | 'kunafa'
  | 'baklava'
  | 'occasion'
  | 'award';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  coverImage?: string;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-modern',
    title: 'کیک مدرن',
    icon: 'cake',
    coverImage: heroModernFloralCakeImg,
    badge: 'محبوب',
    slides: [
      {
        id: 'st-1-1',
        headline: 'کیک‌های مدرن با گل‌آرایی و ورق طلا',
        caption: 'طراحی اختصاصی متناسب با تم جشن شما با خامه مخملی سبک و فیلینگ تازه.',
        accentLabel: 'کیک‌های مدرن کیک خاطره',
        targetProductId: 'khatereh-modern-floral',
        gradientClass: 'from-[#473311] via-[#8C6214] to-[#2F210B]',
      },
      {
        id: 'st-1-2',
        headline: 'سفارش‌سازی رنگ و طعم در زاهدان',
        caption: 'در صفحه محصول می‌توانید تم رنگی و وزن‌های نمونه کیک را بررسی و انتخاب کنید.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'khatereh-modern-floral',
        gradientClass: 'from-[#166273] via-[#1B879E] to-[#473311]',
      },
    ],
  },
  {
    id: 'story-birthday',
    title: 'کیک تولد',
    icon: 'party',
    coverImage: birthdayFloralImg,
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'کیک تولد دوطبقه ماکارون و رز',
        caption: 'ترکیب ماکارون‌های بادامی دست‌ساز، گل رز و خامه لطیف برای جشن‌های تولد.',
        accentLabel: 'کیک تولد',
        targetProductId: 'khatereh-birthday-macaron',
        gradientClass: 'from-[#5C2938] via-[#9E4962] to-[#3B1E28]',
      },
    ],
  },
  {
    id: 'story-kunafa',
    title: 'کنوفه داغ',
    icon: 'kunafa',
    coverImage: kunafaPistachioImg,
    badge: 'تازه',
    slides: [
      {
        id: 'st-3-1',
        headline: 'کنوفه پنیری گرم با پسته فراوان',
        caption: 'کادایف ترد برشته‌شده در کره همراه با پنیر کش‌دار و عطر گلاب و زعفران.',
        accentLabel: 'دسر گرم',
        targetProductId: 'khatereh-kunafa-cheese',
        gradientClass: 'from-[#5B4217] via-[#9E6E16] to-[#3B2A0E]',
      },
    ],
  },
  {
    id: 'story-baklava',
    title: 'باقلوا پسته',
    icon: 'baklava',
    coverImage: baklavaAssortedImg,
    slides: [
      {
        id: 'st-4-1',
        headline: 'باکس باقلوای دست‌ساز پسته و گردو',
        caption: 'لایه‌های نازک و ترد فیلو آغشته به شهد زعفران و عسل در بسته‌بندی هدیه.',
        accentLabel: 'شیرینی مجلسی',
        targetProductId: 'khatereh-baklava-box',
        gradientClass: 'from-[#522D10] via-[#9E5B24] to-[#3B200B]',
      },
    ],
  },
  {
    id: 'story-chocolate',
    title: 'کیک شکلاتی',
    icon: 'chocolate',
    coverImage: chocolateVelvetImg,
    slides: [
      {
        id: 'st-5-1',
        headline: 'گاناش شکلات بلژیکی و تمشک تازه',
        caption: 'اسفنج شکلاتی مرطوب با کرم فندق بوداده و دریپ گاناش براق.',
        accentLabel: 'طعم شکلاتی',
        targetProductId: 'khatereh-chocolate-hazelnut',
        gradientClass: 'from-[#473311] via-[#7A4424] to-[#2F210B]',
      },
    ],
  },
  {
    id: 'story-bento',
    title: 'بنتو کیک',
    icon: 'bento',
    coverImage: bentoCakeSvg,
    slides: [
      {
        id: 'st-6-1',
        headline: 'بنتو کیک سفارشی با متن دلخواه',
        caption: 'مینی کیک دونفره همراه با باکس روبان‌دار، شمع و قاشق چوبی برای سورپرایز.',
        accentLabel: 'هدیه دونفره',
        targetProductId: 'khatereh-bento-custom',
        gradientClass: 'from-[#7A3548] via-[#B67F18] to-[#473311]',
      },
    ],
  },
  {
    id: 'story-occasion',
    title: 'مناسبتی',
    icon: 'occasion',
    coverImage: occasionMinimalImg,
    slides: [
      {
        id: 'st-7-1',
        headline: 'کیک تاج گل برای سالگرد و نامزدی',
        caption: 'گل‌های خامه‌ای دست‌ساز با فیلینگ وانیل و تمشک برای مراسم‌های صمیمی.',
        accentLabel: 'کیک مناسبتی',
        targetProductId: 'khatereh-occasion-wreath',
        gradientClass: 'from-[#166273] via-[#1B879E] to-[#104754]',
      },
    ],
  },
  {
    id: 'story-certified',
    title: 'مدرک حرفه‌ای',
    icon: 'award',
    coverImage: cupcakeBoxSvg,
    slides: [
      {
        id: 'st-8-1',
        headline: 'تخصص و مهارت دارای مدرک بین‌المللی',
        caption: 'تمامی محصولات کیک خاطره با تکیه بر آموزش‌های بین‌المللی و فنی‌وحرفه‌ای آماده می‌شوند.',
        accentLabel: 'مزیت کیک خاطره · زاهدان',
        targetProductId: 'khatereh-cupcake-box',
        gradientClass: 'from-[#473311] via-[#976710] to-[#166273]',
      },
    ],
  },
];
