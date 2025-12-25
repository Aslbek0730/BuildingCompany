const translations = {
  en: {
    language: {
      toggle: "ENG / UZ",
      english: "English",
      uzbek: "Uzbek"
    },
    common: {
      home: "Home",
      services: "Services",
      portfolio: "Portfolio",
      calculator: "Calculator",
      about: "About",
      blog: "Blog",
      contact: "Contact",
      loading: "Loading...",
      loadingServices: "Loading services...",
      loadingProjects: "Loading projects...",
      loadingPosts: "Loading posts...",
      noServices: "No services yet.",
      noProjects: "No projects yet.",
      noPosts: "No posts yet.",
      details: "Details",
      viewDetails: "View Details",
      viewProject: "View Project",
      readMore: "Read More",
      create: "Create",
      update: "Update",
      edit: "Edit",
      delete: "Delete",
      save: "Save",
      logout: "Logout",
      login: "Login",
      dashboard: "Dashboard",
      requests: "Requests",
      sendRequest: "Send Request",
      getQuote: "Get a Quote",
      startSimilarProject: "Start a Similar Project",
      estimateCost: "Estimate Cost",
      signIn: "Sign In",
      sqm: "sqm",
      status: {
        new: "new",
        inProgress: "in-progress",
        done: "done"
      }
    },
    footer: {
      tagline: "Crafting residential and commercial spaces with precision.",
      contactTitle: "Contact",
      officeTitle: "Office",
      officeHours: "Mon-Sat 08:00 - 18:00"
    },
    home: {
      metaTitle: "Stonebridge Build | Construction Company",
      metaDescription: "Professional construction services, portfolio, and pricing calculator.",
      heroBadge: "Premium Construction Studio",
      heroTitle: "Build prestige spaces with engineered precision.",
      heroText:
        "Stonebridge Build delivers high-end residential and commercial projects with transparent schedules, elite crews, and disciplined project oversight.",
      heroImageAlt: "Construction site",
      heroPrimaryAction: "Get a Quote",
      heroSecondaryAction: "View Portfolio",
      stats: [
        { label: "Projects Delivered", value: "240+" },
        { label: "Years in Market", value: "25" },
        { label: "Client Satisfaction", value: "98%" }
      ],
      servicesEyebrow: "Services",
      servicesTitle: "End-to-end delivery for demanding builds",
      servicesFallback: [
        { title: "Design + Build", text: "Integrated planning, architecture, and execution." },
        { title: "Renovations", text: "Precision upgrades for occupied spaces." },
        { title: "Commercial", text: "Turnkey delivery for offices, retail, and hospitality." }
      ],
      portfolioEyebrow: "Portfolio",
      portfolioTitle: "Signature projects built for longevity",
      clientTrustTitle: "Client Trust",
      testimonials: [
        { quote: "\"Stonebridge delivered a complex renovation with zero downtime.\"", author: "- Avery Mills, COO" },
        { quote: "\"Clear milestones, premium craft, and consistent updates.\"", author: "- Jordan Park, Developer" }
      ],
      exploreProjects: "Explore Projects",
      ctaEyebrow: "Start Now",
      ctaTitle: "Request a high-precision estimate today.",
      ctaText: "Use our smart calculator or schedule a consultation with our team.",
      ctaPrimaryAction: "Calculate Price",
      ctaSecondaryAction: "Talk to an Expert"
    },
    services: {
      metaTitle: "Services | Stonebridge Build",
      eyebrow: "Services",
      title: "Precision services for complex builds",
      subtitle: "Premium delivery with transparent pricing and dedicated project leadership.",
      priceFrom: "From $12k"
    },
    serviceDetail: {
      metaTitle: "Service Detail | Stonebridge Build",
      notFound: "Service not found.",
      eyebrow: "Service",
      processTitle: "Process",
      processSteps: [
        "Discovery and scope definition",
        "Design alignment and budgeting",
        "Permitting and procurement",
        "Build execution and QA"
      ],
      highlightsTitle: "Highlights"
    },
    portfolio: {
      metaTitle: "Portfolio | Stonebridge Build",
      eyebrow: "Portfolio",
      title: "Projects built with discipline and craft",
      filterCategory: "Category",
      filterYear: "Year"
    },
    projectDetail: {
      metaTitle: "Project Detail | Stonebridge Build",
      notFound: "Project not found.",
      eyebrow: "Project",
      beforeAfterTitle: "Before / After",
      before: "Before",
      after: "After"
    },
    calculator: {
      metaTitle: "Price Calculator | Stonebridge Build",
      eyebrow: "Estimator",
      title: "Multi-step cost estimator",
      projectType: "Project Type",
      size: "Size (sqm)",
      materials: "Materials",
      timeline: "Timeline",
      name: "Name",
      email: "Email",
      phone: "Phone",
      submit: "Get Estimate",
      error: "Unable to calculate. Please check the form.",
      liveEstimate: "Live Estimate",
      total: "Total",
      base: "Base",
      contingency: "Contingency",
      empty: "Fill the form to see your estimate.",
      options: {
        residential: "Residential",
        commercial: "Commercial",
        renovation: "Renovation",
        standard: "Standard",
        premium: "Premium",
        luxury: "Luxury",
        flexible: "Flexible",
        normal: "Normal",
        urgent: "Urgent"
      }
    },
    about: {
      metaTitle: "About | Stonebridge Build",
      eyebrow: "About",
      title: "Engineered trust, delivered on schedule",
      storyTitle: "Company Story",
      storyText1: "Founded in 1998, we deliver complex builds with rigorous quality control.",
      storyText2: "Our project leadership integrates design, procurement, and delivery into one unified process.",
      leadershipTitle: "Leadership & Certifications",
      leadershipText1: "Licensed teams, ISO-aligned processes, and award-winning delivery.",
      leadershipText2: "Dedicated safety officers on every site and transparent stakeholder reporting."
    },
    blog: {
      metaTitle: "Blog | Stonebridge Build",
      eyebrow: "Insights",
      title: "Construction strategy and market intelligence",
      excerptFallback: "Read the full article for details."
    },
    blogDetail: {
      metaTitle: "Blog Detail | Stonebridge Build",
      notFound: "Post not found.",
      recommended: "Recommended",
      recommendedItems: [
        "Procurement strategies for large builds.",
        "Risk management for commercial projects.",
        "Design-build vs. bid-build analysis."
      ]
    },
    contact: {
      metaTitle: "Contact | Stonebridge Build",
      eyebrow: "Contact",
      title: "Start a high-impact project",
      namePlaceholder: "Name",
      emailPlaceholder: "Email",
      phonePlaceholder: "Phone",
      messagePlaceholder: "Tell us about your project",
      success: "Thanks! We'll contact you shortly.",
      error: "Unable to send. Please try again.",
      visitTitle: "Visit Us",
      mapPlaceholder: "Map placeholder"
    },
    admin: {
      panelTitle: "Admin Panel",
      nav: {
        login: "Login",
        dashboard: "Dashboard",
        services: "Services",
        projects: "Projects",
        blog: "Blog",
        requests: "Requests",
        admins: "Admins"
      },
      loginTitle: "Admin Login",
      loginError: "Login failed. Check credentials.",
      overview: "Overview",
      stats: {
        services: "Services",
        projects: "Projects",
        posts: "Blog Posts",
        contacts: "Contact Requests",
        calculator: "Calculator Requests"
      },
      servicesTitle: "Services",
      serviceFormTitleNew: "New Service",
      serviceFormTitleEdit: "Edit Service",
      projectFormTitleNew: "New Project",
      projectFormTitleEdit: "Edit Project",
      postFormTitleNew: "New Post",
      postFormTitleEdit: "Edit Post",
      form: {
        title: "Title",
        slug: "Slug",
        description: "Description",
        features: "Features (comma separated)",
        heroImage: "Hero image URL",
        category: "Category",
        location: "Location",
        year: "Year",
        summary: "Summary",
        servicesUsed: "Services Used",
        uploadBefore: "Upload Before Images",
        uploadAfter: "Upload After Images",
        excerpt: "Excerpt",
        content: "Content",
        coverImage: "Cover Image",
        projectType: "Project Type",
        size: "Size (sqm)",
        materials: "Materials",
        timeline: "Timeline",
        contingency: "Contingency %",
        baseResidential: "Residential Base",
        baseCommercial: "Commercial Base",
        baseRenovation: "Renovation Base",
        materialsStandard: "Standard Materials",
        materialsPremium: "Premium Materials",
        materialsLuxury: "Luxury Materials",
        timelineFlexible: "Flexible Timeline",
        timelineNormal: "Normal Timeline",
        timelineUrgent: "Urgent Timeline"
      },
      requests: {
        contactTitle: "Contact Requests",
        calculatorTitle: "Calculator Requests",
        pricingTitle: "Pricing Parameters"
      },
      admins: {
        title: "Admins",
        addTitle: "Add Admin",
        listTitle: "Admins List",
        email: "Email",
        password: "Password",
        role: "Role",
        roleAdmin: "Admin",
        roleEditor: "Editor",
        create: "Create Admin",
        loading: "Loading admins...",
        empty: "No admins found.",
        created: "Created",
        success: "Admin created successfully.",
        error: "Unable to create admin."
      }
    }
  },
  uz: {
    language: {
      toggle: "ENG / UZ",
      english: "Inglizcha",
      uzbek: "Ozbekcha"
    },
    common: {
      home: "Bosh sahifa",
      services: "Xizmatlar",
      portfolio: "Loyihalar",
      calculator: "Kalkulyator",
      about: "Biz haqimizda",
      blog: "Blog",
      contact: "Aloqa",
      loading: "Yuklanmoqda...",
      loadingServices: "Xizmatlar yuklanmoqda...",
      loadingProjects: "Loyihalar yuklanmoqda...",
      loadingPosts: "Postlar yuklanmoqda...",
      noServices: "Hozircha xizmatlar yo'q.",
      noProjects: "Hozircha loyihalar yo'q.",
      noPosts: "Hozircha postlar yo'q.",
      details: "Batafsil",
      viewDetails: "Batafsil ko'rish",
      viewProject: "Loyihani ko'rish",
      readMore: "Batafsil o'qish",
      create: "Yaratish",
      update: "Yangilash",
      edit: "Tahrirlash",
      delete: "O'chirish",
      save: "Saqlash",
      logout: "Chiqish",
      login: "Kirish",
      dashboard: "Boshqaruv",
      requests: "So'rovlar",
      sendRequest: "So'rov yuborish",
      getQuote: "Taklif oling",
      startSimilarProject: "O'xshash loyiha boshlash",
      estimateCost: "Narxni hisoblash",
      signIn: "Kirish",
      sqm: "kv.m",
      status: {
        new: "yangi",
        inProgress: "jarayonda",
        done: "yakunlangan"
      }
    },
    footer: {
      tagline: "Aniqlik bilan uy va tijorat maydonlarini yaratamiz.",
      contactTitle: "Aloqa",
      officeTitle: "Ofis",
      officeHours: "Dush-Shan 08:00 - 18:00"
    },
    home: {
      metaTitle: "Stonebridge Build | Qurilish kompaniyasi",
      metaDescription: "Professional qurilish xizmatlari, portfolio va narx kalkulyatori.",
      heroBadge: "Premium qurilish studiyasi",
      heroTitle: "Aniqlik bilan nufuzli maydonlar quring.",
      heroText:
        "Stonebridge Build yuqori darajadagi turar-joy va tijorat loyihalarini shaffof jadval, kuchli jamoa va qat'iy nazorat bilan bajaradi.",
      heroImageAlt: "Qurilish maydoni",
      heroPrimaryAction: "Taklif oling",
      heroSecondaryAction: "Loyihalarni ko'rish",
      stats: [
        { label: "Yakunlangan loyihalar", value: "240+" },
        { label: "Bozordagi yillar", value: "25" },
        { label: "Mijozlar qoniqishi", value: "98%" }
      ],
      servicesEyebrow: "Xizmatlar",
      servicesTitle: "Talabchan qurilishlar uchun to'liq xizmat",
      servicesFallback: [
        { title: "Design + Build", text: "Rejalash, arxitektura va ijro yagona tizimda." },
        { title: "Ta'mirlash", text: "Foydalanilayotgan joylar uchun aniq yangilash." },
        { title: "Tijorat", text: "Ofis, chakana va mehmondorchilik uchun tayyor yechim." }
      ],
      portfolioEyebrow: "Loyihalar",
      portfolioTitle: "Uzoq muddatli natija uchun yaratilgan loyihalar",
      clientTrustTitle: "Mijoz ishonchi",
      testimonials: [
        { quote: "\"Stonebridge murakkab ta'mirlashni uzilishsiz yakunladi.\"", author: "- Avery Mills, COO" },
        { quote: "\"Aniq bosqichlar, yuqori sifat va doimiy yangiliklar.\"", author: "- Jordan Park, Developer" }
      ],
      exploreProjects: "Loyihalarni ko'rish",
      ctaEyebrow: "Boshlang",
      ctaTitle: "Bugunoq aniq smeta oling.",
      ctaText: "Aqlli kalkulyatorimizdan foydalaning yoki maslahatga yoziling.",
      ctaPrimaryAction: "Narxni hisoblash",
      ctaSecondaryAction: "Mutaxassis bilan gaplashish"
    },
    services: {
      metaTitle: "Xizmatlar | Stonebridge Build",
      eyebrow: "Xizmatlar",
      title: "Murakkab qurilishlar uchun aniq xizmatlar",
      subtitle: "Shaffof narxlar va professional boshqaruv bilan premium bajarilish.",
      priceFrom: "12k$ dan"
    },
    serviceDetail: {
      metaTitle: "Xizmat tafsiloti | Stonebridge Build",
      notFound: "Xizmat topilmadi.",
      eyebrow: "Xizmat",
      processTitle: "Jarayon",
      processSteps: [
        "Talablarni aniqlash va ko'lam belgilash",
        "Loyiha va byudjetni moslash",
        "Ruxsatnoma va xaridlar",
        "Qurilish va sifat nazorati"
      ],
      highlightsTitle: "Asosiy jihatlar"
    },
    portfolio: {
      metaTitle: "Loyihalar | Stonebridge Build",
      eyebrow: "Loyihalar",
      title: "Intizom va mahorat bilan bajarilgan loyihalar",
      filterCategory: "Kategoriya",
      filterYear: "Yil"
    },
    projectDetail: {
      metaTitle: "Loyiha tafsiloti | Stonebridge Build",
      notFound: "Loyiha topilmadi.",
      eyebrow: "Loyiha",
      beforeAfterTitle: "Oldin / Keyin",
      before: "Oldin",
      after: "Keyin"
    },
    calculator: {
      metaTitle: "Narx kalkulyatori | Stonebridge Build",
      eyebrow: "Hisoblash",
      title: "Bosqichma-bosqich smeta",
      projectType: "Loyiha turi",
      size: "Maydon (kv.m)",
      materials: "Materiallar",
      timeline: "Muddat",
      name: "Ism",
      email: "Email",
      phone: "Telefon",
      submit: "Smeta olish",
      error: "Hisoblab bo'lmadi. Iltimos, formani tekshiring.",
      liveEstimate: "Jonli smeta",
      total: "Jami",
      base: "Asosiy",
      contingency: "Zaxira",
      empty: "Smetani ko'rish uchun formani to'ldiring.",
      options: {
        residential: "Turar-joy",
        commercial: "Tijorat",
        renovation: "Ta'mirlash",
        standard: "Standart",
        premium: "Premium",
        luxury: "Lux",
        flexible: "Moslashuvchan",
        normal: "Oddiy",
        urgent: "Shoshilinch"
      }
    },
    about: {
      metaTitle: "Biz haqimizda | Stonebridge Build",
      eyebrow: "Biz haqimizda",
      title: "Ishonch va aniqlik bilan, o'z vaqtida",
      storyTitle: "Kompaniya tarixi",
      storyText1: "1998 yildan beri murakkab qurilishlarni qat'iy sifat nazorati bilan bajarib kelamiz.",
      storyText2: "Loyiha boshqaruvi dizayn, xarid va ijroni yagona jarayonga birlashtiradi.",
      leadershipTitle: "Rahbariyat va sertifikatlar",
      leadershipText1: "Litsenziyali jamoa, ISO jarayonlari va mukofotlangan ishlar.",
      leadershipText2: "Har bir obyekt uchun xavfsizlik nazorati va shaffof hisobot."
    },
    blog: {
      metaTitle: "Blog | Stonebridge Build",
      eyebrow: "Tahlillar",
      title: "Qurilish strategiyasi va bozor tahlili",
      excerptFallback: "Batafsil ma'lumot uchun maqolani o'qing."
    },
    blogDetail: {
      metaTitle: "Blog tafsiloti | Stonebridge Build",
      notFound: "Post topilmadi.",
      recommended: "Tavsiya etiladi",
      recommendedItems: [
        "Katta qurilishlar uchun xarid strategiyasi.",
        "Tijorat loyihalari uchun risk boshqaruvi.",
        "Design-build va bid-build taqqoslash."
      ]
    },
    contact: {
      metaTitle: "Aloqa | Stonebridge Build",
      eyebrow: "Aloqa",
      title: "Yuqori ta'sirli loyiha boshlang",
      namePlaceholder: "Ism",
      emailPlaceholder: "Email",
      phonePlaceholder: "Telefon",
      messagePlaceholder: "Loyihangiz haqida yozing",
      success: "Rahmat! Tez orada bog'lanamiz.",
      error: "Yuborib bo'lmadi. Qaytadan urinib ko'ring.",
      visitTitle: "Tashrif",
      mapPlaceholder: "Xarita joyi"
    },
    admin: {
      panelTitle: "Admin panel",
      nav: {
        login: "Kirish",
        dashboard: "Boshqaruv",
        services: "Xizmatlar",
        projects: "Loyihalar",
        blog: "Blog",
        requests: "So'rovlar",
        admins: "Adminlar"
      },
      loginTitle: "Admin kirish",
      loginError: "Kirish muvaffaqiyatsiz. Ma'lumotlarni tekshiring.",
      overview: "Umumiy ko'rinish",
      stats: {
        services: "Xizmatlar",
        projects: "Loyihalar",
        posts: "Blog postlar",
        contacts: "Aloqa so'rovlari",
        calculator: "Kalkulyator so'rovlari"
      },
      servicesTitle: "Xizmatlar",
      serviceFormTitleNew: "Yangi xizmat",
      serviceFormTitleEdit: "Xizmatni tahrirlash",
      projectFormTitleNew: "Yangi loyiha",
      projectFormTitleEdit: "Loyihani tahrirlash",
      postFormTitleNew: "Yangi post",
      postFormTitleEdit: "Postni tahrirlash",
      form: {
        title: "Sarlavha",
        slug: "Slug",
        description: "Tavsif",
        features: "Xususiyatlar (vergul bilan)",
        heroImage: "Hero rasm URL",
        category: "Kategoriya",
        location: "Manzil",
        year: "Yil",
        summary: "Qisqacha",
        servicesUsed: "Foydalanilgan xizmatlar",
        uploadBefore: "Oldingi rasmlarni yuklash",
        uploadAfter: "Keyingi rasmlarni yuklash",
        excerpt: "Qisqa mazmun",
        content: "Matn",
        coverImage: "Muqova rasmi",
        projectType: "Loyiha turi",
        size: "Maydon (kv.m)",
        materials: "Materiallar",
        timeline: "Muddat",
        contingency: "Zaxira %",
        baseResidential: "Turar-joy asosiy",
        baseCommercial: "Tijorat asosiy",
        baseRenovation: "Ta'mirlash asosiy",
        materialsStandard: "Standart material",
        materialsPremium: "Premium material",
        materialsLuxury: "Lux material",
        timelineFlexible: "Moslashuvchan muddat",
        timelineNormal: "Oddiy muddat",
        timelineUrgent: "Shoshilinch muddat"
      },
      requests: {
        contactTitle: "Aloqa so'rovlari",
        calculatorTitle: "Kalkulyator so'rovlari",
        pricingTitle: "Narx parametrlari"
      },
      admins: {
        title: "Adminlar",
        addTitle: "Admin qo'shish",
        listTitle: "Adminlar ro'yxati",
        email: "Email",
        password: "Parol",
        role: "Rol",
        roleAdmin: "Admin",
        roleEditor: "Editor",
        create: "Admin yaratish",
        loading: "Adminlar yuklanmoqda...",
        empty: "Adminlar topilmadi.",
        created: "Yaratilgan",
        success: "Admin muvaffaqiyatli yaratildi.",
        error: "Admin yaratib bo'lmadi."
      }
    }
  }
};

export default translations;
