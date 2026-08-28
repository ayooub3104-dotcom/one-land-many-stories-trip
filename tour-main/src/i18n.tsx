import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type LanguageCode = "fr" | "ar" | "en" | "es" | "it";

export const languageOptions = [
  { code: "fr", label: "FR - Français", native: "Français", flag: "🇫🇷" },
  { code: "ar", label: "AR - العربية", native: "العربية", flag: "🇲🇦" },
  { code: "en", label: "EN - English", native: "English", flag: "🇬🇧" },
  { code: "es", label: "ES - Español", native: "Español", flag: "🇪🇸" },
  { code: "it", label: "IT - Italiano", native: "Italiano", flag: "🇮🇹" },
] as const;

export type TranslationSet = {
  nav: {
    home: string;
    tours: string;
    hammam: string;
    about: string;
    contact: string;
    bookNow: string;
    bookOnWhatsApp: string;
    language: string;
    quickLinks: string;
    popularTours: string;
  };
  hero: {
    location: string;
    titleLine1: string;
    titleLine2: string;
    titleLine3: string;
    description: string;
    exploreTours: string;
    contactUs: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    description: string;
    features: {
      localGuides: string;
      localGuidesText: string;
      groups: string;
      groupsText: string;
      pickup: string;
      pickupText: string;
      trusted: string;
      trustedText: string;
    };
  };
  tours: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    all: string;
    viewActivities: string;
    viewDetails: string;
    details: string;
    chooseOption: string;
    group: string;
    private: string;
    groupLabel: string;
    privateLabel: string;
    from: string;
    package: string;
    packages: string;
    pickup: string;
  };
  detail: {
    pricing: string;
    groupPrice: string;
    privatePrice: string;
    perPerson: string;
    forTwo: string;
    bookWhatsApp: string;
    availablePackages: string;
    package: string;
    pickup: string;
    group: string;
    private: string;
  };
  contact: {
    getInTouch: string;
    bookAdventure: string;
    intro: string;
    phone: string;
    email: string;
    website: string;
    address: string;
    quickBooking: string;
    yourName: string;
    selectTour: string;
    preferredDate: string;
    people: string;
    chooseTour: string;
    sendEnquiry: string;
    infoNote: string;
    chatWhatsApp: string;
    placeholderName: string;
    placeholderEmail: string;
    notSpecified: string;
  };
  footer: {
    quickLinks: string;
    contact: string;
    description: string;
    rights: string;
  };
  form: {
    name: string;
    email: string;
    selectTour: string;
    preferredDate: string;
    people: string;
    chooseTour: string;
    sendEnquiry: string;
    placeholderName: string;
    placeholderEmail: string;
  };
  gallery: {
    title: string;
    subtitle: string;
  };
  hammam: {
    eyebrow: string;
    heading: string;
    text: string;
    bookNow: string;
    inquireNow: string;
    reserve: string;
    askAbout: string;
    close: string;
    yourName: string;
    email: string;
    preferredDate: string;
    guests: string;
    package: string;
    book: string;
    ask: string;
    signatureRitual: string;
    from: string;
    mostPopular: string;
    classicRitual: string;
    mostLoved: string;
    bestValue: string;
    notProvided: string;
    notSpecified: string;
    packages: {
      essential: string;
      rejuvenating: string;
      vip: string;
    };
    includes: {
      essential: string[];
      rejuvenating: string[];
      vip: string[];
    };
    form: {
      name: string;
      email: string;
      preferredDate: string;
      guests: string;
      submitBook: string;
      submitAsk: string;
      placeholderName: string;
      placeholderEmail: string;
    };
  };
};

