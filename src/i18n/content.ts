export type Lang = 'tr' | 'en'

export interface Content {
  seo: {
    title: string
    description: string
    keywords: string
    ogTitle: string
    ogDescription: string
  }
  nav: { links: { label: string; href: string }[]; cta: string }
  hero: {
    eyebrow: string
    titleBefore: string
    titleHighlight: string
    titleAfter: string
    lead: string
    ctaPrimary: string
    ctaSecondary: string
    stats: { value: string; label: string }[]
    floating: { title: string; sub: string }[]
    marquee: string
  }
  services: {
    eyebrow: string
    titleBefore: string
    titleHighlight: string
    titleAfter: string
    subtitle: string
    items: { title: string; desc: string; tags: string[]; icon: string }[]
  }
  solutions: {
    eyebrow: string
    titleBefore: string
    titleHighlight: string
    titleAfter: string
    intro: string
    features: { title: string; desc: string }[]
    archTag: string
    nodes: string[]
    archNote: string
    impact: { value: string; label: string }[]
  }
  process: {
    eyebrow: string
    titleBefore: string
    titleHighlight: string
    titleAfter: string
    subtitle: string
    steps: { no: string; title: string; desc: string }[]
  }
  contact: {
    eyebrow: string
    titleBefore: string
    titleHighlight: string
    titleAfter: string
    desc: string
    info: { label: string; value: string; href: string }[]
    form: {
      name: string
      namePh: string
      email: string
      emailPh: string
      service: string
      project: string
      projectPh: string
      submit: string
    }
    services: string[]
    successTitle: string
    successDesc: string
  }
  footer: {
    brandDesc: string
    columns: { title: string; links: string[] }[]
    rights: string
    legal: string[]
  }
}

