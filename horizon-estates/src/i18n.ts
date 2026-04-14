import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        properties: 'Properties',
        about: 'About',
        contact: 'Contact',
        login: 'Login'
      },
      hero: {
        title: 'Defining the Horizon of Luxury Living',
        subtitle: 'Curated estates for those who seek the extraordinary. Experience architectural excellence and unparalleled comfort.',
        cta_view: 'View Properties',
        cta_contact: 'Contact Us'
      },
      home: {
        featured: 'Featured Estates',
        featured_sub: 'A selection of our most prestigious properties currently available.',
        why_us: 'Why Horizon Estates?',
        why_us_sub: 'We provide more than just a transaction; we provide a gateway to your new lifestyle.',
        testimonials: 'Client Testimonials',
        testimonials_sub: 'What our distinguished clients say about their experience with Horizon Estates.',
        contact_cta: 'Ready to find your dream home?',
        contact_cta_btn: 'Get in Touch',
        contact_cta_sub: 'Our advisors are ready to guide you through our exclusive portfolio of luxury estates.'
      },
      properties: {
        title: 'Our Exclusive Portfolio',
        subtitle: 'Discover a curated selection of the world\'s most prestigious properties, from beachfront villas to urban penthouses.',
        filter_city: 'All Cities',
        filter_price: 'Price Range',
        filter_type: 'Property Type',
        beds: 'Beds',
        baths: 'Baths',
        sqm: 'sqm',
        results: 'Showing {{count}} exceptional properties',
        sort_by: 'Sort by',
        featured: 'Featured',
        details: 'Details',
        explore: 'Explore Property'
      },
      destinations: {
        title: 'Global Destinations',
        subtitle: 'Explore our exclusive portfolio across the world\'s most prestigious locations.'
      },
      stats: {
        sold: 'Properties Sold',
        clients: 'Happy Clients',
        cities: 'Cities Covered',
        experience: 'Years Experience'
      },
      why_us: {
        secure: 'Secure Investment',
        secure_desc: 'Rigorous legal vetting for every property in our portfolio.',
        premium: 'Premium Portfolio',
        premium_desc: 'Exclusive access to off-market luxury estates and developments.',
        expert: 'Expert Guidance',
        expert_desc: 'Over 25 years of experience in high-end real estate markets.',
        bespoke: 'Bespoke Service',
        bespoke_desc: 'Tailored property search and concierge services for our clients.'
      },
      common: {
        view_all: 'View All Properties',
        scroll: 'Scroll',
        years_excellence: 'Years of Excellence',
        excellence: 'Excellence in every detail',
        get_in_touch: 'Get in Touch',
        search_placeholder: 'Search by name or location...',
        no_results: 'No properties found',
        adjust_filters: 'Try adjusting your filters to find what you\'re looking for.',
        clear_filters: 'Clear all filters',
        years_trust: 'Years of Trust'
      },
      about: {
        title: 'Our Legacy of Excellence',
        subtitle: 'Founded in 1998, Horizon Estates has grown from a boutique agency to a global leader in luxury real estate.',
        p1: 'At Horizon Estates, we believe that luxury is not just a price point, but an experience. For over two decades, we have been the trusted advisors for the world\'s most discerning property buyers and sellers.',
        p2: 'Our journey began with a simple mission: to provide an unparalleled level of service in the high-end real estate market. Today, with offices in Dubai, Istanbul, and London, we continue to redefine the standards of professional excellence.',
        p3: 'We don\'t just sell properties; we curate lifestyles. Our team of expert advisors brings together deep market knowledge, architectural appreciation, and a commitment to discretion that is essential in the world of luxury assets.',
        integrity: 'Integrity',
        integrity_desc: 'Honesty and transparency are the cornerstones of every relationship we build.',
        excellence: 'Excellence',
        excellence_desc: 'We strive for perfection in every detail, from property selection to closing.',
        discretion: 'Discretion',
        discretion_desc: 'Protecting our clients\' privacy is our highest priority in every transaction.',
        global: 'Global Reach',
        global_desc: 'Our international network provides access to the world\'s most exclusive markets.',
        team_title: 'Meet Our Leadership',
        team_subtitle: 'A team of dedicated professionals with a shared passion for exceptional real estate.'
      },
      contact: {
        title: 'Get in Touch',
        subtitle: 'Our advisors are available worldwide to assist you with your luxury real estate needs.',
        form_name: 'Full Name',
        form_email: 'Email Address',
        form_phone: 'Phone Number',
        form_subject: 'Subject',
        form_message: 'Your Message',
        form_submit: 'Send Message',
        info_title: 'Contact Information',
        office_dubai: 'Dubai Office',
        office_istanbul: 'Istanbul Office',
        office_london: 'London Office',
        inquire: 'Inquire About Property',
        schedule: 'Schedule a Viewing',
        direct: 'Direct Contact',
        office_line: 'Office Line',
        sales_dept: 'Sales Department'
      },
      details: {
        back: 'Back to Collection',
        asking_price: 'Asking Price',
        bedrooms: 'Bedrooms',
        bathrooms: 'Bathrooms',
        area: 'Area (sqm)',
        built: 'Built Year',
        description: 'Property Description',
        features: 'Key Features & Amenities',
        location: 'Location',
        virtual_tour: 'Virtual 3D Tour',
        start_tour: 'Start 3D Experience',
        not_found: 'Property not found',
        back_to_props: 'Back to properties'
      }
    }
  },
  ar: {
    translation: {
      nav: {
        home: 'الرئيسية',
        properties: 'العقارات',
        about: 'من نحن',
        contact: 'اتصل بنا',
        login: 'تسجيل الدخول'
      },
      hero: {
        title: 'تحديد أفق الحياة الفاخرة',
        subtitle: 'عقارات مختارة لمن يبحثون عن غير العادي. اختبر التميز المعماري والراحة التي لا تضاهى.',
        cta_view: 'عرض العقارات',
        cta_contact: 'اتصل بنا'
      },
      home: {
        featured: 'عقارات مميزة',
        featured_sub: 'مجموعة مختارة من أرقى عقاراتنا المتاحة حالياً.',
        why_us: 'لماذا هورايزن إستيتس؟',
        why_us_sub: 'نحن نقدم أكثر من مجرد معاملة؛ نحن نقدم بوابة لأسلوب حياتك الجديد.',
        testimonials: 'شهادات العملاء',
        testimonials_sub: 'ماذا يقول عملاؤنا المتميزون عن تجربتهم مع هورايزن إستيتس.',
        contact_cta: 'هل أنت مستعد للعثور على منزل أحلامك؟',
        contact_cta_btn: 'تواصل معنا',
        contact_cta_sub: 'مستشارونا مستعدون لإرشادك عبر محفظتنا الحصرية من العقارات الفاخرة.'
      },
      properties: {
        title: 'محفظتنا الحصرية',
        subtitle: 'اكتشف مجموعة مختارة من أرقى العقارات في العالم، من الفيلات الشاطئية إلى البنتهاوس الحضرية.',
        filter_city: 'جميع المدن',
        filter_price: 'نطاق السعر',
        filter_type: 'نوع العقار',
        beds: 'غرف',
        baths: 'حمامات',
        sqm: 'م٢',
        results: 'عرض {{count}} عقارات استثنائية',
        sort_by: 'ترتيب حسب',
        featured: 'المميزة',
        details: 'التفاصيل',
        explore: 'استكشف العقار'
      },
      destinations: {
        title: 'وجهات عالمية',
        subtitle: 'استكشف محفظتنا الحصرية عبر أرقى المواقع في العالم.'
      },
      stats: {
        sold: 'عقارات مباعة',
        clients: 'عملاء سعداء',
        cities: 'مدن مغطاة',
        experience: 'سنوات خبرة'
      },
      why_us: {
        secure: 'استثمار آمن',
        secure_desc: 'تدقيق قانوني صارم لكل عقار في محفظتنا.',
        premium: 'محفظة متميزة',
        premium_desc: 'وصول حصري للعقارات الفاخرة والمشاريع غير المعروضة في السوق.',
        expert: 'توجيه الخبراء',
        expert_desc: 'أكثر من 25 عاماً من الخبرة في أسواق العقارات الراقية.',
        bespoke: 'خدمة مخصصة',
        bespoke_desc: 'بحث مخصص عن العقارات وخدمات كونسيرج لعملائنا.'
      },
      common: {
        view_all: 'عرض جميع العقارات',
        scroll: 'مرر لأسفل',
        years_excellence: 'سنوات من التميز',
        excellence: 'التميز في كل تفصيل',
        get_in_touch: 'تواصل معنا',
        search_placeholder: 'ابحث بالاسم أو الموقع...',
        no_results: 'لم يتم العثور على عقارات',
        adjust_filters: 'حاول تعديل الفلاتر للعثور على ما تبحث عنه.',
        clear_filters: 'مسح جميع الفلاتر',
        years_trust: 'سنوات من الثقة'
      },
      about: {
        title: 'إرثنا من التميز',
        subtitle: 'تأسست هورايزن إستيتس في عام 1998، ونمت من وكالة صغيرة إلى رائد عالمي في العقارات الفاخرة.',
        p1: 'في هورايزن إستيتس، نؤمن بأن الفخامة ليست مجرد سعر، بل هي تجربة. لأكثر من عقدين، كنا المستشارين الموثوقين لأكثر مشتري وبائعي العقارات تميزاً في العالم.',
        p2: 'بدأت رحلتنا بمهمة بسيطة: تقديم مستوى لا مثيل له من الخدمة في سوق العقارات الراقية. اليوم، مع مكاتب في دبي وإسطنبول ولندن، نواصل إعادة تحديد معايير التميز المهني.',
        p3: 'نحن لا نبيع العقارات فحسب؛ نحن ننظم أساليب الحياة. يجمع فريقنا من المستشارين الخبراء بين المعرفة العميقة بالسوق، والتقدير المعماري، والالتزام بالسرية الضرورية في عالم الأصول الفاخرة.',
        integrity: 'النزاهة',
        integrity_desc: 'الصدق والشفافية هما حجر الزاوية في كل علاقة نبنيها.',
        excellence: 'التميز',
        excellence_desc: 'نحن نسعى جاهدين للكمال في كل تفصيل، من اختيار العقار إلى الإغلاق.',
        discretion: 'السرية',
        discretion_desc: 'حماية خصوصية عملائنا هي أولويتنا القصوى في كل معاملة.',
        global: 'الانتشار العالمي',
        global_desc: 'توفر شبكتنا الدولية الوصول إلى أكثر الأسواق حصرية في العالم.',
        team_title: 'تعرف على قيادتنا',
        team_subtitle: 'فريق من المحترفين المتفانين مع شغف مشترك بالعقارات الاستثنائية.'
      },
      contact: {
        title: 'تواصل معنا',
        subtitle: 'مستشارونا متاحون في جميع أنحاء العالم لمساعدتك في احتياجاتك العقارية الفاخرة.',
        form_name: 'الاسم الكامل',
        form_email: 'البريد الإلكتروني',
        form_phone: 'رقم الهاتف',
        form_subject: 'الموضوع',
        form_message: 'رسالتك',
        form_submit: 'إرسال الرسالة',
        info_title: 'معلومات الاتصال',
        office_dubai: 'مكتب دبي',
        office_istanbul: 'مكتب إسطنبول',
        office_london: 'مكتب لندن',
        inquire: 'استفسر عن العقار',
        schedule: 'جدولة موعد للمعاينة',
        direct: 'اتصال مباشر',
        office_line: 'خط المكتب',
        sales_dept: 'قسم المبيعات'
      },
      details: {
        back: 'العودة للمجموعة',
        asking_price: 'السعر المطلوب',
        bedrooms: 'غرف النوم',
        bathrooms: 'الحمامات',
        area: 'المساحة (م٢)',
        built: 'سنة البناء',
        description: 'وصف العقار',
        features: 'الميزات والمرافق الرئيسية',
        location: 'الموقع',
        virtual_tour: 'جولة افتراضية ثلاثية الأبعاد',
        start_tour: 'ابدأ التجربة ثلاثية الأبعاد',
        not_found: 'العقار غير موجود',
        back_to_props: 'العودة للعقارات'
      }
    }
  },
  tr: {
    translation: {
      nav: {
        home: 'Anasayfa',
        properties: 'Emlaklar',
        about: 'Hakkımızda',
        contact: 'İletişim',
        login: 'Giriş Yap'
      },
      hero: {
        title: 'Lüks Yaşamın Ufkunu Tanımlıyoruz',
        subtitle: 'Sıra dışı olanı arayanlar için küratörlüğünde mülkler. Mimari mükemmelliği ve benzersiz konforu deneyimleyin.',
        cta_view: 'Emlakları Görüntüle',
        cta_contact: 'Bize Ulaşın'
      },
      home: {
        featured: 'Öne Çıkan Emlaklar',
        featured_sub: 'Şu anda mevcut olan en prestijli mülklerimizden bir seçki.',
        why_us: 'Neden Horizon Estates?',
        why_us_sub: 'Sadece bir işlemden fazlasını sunuyoruz; yeni yaşam tarzınıza bir kapı açıyoruz.',
        testimonials: 'Müşteri Yorumları',
        testimonials_sub: 'Seçkin müşterilerimizin Horizon Estates deneyimleri hakkındaki görüşleri.',
        contact_cta: 'Hayalinizdeki evi bulmaya hazır mısınız?',
        contact_cta_btn: 'İletişime Geçin',
        contact_cta_sub: 'Danışmanlarımız, lüks emlak portföyümüz aracılığıyla size rehberlik etmeye hazır.'
      },
      properties: {
        title: 'Özel Portföyümüz',
        subtitle: 'Sahil villalarından şehir içi penthouse\'lara kadar dünyanın en prestijli mülklerinden seçilmiş bir koleksiyonu keşfedin.',
        filter_city: 'Tüm Şehirler',
        filter_price: 'Fiyat Aralığı',
        filter_type: 'Emlak Tipi',
        beds: 'Yatak',
        baths: 'Banyo',
        sqm: 'm²',
        results: '{{count}} olağanüstü mülk gösteriliyor',
        sort_by: 'Sırala',
        featured: 'Öne Çıkan',
        details: 'Detaylar',
        explore: 'Emlak Detayları'
      },
      destinations: {
        title: 'Küresel Destinasyonlar',
        subtitle: 'Dünyanın en prestijli lokasyonlarındaki özel portföyümüzü keşfedin.'
      },
      stats: {
        sold: 'Satılan Mülkler',
        clients: 'Mutlu Müşteriler',
        cities: 'Kapsanan Şehirler',
        experience: 'Yıllık Deneyim'
      },
      why_us: {
        secure: 'Güvenli Yatırım',
        secure_desc: 'Portföyümüzdeki her mülk için titiz yasal inceleme.',
        premium: 'Premium Portföy',
        premium_desc: 'Pazar dışı lüks emlaklara ve projelere özel erişim.',
        expert: 'Uzman Rehberliği',
        expert_desc: 'Üst düzey emlak piyasalarında 25 yılı aşkın deneyim.',
        bespoke: 'Size Özel Hizmet',
        bespoke_desc: 'Müşterilerimiz için özel mülk arama ve konsiyerj hizmetleri.'
      },
      common: {
        view_all: 'Tüm Emlakları Görüntüle',
        scroll: 'Kaydır',
        years_excellence: 'Yıllık Mükemmellik',
        excellence: 'Her detayda mükemmellik',
        get_in_touch: 'İletişime Geçin',
        search_placeholder: 'İsim veya konuma göre ara...',
        no_results: 'Mülk bulunamadı',
        adjust_filters: 'Aradığınızı bulmak için filtreleri ayarlamayı deneyin.',
        clear_filters: 'Tüm filtreleri temizle',
        years_trust: 'Yıllık Güven'
      },
      about: {
        title: 'Mükemmellik Mirasımız',
        subtitle: '1998 yılında kurulan Horizon Estates, butik bir acenteden lüks emlakta küresel bir lidere dönüştü.',
        p1: 'Horizon Estates\'te lüksün sadece bir fiyat noktası değil, bir deneyim olduğuna inanıyoruz. Yirmi yılı aşkın süredir dünyanın en seçkin mülk alıcıları ve satıcıları için güvenilir danışmanlar olduk.',
        p2: 'Yolculuğumuz basit bir misyonla başladı: üst düzey emlak piyasasında benzersiz bir hizmet seviyesi sunmak. Bugün Dubai, İstanbul ve Londra\'daki ofislerimizle profesyonel mükemmellik standartlarını yeniden tanımlamaya devam ediyoruz.',
        p3: 'Sadece mülk satmıyoruz; yaşam tarzları küratörlüğü yapıyoruz. Uzman danışman ekibimiz, derin piyasa bilgisini, mimari takdiri ve lüks varlıklar dünyasında temel olan gizlilik taahhüdünü bir araya getiriyor.',
        integrity: 'Dürüstlük',
        integrity_desc: 'Dürüstlük ve şeffaflık, kurduğumuz her ilişkinin temel taşıdır.',
        excellence: 'Mükemmellik',
        excellence_desc: 'Mülk seçiminden kapanışa kadar her detayda mükemmellik için çabalıyoruz.',
        discretion: 'Gizlilik',
        discretion_desc: 'Müşterilerimizin gizliliğini korumak her işlemde en yüksek önceliğimizdir.',
        global: 'Küresel Erişim',
        global_desc: 'Uluslararası ağımız dünyanın en seçkin pazarlarına erişim sağlar.',
        team_title: 'Liderliğimizle Tanışın',
        team_subtitle: 'Sıra dışı emlak tutkusunu paylaşan kendini adamış profesyonellerden oluşan bir ekip.'
      },
      contact: {
        title: 'İletişime Geçin',
        subtitle: 'Danışmanlarımız lüks emlak ihtiyaçlarınızda size yardımcı olmak için dünya çapında hizmetinizdedir.',
        form_name: 'Ad Soyad',
        form_email: 'E-posta Adresi',
        form_phone: 'Telefon Numarası',
        form_subject: 'Konu',
        form_message: 'Mesajınız',
        form_submit: 'Mesaj Gönder',
        info_title: 'İletişim Bilgileri',
        office_dubai: 'Dubai Ofisi',
        office_istanbul: 'İstanbul Ofisi',
        office_london: 'Londra Ofisi',
        inquire: 'Emlak Hakkında Bilgi Alın',
        schedule: 'Randevu Alın',
        direct: 'Doğrudan İletişim',
        office_line: 'Ofis Hattı',
        sales_dept: 'Satış Departmanı'
      },
      details: {
        back: 'Koleksiyona Dön',
        asking_price: 'İstenen Fiyat',
        bedrooms: 'Yatak Odası',
        bathrooms: 'Banyo',
        area: 'Alan (m²)',
        built: 'Yapım Yılı',
        description: 'Emlak Açıklaması',
        features: 'Temel Özellikler ve İmkanlar',
        location: 'Konum',
        virtual_tour: 'Sanal 3D Tur',
        start_tour: '3D Deneyimi Başlat',
        not_found: 'Emlak bulunamadı',
        back_to_props: 'Emlaklara dön'
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
