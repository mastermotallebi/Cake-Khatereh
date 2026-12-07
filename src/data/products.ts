import type { CategoryId } from './categories';

import heroModernFloralCakeImg from '../assets/images/hero_modern_floral_cake_1796636721262.jpg';
import birthdayFloralImg from '../assets/images/product_birthday_cake_floral_1796636721714.jpg';
import chocolateVelvetImg from '../assets/images/product_chocolate_velvet_cake_1796636722411.jpg';
import kunafaPistachioImg from '../assets/images/product_kunafa_pistachio_1796636722952.jpg';
import baklavaAssortedImg from '../assets/images/product_baklava_assorted_1796636722886.jpg';
import occasionMinimalImg from '../assets/images/product_occasion_minimal_cake_1796636723666.jpg';
import bentoCakeSvg from '../assets/images/product_bento_cake.svg';
import saffronCakeSvg from '../assets/images/product_saffron_cake_modern.svg';
import baklavaRollSvg from '../assets/images/product_pistachio_baklava_roll.svg';
import kunafaChocSvg from '../assets/images/product_kunafa_lotus_chocolate.svg';
import cupcakeBoxSvg from '../assets/images/product_cupcake_box.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'khatereh-modern-floral',
    title: 'کیک مدرن خامه‌ای با گل‌آرایی و ورق طلا (نمونه سفارشی)',
    englishModel: 'Modern Floral Signature Cake',
    brandName: 'Cake Khatereh',
    categoryId: 'modern-cakes',
    categoryLabel: 'کیک‌های مدرن و سفارشی',
    image: heroModernFloralCakeImg,
    gallery: [heroModernFloralCakeImg, occasionMinimalImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب‌ترین',
    bestSellerRank: 1,
    shortDescription:
      'کیک مدرن بلند با کاور خامه سوئیسی مخملی، گل‌آرایی رز و اکالیپتوس و جزئیات ورق طلای خوراکی (قیمت و مشخصات نمونه).',
    fullDescription:
      'این مدل نمونه، سبک شاخص کارگاه کیک خاطره در زاهدان را نمایش می‌دهد؛ طراحی مینیمال و امروزی با امکان تغییر رنگ خامه، نوع گل‌آرایی، متن دلخواه و انتخاب فیلینگ متناسب با سلیقه مهمان‌ها و استانداردهای حرفه‌ای شیرینی‌پزی.',
    variants: [
      {
        id: 'modern-ivory-1500',
        label: 'خامه عاجی و رز صورتی · ۱.۵ کیلوگرم',
        colorName: 'عاجی و رز صورتی',
        colorHex: '#E8A2B0',
        optionGroupLabel: 'وزن نمونه و تعداد برش',
        optionValue: '۱.۵ کیلوگرم (مناسب ۸ تا ۱۰ نفر)',
        price: 1180000,
        originalPrice: 1320000,
        stock: 6,
        image: heroModernFloralCakeImg,
      },
      {
        id: 'modern-teal-2500',
        label: 'تم فیروزه‌ای و طلایی · ۲.۵ کیلوگرم',
        colorName: 'عاجی و برگ فیروزه‌ای',
        colorHex: '#1F8396',
        optionGroupLabel: 'وزن نمونه و تعداد برش',
        optionValue: '۲.۵ کیلوگرم (مناسب ۱۵ تا ۱۸ نفر)',
        price: 1890000,
        originalPrice: 2050000,
        stock: 4,
        image: heroModernFloralCakeImg,
      },
      {
        id: 'modern-terracotta-3500',
        label: 'سفارش دوطبقه مجلسی · ۳.۵ کیلوگرم',
        colorName: 'تراکوتا و طلایی',
        colorHex: '#B3472A',
        optionGroupLabel: 'وزن نمونه و تعداد برش',
        optionValue: '۳.۵ کیلوگرم دوطبقه (۲۰ تا ۲۵ نفر)',
        price: 2680000,
        stock: 0,
        image: heroModernFloralCakeImg,
      },
    ],
    specs: [
      { label: 'بافت و اسفنج نمونه', value: 'اسفنج وانیلی یا شکلاتی پخت تازه روز' },
      { label: 'فیلینگ پیشنهادی', value: 'موز، گردو، کرم پنیری یا پرالین فندق' },
      { label: 'روکش و تزیین', value: 'باترکریم سوئیسی سبک، گل‌آرایی و ورق طلای خوراکی' },
      { label: 'سفارش‌سازی', value: 'تغییر رنگ تم، متن و جزئیات طبق سلیقه مشتری در زاهدان' },
      { label: 'استاندارد تولید', value: 'تهیه شده با مهارت دارای مدرک بین‌المللی و فنی‌وحرفه‌ای' },
    ],
    faqs: [
      {
        question: 'آیا امکان تغییر رنگ خامه و طعم فیلینگ در سفارش این مدل وجود دارد؟',
        answer:
          'بله، در کیک‌های سفارشی کیک خاطره می‌توانید تم رنگی روکش، نوع گل‌آرایی، نوشته روی کیک و طعم فیلینگ را پیش از آماده‌سازی با هماهنگی انتخاب کنید.',
      },
      {
        question: 'چند روز پیش از مراسم بهتر است سفارش کیک مدرن ثبت شود؟',
        answer:
          'برای کیک‌های سفارشی با طراحی خاص، ثبت هماهنگی حداقل ۲ تا ۳ روز پیش از تاریخ مراسم پیشنهاد می‌شود (اطلاعات موجودی در این صفحه صرفاً جهت پیش‌نمایش است).',
      },
    ],
  },
  {
    id: 'khatereh-birthday-macaron',
    title: 'کیک تولد دوطبقه ماکارون و رز فرانسوی (نمونه)',
    englishModel: 'Two-Tier Birthday Macaron Cake',
    brandName: 'Cake Khatereh',
    categoryId: 'birthday-cakes',
    categoryLabel: 'کیک تولد',
    image: birthdayFloralImg,
    gallery: [birthdayFloralImg, heroModernFloralCakeImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'کیک تولد',
    bestSellerRank: 2,
    shortDescription:
      'کیک تولد دوطبقه با روکش خامه مخملی، ماکارون‌های فرانسوی دست‌ساز و تزیین گل و پاشش طلایی.',
    fullDescription:
      'گزینه‌ای چشم‌نواز برای جشن‌های تولد خانوادگی و مهمانی‌های ویژه در زاهدان. ترکیب ماکارون‌های لطیف بادامی با خامه متعادل و کم‌شیرین، طعمی ماندگار برای میز جشن می‌سازد.',
    variants: [
      {
        id: 'bday-blush-2500',
        label: 'رز پودری و وانیل · ۲.۵ کیلوگرم',
        colorName: 'رز پودری و عاجی',
        colorHex: '#E2839A',
        optionGroupLabel: 'وزن نمونه و ابعاد',
        optionValue: '۲.۵ کیلوگرم دوطبقه (۱۵ تا ۱۸ نفر)',
        price: 1980000,
        originalPrice: 2200000,
        stock: 5,
        image: birthdayFloralImg,
      },
      {
        id: 'bday-gold-3500',
        label: 'کرمی و طلایی · ۳.۵ کیلوگرم',
        colorName: 'کرمی و ورق طلا',
        colorHex: '#C8922E',
        optionGroupLabel: 'وزن نمونه و ابعاد',
        optionValue: '۳.۵ کیلوگرم دوطبقه (۲۲ تا ۲۵ نفر)',
        price: 2740000,
        stock: 3,
        image: birthdayFloralImg,
      },
    ],
    specs: [
      { label: 'ساختار کیک', value: 'دوطبقه با تکیه‌گاه ایمن برای حمل‌ونقل' },
      { label: 'تزیینات روی کیک', value: 'ماکارون فرانسوی، گل رز و پاشش طلایی خوراکی' },
      { label: 'فیلینگ پیشنهادی', value: 'توت‌فرنگی و وانیل یا کارامل نمکی و گردو' },
      { label: 'مخاطب و کاربرد', value: 'مناسب جشن‌های تولد خانوادگی و مهمانی‌ها' },
    ],
    faqs: [
      {
        question: 'آیا طبقه بالا و پایین می‌توانند طعم متفاوتی داشته باشند؟',
        answer:
          'بله، در کیک‌های دوطبقه امکان انتخاب طعم اسفنج و فیلینگ متفاوت برای هر طبقه وجود دارد.',
      },
    ],
  },
  {
    id: 'khatereh-chocolate-hazelnut',
    title: 'کیک شکلاتی گاناش بلژیکی، فندق و تمشک تازه (نمونه)',
    englishModel: 'Belgian Chocolate Berry Cake',
    brandName: 'Cake Khatereh',
    categoryId: 'birthday-cakes',
    categoryLabel: 'کیک تولد',
    image: chocolateVelvetImg,
    gallery: [chocolateVelvetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'کیک شکلاتی غنی با گاناش دریپ شکلات تلخ، فندق تست‌شده و تمشک تازه همراه با جزئیات طلایی.',
    fullDescription:
      'برای دوستداران طعم اصیل کاکائو و شکلات تلخ متعادل. لایه‌های کیک مرطوب شکلاتی با کرم فندق و سس گاناش براق پوشیده شده و با میوه‌های تازه فصل تزیین می‌شود.',
    variants: [
      {
        id: 'choc-dark-1200',
        label: 'شکلات تلخ ۶۰٪ · ۱.۲ کیلوگرم',
        colorName: 'شکلات تلخ',
        colorHex: '#3D231A',
        optionGroupLabel: 'وزن نمونه',
        optionValue: '۱.۲ کیلوگرم (۶ تا ۸ نفر)',
        price: 940000,
        originalPrice: 1060000,
        stock: 7,
        image: chocolateVelvetImg,
      },
      {
        id: 'choc-milk-2000',
        label: 'شکلات شیری و فندق · ۲ کیلوگرم',
        colorName: 'شکلات فندقی',
        colorHex: '#6E412D',
        optionGroupLabel: 'وزن نمونه',
        optionValue: '۲ کیلوگرم (۱۲ تا ۱۴ نفر)',
        price: 1520000,
        stock: 4,
        image: chocolateVelvetImg,
      },
    ],
    specs: [
      { label: 'نوع شکلات', value: 'شکلات تلخ و شیری با درصد کاکائوی متعادل' },
      { label: 'مغز میانی', value: 'فندق بوداده خردشده و کرم شکلاتی' },
      { label: 'تزیین رویه', value: 'میوه تازه، فندق کامل و برگ طلای خوراکی' },
      { label: 'شیرینی', value: 'متعادل و غیرزننده مناسب تمام سنین' },
    ],
    faqs: [
      {
        question: 'بهترین دمای نگهداری و سرو کیک گاناش چیست؟',
        answer:
          'کیک را در یخچال نگهداری کنید و حدود ۲۰ دقیقه پیش از برش در دمای محیط قرار دهید تا بافت گاناش و اسفنج کاملاً نرم و لطیف شود.',
      },
    ],
  },
  {
    id: 'khatereh-kunafa-cheese',
    title: 'کنوفه پنیری گرم با پسته سبز و گلبرگ گل محمدی (نمونه)',
    englishModel: 'Artisanal Pistachio Kunafa',
    brandName: 'Cake Khatereh',
    categoryId: 'kunafa',
    categoryLabel: 'کنوفه',
    image: kunafaPistachioImg,
    gallery: [kunafaPistachioImg, kunafaChocSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'تازه‌پخت',
    bestSellerRank: 4,
    shortDescription:
      'کنوفه ترد با رشته‌های طلایی کادایف کره‌ای، مغز پنیر کش‌دار بدون نمک، شربت معطر و پسته آسیاب‌شده.',
    fullDescription:
      'کنوفه پنیری کیک خاطره با ترکیب رشته‌های طلایی و ترد کادایف، کره حیوانی معطر و لایه میانی پنیر مخصوص کش‌دار آماده می‌شود و بلافاصله با شربت زعفران و گلاب و پودر پسته سبز تکمیل می‌گردد.',
    variants: [
      {
        id: 'kunafa-single-350',
        label: 'تک‌نفره گرم · ۳۵۰ گرم',
        colorName: 'پسته و گل محمدی',
        colorHex: '#63923C',
        optionGroupLabel: 'اندازه سینی نمونه',
        optionValue: 'تک‌نفره (۳۵۰ گرم)',
        price: 295000,
        originalPrice: 340000,
        stock: 15,
        image: kunafaPistachioImg,
      },
      {
        id: 'kunafa-family-900',
        label: 'سینی خانوادگی · ۹۰۰ گرم',
        colorName: 'پسته فراوان و زعفران',
        colorHex: '#C88B2B',
        optionGroupLabel: 'اندازه سینی نمونه',
        optionValue: 'سینی ۴ نفره (۹۰۰ گرم)',
        price: 690000,
        stock: 8,
        image: kunafaPistachioImg,
      },
    ],
    specs: [
      { label: 'خمیر پایه', value: 'رشته‌های تازه کادایف برشته‌شده با کره' },
      { label: 'مغز میانی', value: 'پنیر تازه کم‌نمک کش‌دار یا خامه' },
      { label: 'شهد و عطر', value: 'شربت سبک زعفران، هل و گلاب' },
      { label: 'تزیین', value: 'پسته سبز خردشده و گلبرگ گل محمدی' },
    ],
    faqs: [
      {
        question: 'اگر کنوفه پس از تحویل خنک شده باشد، چطور دوباره ترد و کش‌دار شود؟',
        answer:
          'کافی است چند دقیقه داخل فر یا تابه درب‌دار با حرارت ملایم گرم شود تا هم رشته‌های کادایف تردی خود را بازیابند و هم پنیر میانی کاملاً کش‌دار شود.',
      },
    ],
  },
  {
    id: 'khatereh-baklava-box',
    title: 'باکس باقلوای دست‌ساز پسته و گردو با شهد زعفرانی (نمونه)',
    englishModel: 'Assorted Pistachio & Walnut Baklava',
    brandName: 'Cake Khatereh',
    categoryId: 'baklava',
    categoryLabel: 'باقلوا',
    image: baklavaAssortedImg,
    gallery: [baklavaAssortedImg, baklavaRollSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'جعبه‌چینی لوکس از باقلوای لوزی گردو و باقلوای لوله‌ای پسته با لایه‌های نازک فیلو و شهد عسل و زعفران.',
    fullDescription:
      'باقلوای دست‌ساز کیک خاطره با لایه‌های متعدد و بسیار نازک خمیر فیلو، کره صاف‌شده و مغز پسته و گردوی تازه تهیه می‌شود تا در هر لقمه تردی خمیر و عطر زعفران را هم‌زمان تجربه کنید.',
    variants: [
      {
        id: 'bak-box-500',
        label: 'باکس هدیه ۵۰۰ گرمی',
        colorName: 'طلایی پسته و گردو',
        colorHex: '#C88B2B',
        optionGroupLabel: 'وزن بسته نمونه',
        optionValue: '۵۰۰ گرم (حدود ۱۴ تا ۱۶ قطعه)',
        price: 540000,
        originalPrice: 610000,
        stock: 12,
        image: baklavaAssortedImg,
      },
      {
        id: 'bak-box-1000',
        label: 'باکس مجلسی ۱ کیلوگرمی',
        colorName: 'پسته ممتاز',
        colorHex: '#598636',
        optionGroupLabel: 'وزن بسته نمونه',
        optionValue: '۱ کیلوگرم (حدود ۳۰ قطعه)',
        price: 1020000,
        stock: 7,
        image: baklavaAssortedImg,
      },
    ],
    specs: [
      { label: 'خمیر', value: 'خمیر فیلو چندلایه ترد و سبک' },
      { label: 'مغز داخل باقلوا', value: 'ترکیب پسته سبز و گردوی تازه' },
      { label: 'شهد', value: 'شربت زعفران و عسل با شیرینی متعادل' },
      { label: 'بسته‌بندی', value: 'جعبه کادویی مقاوم مناسب مهمانی و هدیه' },
    ],
    faqs: [
      {
        question: 'بهترین روش نگهداری باقلوا برای حفظ تردی خمیر چیست؟',
        answer:
          'باقلوا را در ظرف دربسته در دمای خنک و خشک (دور از رطوبت یخچال) نگهداری کنید تا لایه‌های فیلو تا چند روز کاملاً ترد بمانند.',
      },
    ],
  },
  {
    id: 'khatereh-occasion-wreath',
    title: 'کیک مناسبتی تاج گل خامه‌ای و تمشک (نمونه)',
    englishModel: 'Botanical Wreath Occasion Cake',
    brandName: 'Cake Khatereh',
    categoryId: 'occasion-cakes',
    categoryLabel: 'کیک مناسبتی',
    image: occasionMinimalImg,
    gallery: [occasionMinimalImg, heroModernFloralCakeImg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'کیک مناسبتی تک‌طبقه با بافت خامه راه‌راه، تاج گل‌های خامه‌ای دست‌ساز و عطر وانیل و تمشک.',
    fullDescription:
      'انتخابی ظریف برای جشن‌های سالگرد، بله‌برون، روز مادر و دورهمی‌های صمیمی. تمام گل‌های روی تاج با ماسوره و خامه فرم‌گرفته دست‌ساز اجرا می‌شوند.',
    variants: [
      {
        id: 'occ-ivory-1200',
        label: 'عاجی و سبز مریم‌گلی · ۱.۲ کیلوگرم',
        colorName: 'عاجی و مریم‌گلی',
        colorHex: '#9EB19A',
        optionGroupLabel: 'وزن نمونه',
        optionValue: '۱.۲ کیلوگرم (۶ تا ۸ نفر)',
        price: 960000,
        originalPrice: 1080000,
        stock: 5,
        image: occasionMinimalImg,
      },
      {
        id: 'occ-rose-2000',
        label: 'رز ملایم و طلایی · ۲ کیلوگرم',
        colorName: 'رز وانیلی',
        colorHex: '#DDA1AF',
        optionGroupLabel: 'وزن نمونه',
        optionValue: '۲ کیلوگرم (۱۲ تا ۱۴ نفر)',
        price: 1480000,
        stock: 4,
        image: occasionMinimalImg,
      },
    ],
    specs: [
      { label: 'سبک تزیین', value: 'پایپینگ گل‌های خامه‌ای دست‌ساز' },
      { label: 'پایه کیک', value: 'وانیل کلاسیک یا ردولوت' },
      { label: 'فیلینگ', value: 'کرم ماسکارپونه و مارمالاد خانگی تمشک' },
      { label: 'مناسبت‌ها', value: 'سالگرد، نامزدی، مهمانی‌های خانوادگی' },
    ],
    faqs: [
      {
        question: 'آیا روی کیک امکان نوشتن جمله کوتاه یا تاریخ وجود دارد؟',
        answer:
          'بله، در فضای میانی تاج گل می‌توان متن یا تاریخ کوتاه دلخواه را با شکلات یا خامه نوشت.',
      },
    ],
  },
  {
    id: 'khatereh-bento-custom',
    title: 'بنتو کیک (مینی کیک) سفارشی با متن و طراحی دلخواه (نمونه)',
    englishModel: 'Custom Mini Bento Cake',
    brandName: 'Cake Khatereh',
    categoryId: 'modern-cakes',
    categoryLabel: 'کیک‌های مدرن و سفارشی',
    image: bentoCakeSvg,
    gallery: [bentoCakeSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'مینی کیک دونفره درون باکس هدیه همراه با شمع و قاشق چوبی، مناسب سورپرایزهای صمیمی و فوری.',
    fullDescription:
      'بنتو کیک‌های جمع‌وجور با وزن حدود ۴۰۰ گرم، انتخابی محبوب برای تولدهای دونفره، تبریک‌های صمیمی و هدیه‌های ناگهانی با طراحی مینیمال و رنگ‌بندی دلخواه.',
    variants: [
      {
        id: 'bento-pastel-400',
        label: 'تم پاستلی وانیلی · ۴۰۰ گرم',
        colorName: 'صورتی پاستلی',
        colorHex: '#E07D94',
        optionGroupLabel: 'بسته‌بندی نمونه',
        optionValue: '۴۰۰ گرم (۲ تا ۳ نفر) + باکس و شمع',
        price: 385000,
        originalPrice: 430000,
        stock: 10,
        image: bentoCakeSvg,
      },
      {
        id: 'bento-choc-400',
        label: 'تم شکلاتی · ۴۰۰ گرم',
        colorName: 'شکلاتی کاراملی',
        colorHex: '#6E412D',
        optionGroupLabel: 'بسته‌بندی نمونه',
        optionValue: '۴۰۰ گرم (۲ تا ۳ نفر) + باکس و شمع',
        price: 410000,
        stock: 8,
        image: bentoCakeSvg,
      },
    ],
    specs: [
      { label: 'وزن نمونه', value: 'حدود ۴۰۰ تا ۴۵۰ گرم' },
      { label: 'قطر کیک', value: '۱۰ تا ۱۲ سانتی‌متر' },
      { label: 'متعلقات بسته', value: 'باکس هدیه، روبان، شمع و قاشق چوبی' },
      { label: 'طراحی', value: 'نوشته کوتاه و طرح مینیمال طبق سلیقه شما' },
    ],
    faqs: [
      {
        question: 'چه متنی روی بنتو کیک زیباتر اجرا می‌شود؟',
        answer:
          'جملات کوتاه ۲ تا ۵ کلمه‌ای به دلیل ابعاد ۱۰ سانتی‌متری سطح کیک، وضوح و زیبایی بیشتری روی بنتو کیک دارند.',
      },
    ],
  },
  {
    id: 'khatereh-baklava-roll',
    title: 'باقلوای لوله‌ای پسته و زعفران (بورما) در بسته هدیه (نمونه)',
    englishModel: 'Pistachio Saffron Rolled Baklava',
    brandName: 'Cake Khatereh',
    categoryId: 'baklava',
    categoryLabel: 'باقلوا',
    image: baklavaRollSvg,
    gallery: [baklavaRollSvg, baklavaAssortedImg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'باقلوای رول‌شده پرمغز با پسته سبز کامل، عطر زعفران و لایه‌های ترد و طلایی.',
    fullDescription:
      'رول‌های ترد باقلوا با تراکم بالای مغز پسته سبز و میزان شیرینی کنترل‌شده؛ گزینه‌ای ایده‌آل برای پذیرایی در کنار چای و قهوه.',
    variants: [
      {
        id: 'bak-roll-500',
        label: 'بسته ۵۰۰ گرمی پسته کامل',
        colorName: 'سبز پسته و طلایی',
        colorHex: '#63923C',
        optionGroupLabel: 'وزن بسته نمونه',
        optionValue: '۵۰۰ گرم در ظرف دربسته',
        price: 590000,
        stock: 11,
        image: baklavaRollSvg,
      },
    ],
    specs: [
      { label: 'شکل ظاهری', value: 'رول برش‌خورده تک‌نفره' },
      { label: 'مغز اصلی', value: 'پسته سبز دست‌چین‌شده' },
      { label: 'طعم‌دهنده', value: 'زعفران دم‌کرده و هل سبز' },
    ],
    faqs: [],
  },
  {
    id: 'khatereh-kunafa-chocolate',
    title: 'کنوفه شکلاتی و فندق با سس گاناش گرم (نمونه)',
    englishModel: 'Chocolate Hazelnut Kunafa',
    brandName: 'Cake Khatereh',
    categoryId: 'kunafa',
    categoryLabel: 'کنوفه',
    image: kunafaChocSvg,
    gallery: [kunafaChocSvg, kunafaPistachioImg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'ترکیب مدرن رشته‌های ترد کادایف با کرم شکلات فندقی گرم، سس شکلات و خرده‌پسته.',
    fullDescription:
      'نسخه‌ای متفاوت از کنوفه کلاسیک برای علاقه‌مندان به دسرهای شکلاتی؛ بدون شربت سنگین و با کرم شکلات فندقی غلیظ در لایه میانی.',
    variants: [
      {
        id: 'kunafa-choc-400',
        label: 'سینی تک‌نفره بزرگ · ۴۰۰ گرم',
        colorName: 'شکلات و کادایف طلایی',
        colorHex: '#4B281B',
        optionGroupLabel: 'اندازه سینی نمونه',
        optionValue: '۴۰۰ گرم (۱ تا ۲ نفر)',
        price: 335000,
        originalPrice: 375000,
        stock: 9,
        image: kunafaChocSvg,
      },
    ],
    specs: [
      { label: 'مغز میانی', value: 'کرم شکلات فندقی گرم' },
      { label: 'رویه', value: 'سس گاناش شکلات و پودر پسته' },
      { label: 'پیشنهاد سرو', value: 'گرم در کنار قهوه ترک یا اسپرسو' },
    ],
    faqs: [],
  },
  {
    id: 'khatereh-saffron-pistachio',
    title: 'کیک مدرن زعفرانی و پسته با دریپ خامه‌ای (نمونه)',
    englishModel: 'Saffron Pistachio Modern Cake',
    brandName: 'Cake Khatereh',
    categoryId: 'modern-cakes',
    categoryLabel: 'کیک‌های مدرن و سفارشی',
    image: saffronCakeSvg,
    gallery: [saffronCakeSvg],
    hasVariants: true,
    shortDescription:
      'کیک معطر زعفرانی با خامه سبک هل و گلاب، مغز پسته سبز و تزیین گل رز.',
    fullDescription:
      'الهام‌گرفته از طعم‌های اصیل ایرانی در قالبی مدرن و مجلسی. اسفنج لطیف زعفرانی همراه با کرم وانیلی و پسته خردشده، طعمی آشنا و دلنشین برای مهمانی‌های خانوادگی در زاهدان می‌آفریند.',
    variants: [
      {
        id: 'saf-1500',
        label: 'زعفران و پسته · ۱.۵ کیلوگرم',
        colorName: 'زعفرانی طلایی',
        colorHex: '#D49B35',
        optionGroupLabel: 'وزن نمونه',
        optionValue: '۱.۵ کیلوگرم (۸ تا ۱۰ نفر)',
        price: 1120000,
        stock: 6,
        image: saffronCakeSvg,
      },
      {
        id: 'saf-2500',
        label: 'زعفران و پسته مجلسی · ۲.۵ کیلوگرم',
        colorName: 'زعفرانی و فیروزه‌ای',
        colorHex: '#1F8396',
        optionGroupLabel: 'وزن نمونه',
        optionValue: '۲.۵ کیلوگرم (۱۵ نفر)',
        price: 1790000,
        stock: 4,
        image: saffronCakeSvg,
      },
    ],
    specs: [
      { label: 'عطر و طعم پایه', value: 'زعفران قائنات، هل سبز و گلاب ملایم' },
      { label: 'فیلینگ', value: 'کرم پنیری سبک و مغز پسته بوداده' },
      { label: 'مناسبت پیشنهادی', value: 'مهمانی‌های خانوادگی، عید و هدیه' },
    ],
    faqs: [],
  },
  {
    id: 'khatereh-cupcake-box',
    title: 'باکس کاپ‌کیک مناسبتی و تولد با طعم‌های ترکیبی (نمونه)',
    englishModel: 'Assorted Occasion Cupcake Box',
    brandName: 'Cake Khatereh',
    categoryId: 'occasion-cakes',
    categoryLabel: 'کیک مناسبتی',
    image: cupcakeBoxSvg,
    gallery: [cupcakeBoxSvg],
    hasVariants: true,
    shortDescription:
      'باکس کاپ‌کیک‌های مغزدار وانیلی، شکلاتی و ردولوت با پایپینگ خامه و تزیین مناسبتی.',
    fullDescription:
      'گزینه‌ای کاربردی برای جشن‌های مدرسه، جلسات، دورهمی‌ها و هدیه‌های مناسبتی با قابلیت سفارش رنگ کرم و تاپر هماهنگ با تم مراسم شما.',
    variants: [
      {
        id: 'cup-6',
        label: 'باکس ۶ عددی ترکیبی',
        colorName: 'ترکیب رز، وانیل و شکلات',
        colorHex: '#E07D94',
        optionGroupLabel: 'تعداد در باکس نمونه',
        optionValue: '۶ عدد کاپ‌کیک مغزدار',
        price: 420000,
        stock: 14,
        image: cupcakeBoxSvg,
      },
      {
        id: 'cup-12',
        label: 'باکس ۱۲ عددی مهمانی',
        colorName: 'تم رنگ سفارشی',
        colorHex: '#B3472A',
        optionGroupLabel: 'تعداد در باکس نمونه',
        optionValue: '۱۲ عدد کاپ‌کیک مغزدار',
        price: 790000,
        originalPrice: 860000,
        stock: 9,
        image: cupcakeBoxSvg,
      },
    ],
    specs: [
      { label: 'طعم‌ها', value: 'وانیل، شکلات تلخ و ردولوت با مغز کرم یا کارامل' },
      { label: 'کاور', value: 'خامه فرم‌گرفته یا کرم‌چیز سبک' },
      { label: 'سفارش‌سازی', value: 'انتخاب رنگ و تاپر اسم یا عدد تولد' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