export const tr: Content = {
  seo: {
    title: 'Arsoware | Web Sitesi, Mobil Uygulama ve Size Özel Yazılım Çözümleri',
    description:
      'Arsoware; firmalar için web siteleri, mobil uygulamalar, e-ticaret ve size özel yazılım mimarileri geliştiren dijital çözüm ortağıdır. Hazır kalıplar değil, ihtiyaçlarınıza göre tasarlanan büyümeye hazır çözümler.',
    keywords:
      'Arsoware, yazılım şirketi, web sitesi yapımı, web tasarım, mobil uygulama geliştirme, e-ticaret yazılımı, kurumsal yazılım, yazılım mimarisi, dijital dönüşüm, özel yazılım, SaaS, UI UX tasarım, iOS uygulama, Android uygulama, dijital çözümler, İstanbul yazılım firması',
    ogTitle: 'Arsoware | Web, Mobil ve Size Özel Yazılım Çözümleri',
    ogDescription:
      'Firmalar için web siteleri, mobil uygulamalar ve size özel yazılım mimarileri. İhtiyaçlarınıza göre tasarlanan, büyümeye hazır dijital çözümler.',
  },
  nav: {
    links: [
      { label: 'Hizmetler', href: '#services' },
      { label: 'Çözümler', href: '#solutions' },
      { label: 'Süreç', href: '#process' },
      { label: 'İletişim', href: '#contact' },
    ],
    cta: 'Teklif Al',
  },
  hero: {
    eyebrow: 'Dijital Çözüm Ortağınız',
    titleBefore: 'Firmanızın',
    titleHighlight: 'dijital geleceğini',
    titleAfter: 'uçtan uca inşa ediyoruz.',
    lead: 'Web siteleri, mobil uygulamalar ve kurumsal sistemler… Sadece ürün değil, işinize özel dijital mimariler kuruyoruz. İhtiyaçlarınıza göre tasarlanan, büyümeye hazır çözümlerle markanızı bir adım öne taşıyoruz.',
    ctaPrimary: 'Projeni Başlat',
    ctaSecondary: 'Çözümlerimizi Keşfet',
    stats: [
      { value: '120+', label: 'Tamamlanan proje' },
      { value: '8 yıl', label: 'Sektör deneyimi' },
      { value: '%99.9', label: 'Uptime & performans' },
    ],
    floating: [
      { title: 'Web Platformu', sub: 'Yayında · %100 skor' },
      { title: 'Mobil Uygulama', sub: 'iOS & Android' },
      { title: 'Size Özel Mimari', sub: 'Ölçeklenebilir · Güvenli' },
    ],
    marquee:
      'Web Tasarım • Mobil Uygulama • E-Ticaret • UI/UX • Kurumsal Yazılım • Yazılım Mimarisi • Size Özel Çözümler • Dijital Dönüşüm • SEO • Bakım & Destek • ',
  },
  services: {
    eyebrow: 'Hizmetlerimiz',
    titleBefore: 'Fikirden yayına,',
    titleHighlight: 'tek ekip',
    titleAfter: '',
    subtitle:
      'Web, mobil ve tüm dijital çözümleri uçtan uca üstleniyoruz. Hazır kalıplar değil; işinize özel tasarlanmış, büyümeye hazır çözümler üretiyoruz.',
    items: [
      {
        title: 'Kurumsal Web Siteleri',
        desc: 'Markanızı en iyi şekilde yansıtan, hızlı açılan ve arama motorlarında öne çıkan modern web siteleri.',
        tags: ['Hızlı', 'Mobil Uyumlu', 'Arama Motoru Dostu'],
        icon: 'web',
      },
      {
        title: 'Mobil Uygulamalar',
        desc: 'iOS ve Android’de kusursuz çalışan, kullanıcılarınızın keyifle kullanacağı akıcı mobil uygulamalar.',
        tags: ['iOS & Android', 'Akıcı Deneyim', 'Yüksek Performans'],
        icon: 'mobile',
      },
      {
        title: 'E-Ticaret Çözümleri',
        desc: 'Daha çok satış getiren, yönetimi kolay ve büyümeye hazır online mağaza deneyimleri.',
        tags: ['Yüksek Dönüşüm', 'Kolay Yönetim', 'Güvenli Ödeme'],
        icon: 'cart',
      },
      {
        title: 'Yazılım Mimarisi & Danışmanlık',
        desc: 'Sadece uygulama ya da site değil; ihtiyaçlarınıza göre tasarlanan, büyümeye hazır dijital mimariler kuruyoruz.',
        tags: ['Size Özel', 'Ölçeklenebilir', 'Uzun Ömürlü'],
        icon: 'arch',
      },
      {
        title: 'Kurumsal Yazılım & Sistemler',
        desc: 'İş süreçlerinizi hızlandıran, verimliliği artıran özel yönetim panelleri ve dijital sistemler.',
        tags: ['Otomasyon', 'Verimlilik', 'Size Özel'],
        icon: 'code',
      },
      {
        title: 'Marka & Arayüz Deneyimi',
        desc: 'Kullanıcılarınızı etkileyen, akılda kalıcı ve dönüşüm getiren arayüz ve deneyim tasarımı.',
        tags: ['Modern Tasarım', 'Kullanıcı Odaklı', 'Dönüşüm'],
        icon: 'design',
      },
    ],
  },
  solutions: {
    eyebrow: 'Neden Arsoware?',
    titleBefore: 'Sadece uygulama değil,',
    titleHighlight: 'size özel mimari',
    titleAfter: 'kuruyoruz.',
    intro:
      'İşinizi dinliyor, ihtiyaçlarınıza özel bir dijital mimari tasarlıyoruz. Web, mobil ve kurumsal sistemleriniz tek bir bütün gibi, uyum içinde ve büyümeye hazır çalışır.',
    features: [
      { title: 'Size Özel Mimari', desc: 'Hazır kalıplar değil; işinize ve hedeflerinize göre kurgulanan çözümler.' },
      { title: 'Hız & Performans', desc: 'Saniyeler değil, milisaniyelerle ölçülen akıcı bir kullanıcı deneyimi.' },
      { title: 'Şeffaf Süreç', desc: 'Her aşamada canlı demo, net iletişim ve düzenli ilerleme raporları.' },
      { title: 'Uçtan Uca Sahiplik', desc: 'Fikirden yayına, bakımdan büyümeye kadar tek muhatap Arsoware.' },
    ],
    archTag: 'Size Özel Dijital Mimari',
    nodes: ['Web Sitesi', 'Mobil Uygulama', 'E-Ticaret', 'Yönetim Paneli', 'Entegrasyonlar'],
    archNote: 'İhtiyaçlarınıza göre tasarlanır, tek bir bütün gibi uyum içinde çalışır.',
    impact: [
      { value: '%98', label: 'Müşteri memnuniyeti' },
      { value: '7/24', label: 'Destek & izleme' },
      { value: '2x', label: 'Daha hızlı büyüme' },
    ],
  },
  process: {
    eyebrow: 'Çalışma Sürecimiz',
    titleBefore: 'Net,',
    titleHighlight: 'öngörülebilir',
    titleAfter: 've şeffaf',
    subtitle: 'Her projede aynı disiplinli süreci uygular, her adımda sizi bilgilendiririz.',
    steps: [
      { no: '01', title: 'Keşif & Strateji', desc: 'İhtiyaçlarınızı analiz eder, hedefleri ve kapsamı netleştiririz.' },
      { no: '02', title: 'Tasarım & Prototip', desc: 'Kullanıcı deneyimini önce tasarlar, tıklanabilir prototiple onaylarız.' },
      { no: '03', title: 'Geliştirme', desc: 'Sprint bazlı, test odaklı geliştirme ile ürünü hayata geçiririz.' },
      { no: '04', title: 'Yayın & Büyüme', desc: 'Canlıya alır, performansı izler ve sürekli iyileştiririz.' },
    ],
  },
  contact: {
    eyebrow: 'İletişim',
    titleBefore: 'Bir sonraki',
    titleHighlight: 'dijital projeniz',
    titleAfter: 'için konuşalım.',
    desc: 'Fikrinizi anlatın, size en uygun çözümü ve yol haritasını 48 saat içinde sunalım. İlk görüşme ücretsizdir.',
    info: [
      { label: 'E-posta', value: 'merhaba@arsoware.com', href: 'mailto:merhaba@arsoware.com' },
      { label: 'Telefon', value: '+90 (212) 000 00 00', href: 'tel:+902120000000' },
      { label: 'Konum', value: 'İstanbul, Türkiye', href: '#' },
    ],
    form: {
      name: 'Ad Soyad',
      namePh: 'Adınız',
      email: 'E-posta',
      emailPh: 'ornek@firma.com',
      service: 'Hizmet',
      project: 'Projeniz',
      projectPh: 'Kısaca anlatın...',
      submit: 'Teklif İste',
    },
    services: ['Web Sitesi', 'Mobil Uygulama', 'E-Ticaret', 'Yazılım Mimarisi', 'Kurumsal Yazılım', 'Diğer'],
    successTitle: 'Teşekkürler, {name}!',
    successDesc: 'Talebiniz alındı. Ekibimiz en kısa sürede sizinle iletişime geçecek.',
  },
  footer: {
    brandDesc:
      'Firmalar için web, mobil ve tüm dijital çözümleri tek çatı altında geliştiren yazılım şirketi.',
    columns: [
      { title: 'Hizmetler', links: ['Web Siteleri', 'Mobil Uygulamalar', 'E-Ticaret', 'Yazılım Mimarisi', 'Size Özel Çözümler'] },
      { title: 'Şirket', links: ['Hakkımızda', 'Çözümlerimiz', 'Süreç', 'Kariyer', 'İletişim'] },
      { title: 'İletişim', links: ['merhaba@arsoware.com', '+90 (212) 000 00 00', 'İstanbul, Türkiye'] },
    ],
    rights: 'Tüm hakları saklıdır.',
    legal: ['Gizlilik', 'Kullanım Şartları'],
  },
}

