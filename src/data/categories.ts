export type CategoryId =
  | 'all'
  | 'modern-cakes'
  | 'birthday-cakes'
  | 'occasion-cakes'
  | 'kunafa'
  | 'baklava';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام کیک‌ها، کنوفه‌ها و باقلواهای نمونه در فروشگاه کیک خاطره زاهدان',
  },
  {
    id: 'modern-cakes',
    title: 'کیک‌های مدرن و سفارشی',
    shortTitle: 'کیک مدرن',
    description: 'کیک‌های خامه‌ای مدرن، بنتو کیک و طراحی سفارشی بر اساس تم و سلیقه شما',
  },
  {
    id: 'birthday-cakes',
    title: 'کیک تولد',
    shortTitle: 'کیک تولد',
    description: 'کیک‌های تولد تک‌طبقه و دوطبقه با فیلینگ‌های متنوع و تزیین دست‌ساز',
  },
  {
    id: 'occasion-cakes',
    title: 'کیک مناسبتی',
    shortTitle: 'مناسبتی',
    description: 'کیک‌های سالگرد، نامزدی، دورهمی خانوادگی و باکس‌های کاپ‌کیک هدیه',
  },
  {
    id: 'kunafa',
    title: 'کنوفه',
    shortTitle: 'کنوفه',
    description: 'کنوفه تازه با خمیر کادایف طلایی، مغز پنیری یا شکلاتی و پسته',
  },
  {
    id: 'baklava',
    title: 'باقلوا',
    shortTitle: 'باقلوا',
    description: 'باقلوای دست‌ساز پسته و گردو با لایه‌های ترد فیلو و شهد زعفرانی',
  },
];