export const translations: Record<LanguageCode, TranslationSet> = {
  en: {
    nav: {
      home: "Home",
      tours: "Tours",
      hammam: "Hammam",
      about: "About",
      contact: "Contact",
      bookNow: "Book Now",
      bookOnWhatsApp: "Book on WhatsApp",
      language: "Language",
      quickLinks: "Quick Links",
      popularTours: "Popular Tours",
    },
    hero: {
      location: "Marrakech, Morocco",
      titleLine1: "Authentic Moroccan",
      titleLine2: "Adventures",
      titleLine3: "Await",
      description:
        "From desert dunes to mountain waterfalls, coastal escapes to Berber villages — discover the real Morocco with local guides who know every trail, every story, and every secret.",
      exploreTours: "Explore Tours",
      contactUs: "Contact Us",
    },
    about: {
      eyebrow: "About One Land, Many Stories trip",
      heading: "Your Gateway to the Real Morocco",
      description:
        "One Land, Many Stories trip is a tour and excursion operator based in the heart of Marrakech. We specialize in authentic, immersive experiences that go beyond the typical tourist trail — whether that's riding camels across the Agafay Desert, hiking to hidden waterfalls in the Atlas Mountains, or sharing a tagine with a Berber family in their home.",
      features: {
        localGuides: "Local Expert Guides",
        localGuidesText:
          "Born and raised in Marrakech, our guides share authentic stories and take you off the beaten path.",
        groups: "Small Groups & Private Tours",
        groupsText:
          "Choose affordable group tours or fully private experiences tailored just for you and your travel companions.",
        pickup: "Flexible Pick-Up Times",
        pickupText:
          "We pick you up directly from your riad or hotel in Marrakech, with schedules that fit your plans.",
        trusted: "Trusted & Experienced",
        trustedText:
          "Years of experience crafting unforgettable Moroccan journeys for travelers from around the world.",
      },
    },
    tours: {
      eyebrow: "Tours & Excursions",
      heading: "Find Your Adventure",
      subtitle:
        "Twelve unforgettable experiences departing from Marrakech. Browse by category or explore them all.",
      all: "All",
      viewActivities: "View Activities",
      viewDetails: "View Details",
      details: "Details",
      chooseOption: "Choose Option",
      group: "Group",
      private: "Private",
      groupLabel: "Group",
      privateLabel: "Private",
      from: "From",
      package: "Package",
      packages: "Packages",
      pickup: "Pick-up",
    },
    detail: {
      pricing: "Pricing",
      groupPrice: "Group Price",
      privatePrice: "Private Price",
      perPerson: "Per person",
      forTwo: "For 2 persons",
      bookWhatsApp: "Book this tour on WhatsApp",
      availablePackages: "Available Packages",
      package: "Package",
      pickup: "Pick-up",
      group: "Group",
      private: "Private",
    },
    contact: {
      getInTouch: "Get in Touch",
      bookAdventure: "Book Your Moroccan Adventure",
      intro: "Ready to explore? Send us a message on WhatsApp, or fill out the form below and we'll get right back to you.",
      phone: "Phone / WhatsApp",
      email: "Email",
      website: "Website",
      address: "Address",
      quickBooking: "Quick Booking Enquiry",
      yourName: "Your Name",
      selectTour: "Select a Tour",
      preferredDate: "Preferred Date",
      people: "Number of People",
      chooseTour: "Choose a tour...",
      sendEnquiry: "Send Enquiry via WhatsApp",
      infoNote: "This opens WhatsApp with your details pre-filled — just hit send.",
      chatWhatsApp: "Chat on WhatsApp",
      placeholderName: "Enter your name",
      placeholderEmail: "your@email.com",
      notSpecified: "Not specified",
    },
    footer: {
      quickLinks: "Quick Links",
      contact: "Contact",
      description: "Authentic tours and excursions from Marrakech, Morocco. Discover the real Morocco with local guides.",
      rights: "© {year} One Land, Many Stories trip. All rights reserved.",
    },
    form: {
      name: "Your Name",
      email: "Email",
      selectTour: "Select a Tour",
      preferredDate: "Preferred Date",
      people: "Number of People",
      chooseTour: "Choose a tour...",
      sendEnquiry: "Send Enquiry via WhatsApp",
      placeholderName: "Enter your name",
      placeholderEmail: "your@email.com",
    },
    gallery: {
      title: "Gallery",
      subtitle: "A glimpse into our hammam experience.",
    },
    hammam: {
      eyebrow: "Traditional Wellness",
      heading: "Authentic Moroccan Hammam & Wellness Packages",
      text: "Rejuvenate your body and mind with our traditional Moroccan black soap scrub, Ghassoul clay masks, and Argan oil massages.",
      bookNow: "Book Now",
      inquireNow: "Inquire Now",
      reserve: "Reserve your ritual",
      askAbout: "Ask about this package",
      close: "Close",
      yourName: "Your Name",
      email: "Email",
      preferredDate: "Preferred date",
      guests: "Guests",
      package: "Package",
      book: "Book",
      ask: "Ask",
      signatureRitual: "Signature Ritual",
      from: "From",
      mostPopular: "Most Popular",
      classicRitual: "Classic Ritual",
      mostLoved: "Most Loved",
      bestValue: "Best Value",
      notProvided: "Not provided",
      notSpecified: "Not specified",
      packages: {
        essential: "Essential Hammam Experience",
        rejuvenating: "Rejuvenating Hammam & Massage",
        vip: "Full VIP Luxury Hammam Experience",
      },
      includes: {
        essential: [
          "Hammam Entrance (Steam Room & Towels provided)",
          "Traditional Gommage (Scrubbing)",
          "Exfoliating Glove (Kessa)",
          "Authentic Moroccan Black Soap (Sabon Beldi)",
        ],
        rejuvenating: [
          "Hammam Entrance (Steam Room & Towels provided)",
          "Traditional Gommage + Exfoliating Glove + Black Soap",
          "Natural Clay-based Body Mask (Ghassoul)",
          "Relaxing Argan Oil Massage (30 minutes)",
        ],
        vip: [
          "Hammam Entrance (Steam Room & Towels provided)",
          "Traditional Gommage + Exfoliating Glove + Black Soap",
          "Moroccan Black Soap Foam Massage",
          "Nourishing Clay-based Body Mask (Ghassoul)",
          "Full Body Relaxing Argan Oil Massage (60 minutes)",
          "Complementary Refreshing Beverage",
        ],
      },
      form: {
        name: "Your Name",
        email: "Email",
        preferredDate: "Preferred date",
        guests: "Guests",
        submitBook: "Book Now",
        submitAsk: "Send Request",
        placeholderName: "Your name",
        placeholderEmail: "your@email.com",
      },
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      tours: "Circuits",
      hammam: "Hammam",
      about: "À propos",
      contact: "Contact",
      bookNow: "Réserver",
      bookOnWhatsApp: "Réserver sur WhatsApp",
      language: "Langue",
      quickLinks: "Liens rapides",
      popularTours: "Circuits populaires",
    },
    hero: {
      location: "Marrakech, Maroc",
      titleLine1: "Des aventures",
      titleLine2: "authentiques",
      titleLine3: "marocaines",
      description:
        "Des dunes du désert aux cascades de montagne, en passant par les villages berbères et les escapades côtières — découvrez le vrai Maroc avec des guides locaux qui connaissent chaque chemin, chaque histoire et chaque secret.",
      exploreTours: "Découvrir les circuits",
      contactUs: "Nous contacter",
    },
    about: {
      eyebrow: "À propos de One Land, Many Stories trip",
      heading: "Votre porte d'entrée vers le vrai Maroc",
      description:
        "One Land, Many Stories trip est un opérateur de circuits et d'excursions basé au cœur de Marrakech. Nous proposons des expériences authentiques et immersives qui vont au-delà des sentiers touristiques classiques — que ce soit la balade à dos de chameau dans le désert d'Agafay, la randonnée vers des cascades cachées dans l'Atlas, ou le partage d'un tagine avec une famille berbère.",
      features: {
        localGuides: "Guides locaux experts",
        localGuidesText: "Nés et élevés à Marrakech, nos guides partagent des histoires authentiques et vous font découvrir les chemins moins fréquentés.",
        groups: "Petits groupes & voyages privés",
        groupsText: "Choisissez des excursions en groupe à prix abordable ou des expériences entièrement privées adaptées à vous et à vos compagnons.",
        pickup: "Horaires de prise en charge flexibles",
        pickupText: "Nous venons vous chercher directement depuis votre riad ou votre hôtel à Marrakech, selon un horaire adapté à votre plan.",
        trusted: "Fiable et expérimenté",
        trustedText: "Des années d'expérience pour créer des voyages marocains inoubliables pour des voyageurs du monde entier.",
      },
    },
    tours: {
      eyebrow: "Circuits & Excursions",
      heading: "Trouvez votre aventure",
      subtitle: "Douze expériences inoubliables au départ de Marrakech. Parcourez par catégorie ou explorez-les toutes.",
      all: "Tout",
      viewActivities: "Voir les activités",
      viewDetails: "Voir les détails",
      details: "Détails",
      chooseOption: "Choisir une option",
      group: "Groupe",
      private: "Privé",
      groupLabel: "Groupe",
      privateLabel: "Privé",
      from: "À partir de",
      package: "Forfait",
      packages: "Forfaits",
      pickup: "Ramassage",
    },
    detail: {
      pricing: "Tarifs",
      groupPrice: "Prix groupe",
      privatePrice: "Prix privé",
      perPerson: "Par personne",
      forTwo: "Pour 2 personnes",
      bookWhatsApp: "Réserver sur WhatsApp",
      availablePackages: "Forfaits disponibles",
      package: "Forfait",
      pickup: "Ramassage",
      group: "Groupe",
      private: "Privé",
    },
    contact: {
      getInTouch: "Contactez-nous",
      bookAdventure: "Réservez votre aventure marocaine",
      intro: "Prêt à partir ? Envoyez-nous un message sur WhatsApp ou remplissez le formulaire ci-dessous et nous vous répondons rapidement.",
      phone: "Téléphone / WhatsApp",
      email: "E-mail",
      website: "Site web",
      address: "Adresse",
      quickBooking: "Demande de réservation rapide",
      yourName: "Votre nom",
      selectTour: "Sélectionnez un circuit",
      preferredDate: "Date souhaitée",
      people: "Nombre de personnes",
      chooseTour: "Choisissez un circuit...",
      sendEnquiry: "Envoyer la demande via WhatsApp",
      infoNote: "Cela ouvre WhatsApp avec vos détails pré-remplis — il suffit d'envoyer.",
      chatWhatsApp: "Discuter sur WhatsApp",
      placeholderName: "Entrez votre nom",
      placeholderEmail: "votre@email.com",
      notSpecified: "Non spécifié",
    },
    footer: {
      quickLinks: "Liens rapides",
      contact: "Contact",
      description: "Circuits et excursions authentiques depuis Marrakech, Maroc. Découvrez le vrai Maroc avec des guides locaux.",
      rights: "© {year} One Land, Many Stories trip. Tous droits réservés.",
    },
    form: {
      name: "Votre nom",
      email: "E-mail",
      selectTour: "Sélectionnez un circuit",
      preferredDate: "Date souhaitée",
      people: "Nombre de personnes",
      chooseTour: "Choisissez un circuit...",
      sendEnquiry: "Envoyer la demande via WhatsApp",
      placeholderName: "Entrez votre nom",
      placeholderEmail: "votre@email.com",
    },
    gallery: {
      title: "Galerie",
      subtitle: "Un aperçu de notre expérience du hammam.",
    },
    hammam: {
      eyebrow: "Bien-être traditionnel",
      heading: "Forfaits authentiques de hammam et bien-être marocains",
      text: "Restaurez votre corps et votre esprit grâce à notre gommage au savon noir marocain, nos masques d'argile Ghassoul et nos massages à l'huile d'argan.",
      bookNow: "Réserver",
      inquireNow: "Renseigner",
      reserve: "Réservez votre rituel",
      askAbout: "Demandez ce forfait",
      close: "Fermer",
      yourName: "Votre nom",
      email: "E-mail",
      preferredDate: "Date souhaitée",
      guests: "Invités",
      package: "Forfait",
      book: "Réserver",
      ask: "Demander",
      signatureRitual: "Rituel signature",
      from: "À partir de",
      mostPopular: "Le plus populaire",
      classicRitual: "Rituel classique",
      mostLoved: "Le plus apprécié",
      bestValue: "Meilleur rapport qualité/prix",
      notProvided: "Non fourni",
      notSpecified: "Non spécifié",
      packages: {
        essential: "Expérience hammam essentielle",
        rejuvenating: "Hammam revitalisant & massage",
        vip: "Expérience hammam VIP premium",
      },
      includes: {
        essential: [
          "Entrée hammam (salle de vapeur & serviettes incluses)",
          "Gommage traditionnel (frottage)",
          "Gant exfoliant (Kessa)",
          "Savon noir marocain authentique (Sabon Beldi)",
        ],
        rejuvenating: [
          "Entrée hammam (salle de vapeur & serviettes incluses)",
          "Gommage traditionnel + gant exfoliant + savon noir",
          "Masque corporel à base d'argile naturelle (Ghassoul)",
          "Massage relaxant à l'huile d'argan (30 minutes)",
        ],
        vip: [
          "Entrée hammam (salle de vapeur & serviettes incluses)",
          "Gommage traditionnel + gant exfoliant + savon noir",
          "Massage moussant au savon noir marocain",
          "Masque corporel nourrissant à base d'argile (Ghassoul)",
          "Massage relaxant complet à l'huile d'argan (60 minutes)",
          "Boisson rafraîchissante offerte",
        ],
      },
      form: {
        name: "Votre nom",
        email: "E-mail",
        preferredDate: "Date souhaitée",
        guests: "Invités",
        submitBook: "Réserver",
        submitAsk: "Envoyer la demande",
        placeholderName: "Votre nom",
        placeholderEmail: "votre@email.com",
      },
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      tours: "الرحلات",
      hammam: "الحمام",
      about: "من نحن",
      contact: "اتصل بنا",
      bookNow: "احجز الآن",
      bookOnWhatsApp: "احجز عبر واتساب",
      language: "اللغة",
      quickLinks: "روابط سريعة",
      popularTours: "الرحلات الشائعة",
    },
    hero: {
      location: "مراكش، المغرب",
      titleLine1: "مغامرات",
      titleLine2: "مغربية",
      titleLine3: "أصيلة",
      description:
        "من الكثبان الصحراوية إلى شلالات الجبال، ومن المدن الساحلية إلى القرى الأمازيغية — اكتشف المغرب الحقيقي مع مرشدين محليين يعرفون كل طريق وكل قصة وكل سر.",
      exploreTours: "استكشف الرحلات",
      contactUs: "تواصل معنا",
    },
    about: {
      eyebrow: "حول One Land, Many Stories trip",
      heading: "بوابتك إلى المغرب الحقيقي",
      description:
        "One Land, Many Stories trip هي شركة رحلات وتجارب تقع في قلب مراكش. نحن متخصصون في تجارب أصيلة وملموسة تتجاوز المسارات السياحية التقليدية — سواء كان ذلك ركوب الإبل عبر صحراء أقفي، أو المشي إلى شلالات مخفية في الأطلس، أو مشاركة طبق الطاجين مع عائلة أمازيغية في منزلها.",
      features: {
        localGuides: "مرشدون محليون خبراء",
        localGuidesText: "ولدنا ونشأنا في مراكش، ويشاركوننا قصصًا أصيلة ويأخذونك بعيدًا عن المسارات التقليدية.",
        groups: "مجموعات صغيرة وجولات خاصة",
        groupsText: "اختر رحلات جماعية بأسعار مناسبة أو تجارب خاصة بالكامل مصممة لك ولرفاقك.",
        pickup: "أوقات استلام مرنة",
        pickupText: "نستقبلك مباشرة من رياقك أو فندقك في مراكش، وفق جداول تناسب خططك.",
        trusted: "موثوقون وذوو خبرة",
        trustedText: "سنوات من الخبرة في تصميم رحلات مغربية لا تُنسى للمسافرين من جميع أنحاء العالم.",
      },
    },
    tours: {
      eyebrow: "الرحلات والأنشطة",
      heading: "اكتشف مغامرتك",
      subtitle: "اثنتا عشرة تجربة لا تُنسى تنطلق من مراكش. تصفح حسب الفئة أو استكشفها جميعًا.",
      all: "الكل",
      viewActivities: "عرض الأنشطة",
      viewDetails: "عرض التفاصيل",
      details: "التفاصيل",
      chooseOption: "اختر الخيار",
      group: "مجموعة",
      private: "خصوصي",
      groupLabel: "مجموعة",
      privateLabel: "خصوصي",
      from: "من",
      package: "باقة",
      packages: "الباقات",
      pickup: "ميعاد الاستلام",
    },
    detail: {
      pricing: "التسعير",
      groupPrice: "سعر المجموعة",
      privatePrice: "السعر الخاص",
      perPerson: "لكل شخص",
      forTwo: "لشخصين",
      bookWhatsApp: "احجز عبر واتساب",
      availablePackages: "الباقات المتاحة",
      package: "الباقة",
      pickup: "ميعاد الاستلام",
      group: "مجموعة",
      private: "خصوصي",
    },
    contact: {
      getInTouch: "تواصل معنا",
      bookAdventure: "احجز مغامرتك المغربية",
      intro: "هل أنت مستعد؟ أرسل لنا رسالة عبر واتساب أو املأ النموذج أدناه وسنعاود التواصل معك فورًا.",
      phone: "الهاتف / واتساب",
      email: "البريد الإلكتروني",
      website: "الموقع",
      address: "العنوان",
      quickBooking: "استفسار سريع للحجز",
      yourName: "اسمك",
      selectTour: "اختر رحلة",
      preferredDate: "التاريخ المفضل",
      people: "عدد الأشخاص",
      chooseTour: "اختر رحلة...",
      sendEnquiry: "إرسال الاستفسار عبر واتساب",
      infoNote: "هذا يفتح واتساب مع تفاصيلك مُعبأة مسبقًا — فقط اضغط إرسال.",
      chatWhatsApp: "الدردشة عبر واتساب",
      placeholderName: "اكتب اسمك",
      placeholderEmail: "your@email.com",
      notSpecified: "غير محدد",
    },
    footer: {
      quickLinks: "روابط سريعة",
      contact: "اتصل بنا",
      description: "رحلات وتجارب أصيلة من مراكش، المغرب. اكتشف المغرب الحقيقي مع مرشدين محليين.",
      rights: "© {year} One Land, Many Stories trip. جميع الحقوق محفوظة.",
    },
    form: {
      name: "اسمك",
      email: "البريد الإلكتروني",
      selectTour: "اختر رحلة",
      preferredDate: "التاريخ المفضل",
      people: "عدد الأشخاص",
      chooseTour: "اختر رحلة...",
      sendEnquiry: "إرسال الاستفسار عبر واتساب",
      placeholderName: "اكتب اسمك",
      placeholderEmail: "your@email.com",
    },
    gallery: {
      title: "المعرض",
      subtitle: "لمحة عن تجربة الحمام المغربي لدينا.",
    },
    hammam: {
      eyebrow: "عناية تقليدية",
      heading: "باقات الحمام المغربي التقليدي والعناية الصحية",
      text: "أعد توازن جسمك وعقلك مع غسولنا التقليدي من الصابون الأسود المغربي، وأقنعة الطين الغاسول، ومساجات زيت الأركان.",
      bookNow: "احجز الآن",
      inquireNow: "استفسر الآن",
      reserve: "احجز طقوسك",
      askAbout: "اسأل عن هذه الباقة",
      close: "إغلاق",
      yourName: "اسمك",
      email: "البريد الإلكتروني",
      preferredDate: "التاريخ المفضل",
      guests: "الضيوف",
      package: "الباقة",
      book: "احجز",
      ask: "اسأل",
      signatureRitual: "طقوس مميزة",
      from: "من",
      mostPopular: "الأكثر شيوعًا",
      classicRitual: "طقوس كلاسيكية",
      mostLoved: "الأكثر إعجابًا",
      bestValue: "أفضل قيمة",
      notProvided: "غير مقدم",
      notSpecified: "غير محدد",
      packages: {
        essential: "تجربة الحمام الأساسية",
        rejuvenating: "حمام منعش وتهيئة",
        vip: "تجربة الحمام الفاخرة VIP",
      },
      includes: {
        essential: [
          "دخول الحمام (غرفة البخار والمناديل متوفرة)",
          "تقشير تقليدي (Gommage)",
          "قفاز التقشير (Kessa)",
          "صابون أسود مغربي أصيل (Sabon Beldi)",
        ],
        rejuvenating: [
          "دخول الحمام (غرفة البخار والمناديل متوفرة)",
          "تقشير تقليدي + قفاز التقشير + صابون أسود",
          "قناع طبيعي قائم على الطين (Ghassoul)",
          "مساج مهدئ بزيت الأركان (30 دقيقة)",
        ],
        vip: [
          "دخول الحمام (غرفة البخار والمناديل متوفرة)",
          "تقشير تقليدي + قفاز التقشير + صابون أسود",
          "مساج رغوي بالصابون الأسود المغربي",
          "قناع مغذي قائم على الطين (Ghassoul)",
          "مساج كامل مهدئ بزيت الأركان (60 دقيقة)",
          "مشروب منعش مجانًا",
        ],
      },
      form: {
        name: "اسمك",
        email: "البريد الإلكتروني",
        preferredDate: "التاريخ المفضل",
        guests: "الضيوف",
        submitBook: "احجز الآن",
        submitAsk: "إرسال الطلب",
        placeholderName: "اسمك",
        placeholderEmail: "your@email.com",
      },
    },
  },
  es: {
    nav: {
      home: "Inicio",
      tours: "Tours",
      hammam: "Hamam",
      about: "Sobre nosotros",
      contact: "Contacto",
      bookNow: "Reservar",
      bookOnWhatsApp: "Reservar por WhatsApp",
      language: "Idioma",
      quickLinks: "Enlaces rápidos",
      popularTours: "Tours populares",
    },
    hero: {
      location: "Marrakech, Marruecos",
      titleLine1: "Aventuras",
      titleLine2: "marroquíes",
      titleLine3: "auténticas",
      description:
        "Desde dunas del desierto hasta cascadas de montaña, pasando por pueblos bereberes y escapadas costeras — descubre el Marruecos real con guías locales que conocen cada sendero, cada historia y cada secreto.",
      exploreTours: "Explorar tours",
      contactUs: "Contáctanos",
    },
    about: {
      eyebrow: "Sobre One Land, Many Stories trip",
      heading: "Tu puerta de entrada al Marruecos real",
      description:
        "One Land, Many Stories trip es un operador de excursiones y tours con sede en el corazón de Marrakech. Nos especializamos en experiencias auténticas y envolventes que van más allá del recorrido turístico típico — ya sea montar en camello por el desierto de Agafay, caminar hasta cascadas ocultas en el Atlas, o compartir un tagine con una familia bereber en su hogar.",
      features: {
        localGuides: "Guías locales expertos",
        localGuidesText: "Nacidos y criados en Marrakech, nuestros guías comparten historias auténticas y te llevan fuera de los caminos más frecuentes.",
        groups: "Grupos pequeños y tours privados",
        groupsText: "Elige tours grupales asequibles o experiencias totalmente privadas adaptadas a ti y a tus acompañantes.",
        pickup: "Horarios flexibles de recogida",
        pickupText: "Te recogemos directamente desde tu riad u hotel en Marrakech con horarios que se adaptan a tus planes.",
        trusted: "Confiables y experimentados",
        trustedText: "Años de experiencia creando viajes marroquíes inolvidables para viajeros de todo el mundo.",
      },
    },
    tours: {
      eyebrow: "Tours y excursiones",
      heading: "Encuentra tu aventura",
      subtitle: "Doce experiencias inolvidables saliendo de Marrakech. Navega por categoría o explóralas todas.",
      all: "Todo",
      viewActivities: "Ver actividades",
      viewDetails: "Ver detalles",
      details: "Detalles",
      chooseOption: "Elegir opción",
      group: "Grupo",
      private: "Privado",
      groupLabel: "Grupo",
      privateLabel: "Privado",
      from: "Desde",
      package: "Paquete",
      packages: "Paquetes",
      pickup: "Recogida",
    },
    detail: {
      pricing: "Precios",
      groupPrice: "Precio grupal",
      privatePrice: "Precio privado",
      perPerson: "Por persona",
      forTwo: "Para 2 personas",
      bookWhatsApp: "Reservar por WhatsApp",
      availablePackages: "Paquetes disponibles",
      package: "Paquete",
      pickup: "Recogida",
      group: "Grupo",
      private: "Privado",
    },
    contact: {
      getInTouch: "Ponte en contacto",
      bookAdventure: "Reserva tu aventura marroquí",
      intro: "¿Listo para explorar? Envíanos un mensaje por WhatsApp o rellena el formulario y te responderemos enseguida.",
      phone: "Teléfono / WhatsApp",
      email: "Correo electrónico",
      website: "Web",
      address: "Dirección",
      quickBooking: "Consulta rápida de reserva",
      yourName: "Tu nombre",
      selectTour: "Selecciona un tour",
      preferredDate: "Fecha preferida",
      people: "Número de personas",
      chooseTour: "Elige un tour...",
      sendEnquiry: "Enviar consulta por WhatsApp",
      infoNote: "Esto abre WhatsApp con tus datos prellenados — solo pulsa enviar.",
      chatWhatsApp: "Chatear por WhatsApp",
      placeholderName: "Introduce tu nombre",
      placeholderEmail: "tu@email.com",
      notSpecified: "No especificado",
    },
    footer: {
      quickLinks: "Enlaces rápidos",
      contact: "Contacto",
      description: "Tours y excursiones auténticas desde Marrakech, Marruecos. Descubre el Marruecos real con guías locales.",
      rights: "© {year} One Land, Many Stories trip. Todos los derechos reservados.",
    },
    form: {
      name: "Tu nombre",
      email: "Correo electrónico",
      selectTour: "Selecciona un tour",
      preferredDate: "Fecha preferida",
      people: "Número de personas",
      chooseTour: "Elige un tour...",
      sendEnquiry: "Enviar consulta por WhatsApp",
      placeholderName: "Introduce tu nombre",
      placeholderEmail: "tu@email.com",
    },
    gallery: {
      title: "Galería",
      subtitle: "Un vistazo a nuestra experiencia de hammam.",
    },
    hammam: {
      eyebrow: "Bienestar tradicional",
      heading: "Paquetes auténticos de hamam y bienestar marroquí",
      text: "Renueva tu cuerpo y mente con nuestro exfoliante tradicional de jabón negro marroquí, mascarillas de arcilla Ghassoul y masajes de aceite de argán.",
      bookNow: "Reservar",
      inquireNow: "Consultar",
      reserve: "Reserva tu ritual",
      askAbout: "Consulta este paquete",
      close: "Cerrar",
      yourName: "Tu nombre",
      email: "Correo electrónico",
      preferredDate: "Fecha preferida",
      guests: "Invitados",
      package: "Paquete",
      book: "Reservar",
      ask: "Consultar",
      signatureRitual: "Ritual de firma",
      from: "Desde",
      mostPopular: "Más popular",
      classicRitual: "Ritual clásico",
      mostLoved: "Más querido",
      bestValue: "Mejor relación calidad-precio",
      notProvided: "No proporcionado",
      notSpecified: "No especificado",
      packages: {
        essential: "Experiencia esencial de hamam",
        rejuvenating: "Hamam rejuvenecedor y masaje",
        vip: "Experiencia VIP de lujo completa",
      },
      includes: {
        essential: [
          "Entrada al hamam (sala de vapor y toallas incluidas)",
          "Gommage tradicional (exfoliante)",
          "Guante exfoliante (Kessa)",
          "Jabón negro marroquí auténtico (Sabon Beldi)",
        ],
        rejuvenating: [
          "Entrada al hamam (sala de vapor y toallas incluidas)",
          "Gommage tradicional + guante exfoliante + jabón negro",
          "Máscara corporal de arcilla natural (Ghassoul)",
          "Masaje relajante con aceite de argán (30 minutos)",
        ],
        vip: [
          "Entrada al hamam (sala de vapor y toallas incluidas)",
          "Gommage tradicional + guante exfoliante + jabón negro",
          "Masaje con espuma de jabón negro marroquí",
          "Máscara corporal nutritiva de arcilla (Ghassoul)",
          "Masaje completo relajante con aceite de argán (60 minutos)",
          "Bebida refrescante de cortesía",
        ],
      },
      form: {
        name: "Tu nombre",
        email: "Correo electrónico",
        preferredDate: "Fecha preferida",
        guests: "Invitados",
        submitBook: "Reservar",
        submitAsk: "Enviar solicitud",
        placeholderName: "Tu nombre",
        placeholderEmail: "tu@email.com",
      },
    },
  },
  it: {
    nav: {
      home: "Home",
      tours: "Tour",
      hammam: "Hammam",
      about: "Chi siamo",
      contact: "Contatti",
      bookNow: "Prenota",
      bookOnWhatsApp: "Prenota su WhatsApp",
      language: "Lingua",
      quickLinks: "Link veloci",
      popularTours: "Tour popolari",
    },
    hero: {
      location: "Marrakech, Marocco",
      titleLine1: "Avventure",
      titleLine2: "marocchine",
      titleLine3: "autentiche",
      description:
        "Dalle dune del deserto alle cascate montane, passando per villaggi berberi ed escape costiere — scopri il vero Marocco con guide locali che conoscono ogni sentiero, ogni storia e ogni segreto.",
      exploreTours: "Esplora i tour",
      contactUs: "Contattaci",
    },
    about: {
      eyebrow: "Su One Land, Many Stories trip",
      heading: "Il tuo ingresso nel vero Marocco",
      description:
        "One Land, Many Stories trip è un operatore di tour ed escursioni nel cuore di Marrakech. Ci specializziamo in esperienze autentiche e coinvolgenti che vanno oltre il percorso turistico classico — sia che si tratti di cavalcare cammelli nel deserto di Agafay, camminare verso cascate nascoste nell'Atlas, o condividere un tagine con una famiglia berbera a casa sua.",
      features: {
        localGuides: "Guide locali esperte",
        localGuidesText: "Nati e cresciuti a Marrakech, i nostri guida condividono storie autentiche e ti portano fuori dai sentieri più battuti.",
        groups: "Piccoli gruppi e tour privati",
        groupsText: "Scegli tour di gruppo a prezzi accessibili oppure esperienze completamente private pensate per te e i tuoi compagni di viaggio.",
        pickup: "Orari di ritiro flessibili",
        pickupText: "Ti prendiamo direttamente dal tuo riad o hotel a Marrakech con orari adatti ai tuoi piani.",
        trusted: "Affidabili ed esperti",
        trustedText: "Anni di esperienza nella creazione di viaggi marocchini indimenticabili per viaggiatori di tutto il mondo.",
      },
    },
    tours: {
      eyebrow: "Tour ed escursioni",
      heading: "Trova la tua avventura",
      subtitle: "Dodici esperienze indimenticabili partendo da Marrakech. Sfoglia per categoria oppure esplorale tutte.",
      all: "Tutto",
      viewActivities: "Vedi attività",
      viewDetails: "Vedi dettagli",
      details: "Dettagli",
      chooseOption: "Scegli opzione",
      group: "Gruppo",
      private: "Privato",
      groupLabel: "Gruppo",
      privateLabel: "Privato",
      from: "Da",
      package: "Pacchetto",
      packages: "Pacchetti",
      pickup: "Ritiro",
    },
    detail: {
      pricing: "Prezzi",
      groupPrice: "Prezzo gruppo",
      privatePrice: "Prezzo privato",
      perPerson: "A persona",
      forTwo: "Per 2 persone",
      bookWhatsApp: "Prenota su WhatsApp",
      availablePackages: "Pacchetti disponibili",
      package: "Pacchetto",
      pickup: "Ritiro",
      group: "Gruppo",
      private: "Privato",
    },
    contact: {
      getInTouch: "Contattaci",
      bookAdventure: "Prenota la tua avventura marocchina",
      intro: "Pronto a esplorare? Inviaci un messaggio su WhatsApp o compila il modulo qui sotto e ti risponderemo subito.",
      phone: "Telefono / WhatsApp",
      email: "Email",
      website: "Sito web",
      address: "Indirizzo",
      quickBooking: "Richiesta di prenotazione rapida",
      yourName: "Il tuo nome",
      selectTour: "Seleziona un tour",
      preferredDate: "Data preferita",
      people: "Numero di persone",
      chooseTour: "Scegli un tour...",
      sendEnquiry: "Invia richiesta via WhatsApp",
      infoNote: "Questo apre WhatsApp con i tuoi dati già compilati — basta premere invia.",
      chatWhatsApp: "Chatta su WhatsApp",
      placeholderName: "Inserisci il tuo nome",
      placeholderEmail: "tuo@email.com",
      notSpecified: "Non specificato",
    },
    footer: {
      quickLinks: "Link veloci",
      contact: "Contatti",
      description: "Tour ed escursioni autentiche da Marrakech, Marocco. Scopri il vero Marocco con guide locali.",
      rights: "© {year} One Land, Many Stories trip. Tutti i diritti riservati.",
    },
    form: {
      name: "Il tuo nome",
      email: "Email",
      selectTour: "Seleziona un tour",
      preferredDate: "Data preferita",
      people: "Numero di persone",
      chooseTour: "Scegli un tour...",
      sendEnquiry: "Invia richiesta via WhatsApp",
      placeholderName: "Inserisci il tuo nome",
      placeholderEmail: "tuo@email.com",
    },
    gallery: {
      title: "Galleria",
      subtitle: "Uno sguardo alla nostra esperienza di hammam.",
    },
    hammam: {
      eyebrow: "Benessere tradizionale",
      heading: "Pacchetti autentici di hammam e benessere marocchino",
      text: "Rigenera corpo e mente con il nostro scrub tradizionale al sapone nero marocchino, maschere di argilla Ghassoul e massaggi con olio d'argan.",
      bookNow: "Prenota",
      inquireNow: "Richiedi",
      reserve: "Prenota il tuo rituale",
      askAbout: "Chiedi informazioni su questo pacchetto",
      close: "Chiudi",
      yourName: "Il tuo nome",
      email: "Email",
      preferredDate: "Data preferita",
      guests: "Ospiti",
      package: "Pacchetto",
      book: "Prenota",
      ask: "Chiedi",
      signatureRitual: "Rituale signature",
      from: "Da",
      mostPopular: "Più popolare",
      classicRitual: "Rituale classico",
      mostLoved: "Più amato",
      bestValue: "Miglior rapporto qualità/prezzo",
      notProvided: "Non fornito",
      notSpecified: "Non specificato",
      packages: {
        essential: "Esperienza hammam essenziale",
        rejuvenating: "Hammam rigenerante e massaggio",
        vip: "Esperienza hammam VIP di lusso",
      },
      includes: {
        essential: [
          "Ingresso hammam (stanza del vapore e asciugamani inclusi)",
          "Gommage tradizionale (scrub)",
          "Guanto esfoliante (Kessa)",
          "Sapone nero marocchino autentico (Sabon Beldi)",
        ],
        rejuvenating: [
          "Ingresso hammam (stanza del vapore e asciugamani inclusi)",
          "Gommage tradizionale + guanto esfoliante + sapone nero",
          "Maschera corporea di argilla naturale (Ghassoul)",
          "Massaggio rilassante con olio d'argan (30 minuti)",
        ],
        vip: [
          "Ingresso hammam (stanza del vapore e asciugamani inclusi)",
          "Gommage tradizionale + guanto esfoliante + sapone nero",
          "Massaggio schiuma con sapone nero marocchino",
          "Maschera corporea nutriente di argilla (Ghassoul)",
          "Massaggio completo rilassante con olio d'argan (60 minuti)",
          "Bevanda rinfrescante inclusa",
        ],
      },
      form: {
        name: "Il tuo nome",
        email: "Email",
        preferredDate: "Data preferita",
        guests: "Ospiti",
        submitBook: "Prenota",
        submitAsk: "Invia richiesta",
        placeholderName: "Il tuo nome",
        placeholderEmail: "tuo@email.com",
      },
    },
  },
};

interface LanguageContextValue {
  language: LanguageCode;
  dir: "ltr" | "rtl";
  setLanguage: (language: LanguageCode) => void;
  t: TranslationSet;
  languages: typeof languageOptions;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function getInitialLanguage(): LanguageCode {
  if (typeof window === "undefined") return "en";
  const saved = window.localStorage.getItem("preferred-language");
  if (saved && saved in translations) return saved as LanguageCode;
  return "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(getInitialLanguage);
  const dir = language === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    window.localStorage.setItem("preferred-language", language);
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
  }, [language, dir]);

  const value = useMemo<LanguageContextValue>(() => ({
    language,
    dir,
    setLanguage: setLanguageState,
    t: translations[language],
    languages: languageOptions,
  }), [language, dir]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