export const en: Content = {
  seo: {
    title: 'Arsoware | Websites, Mobile Apps & Custom Software Solutions',
    description:
      'Arsoware is a digital solutions partner building websites, mobile apps, e-commerce and tailored software architectures for businesses. Not off-the-shelf templates — growth-ready solutions designed around your needs.',
    keywords:
      'Arsoware, software company, website development, web design, mobile app development, e-commerce software, enterprise software, software architecture, digital transformation, custom software, SaaS, UI UX design, iOS app, Android app, digital solutions, Istanbul software company',
    ogTitle: 'Arsoware | Web, Mobile & Custom Software Solutions',
    ogDescription:
      'Websites, mobile apps and tailored software architectures for businesses. Growth-ready digital solutions designed around your needs.',
  },
  nav: {
    links: [
      { label: 'Services', href: '#services' },
      { label: 'Solutions', href: '#solutions' },
      { label: 'Process', href: '#process' },
      { label: 'Contact', href: '#contact' },
    ],
    cta: 'Get a Quote',
  },
  hero: {
    eyebrow: 'Your Digital Solutions Partner',
    titleBefore: 'We build your',
    titleHighlight: 'digital future',
    titleAfter: 'end to end.',
    lead: 'Websites, mobile apps and enterprise systems… We don’t just ship products, we craft digital architectures tailored to your business. Growth-ready solutions designed around your needs to move your brand one step ahead.',
    ctaPrimary: 'Start Your Project',
    ctaSecondary: 'Explore Our Solutions',
    stats: [
      { value: '120+', label: 'Projects delivered' },
      { value: '8 yrs', label: 'Industry experience' },
      { value: '99.9%', label: 'Uptime & performance' },
    ],
    floating: [
      { title: 'Web Platform', sub: 'Live · 100% score' },
      { title: 'Mobile App', sub: 'iOS & Android' },
      { title: 'Tailored Architecture', sub: 'Scalable · Secure' },
    ],
    marquee:
      'Web Design • Mobile Apps • E-Commerce • UI/UX • Enterprise Software • Software Architecture • Tailored Solutions • Digital Transformation • SEO • Maintenance & Support • ',
  },
  services: {
    eyebrow: 'Our Services',
    titleBefore: 'From idea to launch,',
    titleHighlight: 'one team',
    titleAfter: '',
    subtitle:
      'We handle web, mobile and every digital solution end to end. Not off-the-shelf templates — tailored, growth-ready solutions built around your business.',
    items: [
      {
        title: 'Corporate Websites',
        desc: 'Modern, fast-loading websites that reflect your brand at its best and stand out in search engines.',
        tags: ['Fast', 'Mobile-Friendly', 'Search-Optimized'],
        icon: 'web',
      },
      {
        title: 'Mobile Applications',
        desc: 'Smooth mobile apps that work flawlessly on iOS and Android and delight your users.',
        tags: ['iOS & Android', 'Smooth Experience', 'High Performance'],
        icon: 'mobile',
      },
      {
        title: 'E-Commerce Solutions',
        desc: 'Online store experiences that drive more sales, stay easy to manage and are ready to scale.',
        tags: ['High Conversion', 'Easy Management', 'Secure Payments'],
        icon: 'cart',
      },
      {
        title: 'Software Architecture & Consulting',
        desc: 'More than an app or a site — we design tailored, growth-ready digital architectures around your needs.',
        tags: ['Tailored', 'Scalable', 'Built to Last'],
        icon: 'arch',
      },
      {
        title: 'Enterprise Software & Systems',
        desc: 'Custom admin panels and digital systems that speed up your processes and boost productivity.',
        tags: ['Automation', 'Productivity', 'Tailored'],
        icon: 'code',
      },
      {
        title: 'Brand & Interface Experience',
        desc: 'Memorable, conversion-driven interface and experience design that captivates your users.',
        tags: ['Modern Design', 'User-Focused', 'Conversion'],
        icon: 'design',
      },
    ],
  },
  solutions: {
    eyebrow: 'Why Arsoware?',
    titleBefore: 'Not just an app —',
    titleHighlight: 'tailored architecture',
    titleAfter: 'built for you.',
    intro:
      'We listen to your business and design a digital architecture around your needs. Your web, mobile and enterprise systems work as one — in harmony and ready to grow.',
    features: [
      { title: 'Tailored Architecture', desc: 'Not off-the-shelf templates — solutions shaped around your business and goals.' },
      { title: 'Speed & Performance', desc: 'A fluid user experience measured in milliseconds, not seconds.' },
      { title: 'Transparent Process', desc: 'Live demos, clear communication and regular progress reports at every stage.' },
      { title: 'End-to-End Ownership', desc: 'From idea to launch, maintenance to growth — Arsoware is your single point of contact.' },
    ],
    archTag: 'Tailored Digital Architecture',
    nodes: ['Website', 'Mobile App', 'E-Commerce', 'Admin Panel', 'Integrations'],
    archNote: 'Designed around your needs, working together as one seamless whole.',
    impact: [
      { value: '98%', label: 'Client satisfaction' },
      { value: '24/7', label: 'Support & monitoring' },
      { value: '2x', label: 'Faster growth' },
    ],
  },
  process: {
    eyebrow: 'How We Work',
    titleBefore: 'Clear,',
    titleHighlight: 'predictable',
    titleAfter: 'and transparent',
    subtitle: 'We follow the same disciplined process on every project and keep you informed at each step.',
    steps: [
      { no: '01', title: 'Discovery & Strategy', desc: 'We analyze your needs and clarify the goals and scope.' },
      { no: '02', title: 'Design & Prototype', desc: 'We design the experience first and validate it with a clickable prototype.' },
      { no: '03', title: 'Development', desc: 'We bring the product to life with sprint-based, test-driven development.' },
      { no: '04', title: 'Launch & Growth', desc: 'We go live, monitor performance and continuously improve.' },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    titleBefore: 'Let’s talk about your next',
    titleHighlight: 'digital project',
    titleAfter: '.',
    desc: 'Tell us your idea and we’ll present the best-fit solution and roadmap within 48 hours. The first consultation is free.',
    info: [
      { label: 'Email', value: 'hello@arsoware.com', href: 'mailto:hello@arsoware.com' },
      { label: 'Phone', value: '+90 (212) 000 00 00', href: 'tel:+902120000000' },
      { label: 'Location', value: 'Istanbul, Türkiye', href: '#' },
    ],
    form: {
      name: 'Full Name',
      namePh: 'Your name',
      email: 'Email',
      emailPh: 'you@company.com',
      service: 'Service',
      project: 'Your Project',
      projectPh: 'Tell us briefly...',
      submit: 'Request a Quote',
    },
    services: ['Website', 'Mobile App', 'E-Commerce', 'Software Architecture', 'Enterprise Software', 'Other'],
    successTitle: 'Thank you, {name}!',
    successDesc: 'Your request has been received. Our team will get in touch with you shortly.',
  },
  footer: {
    brandDesc:
      'A software company building web, mobile and all digital solutions for businesses under one roof.',
    columns: [
      { title: 'Services', links: ['Websites', 'Mobile Apps', 'E-Commerce', 'Software Architecture', 'Tailored Solutions'] },
      { title: 'Company', links: ['About', 'Solutions', 'Process', 'Careers', 'Contact'] },
      { title: 'Contact', links: ['hello@arsoware.com', '+90 (212) 000 00 00', 'Istanbul, Türkiye'] },
    ],
    rights: 'All rights reserved.',
    legal: ['Privacy', 'Terms of Use'],
  },
}

export const messages: Record<Lang, Content> = { tr, en }
