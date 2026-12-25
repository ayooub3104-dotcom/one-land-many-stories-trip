import type { LanguageCode } from "../lang";

type Block = { heading: string; paragraphs?: string[]; list?: string[] };

export type HammamPageText = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  intro: string;
  blocks: Block[];
  faqHeading: string;
  faq: { q: string; a: string }[];
};

export const hammamPage: Record<LanguageCode, HammamPageText> = {
  en: {
    metaTitle: "Hammam in Marrakech: Prices & What to Expect",
    metaDescription: "Traditional hammam in Marrakech from 200 MAD (20 €): steam, black soap, kessa scrub, ghassoul and argan massage. What to wear, prices and booking.",
    title: "Hammam in Marrakech: what to expect, prices and booking",
    intro: "A hammam is a steam bath followed by a full body scrub, and Moroccans have gone every week for centuries. If it is your first time, here is how it goes, what to wear, what it costs and how to choose.",
    blocks: [
      { heading: "What happens in a Moroccan hammam, step by step", list: [
        "You leave your clothes in the changing room and enter the warm steam room. The heat opens the pores and relaxes the muscles.",
        "The attendant covers your skin with black soap, a soft olive paste called savon beldi, and leaves it for a few minutes.",
        "Then comes the scrub with the kessa, a rough glove. Dead skin comes off in small rolls. It is surprising the first time, and completely normal.",
        "You are rinsed with warm water. Depending on the package, a ghassoul clay mask follows.",
        "You finish in the relaxation room, or with an argan oil massage of 30 or 60 minutes.",
      ] },
      { heading: "What to wear", paragraphs: [
        "In a private hammam, wear a swimsuit bottom or underwear you do not mind getting wet and stained by the soap. Women often keep only the bottom, but you can wear a full swimsuit if you prefer.",
        "Bring dry underwear for afterwards, and flip-flops if you have them. Leave jewellery at your hotel: heat and black soap can damage it.",
      ] },
      { heading: "Local hammam or private hammam?", paragraphs: [
        "A neighbourhood hammam costs very little, around 10 to 20 MAD to enter. You bring your own soap, glove, towel and bucket, men and women have separate rooms or hours, and few people speak English. It is the most authentic option, and not always easy alone the first time.",
        "In a private hammam, towels and products are provided, someone looks after you and you book a time. Our three packages are of this kind.",
      ] },
      { heading: "Tips for your first hammam", list: [
        "Do not shave or wax on the same day: the scrub will sting.",
        "Wait until a sunburn has healed.",
        "Eat lightly and drink water before and after.",
        "The day after a long excursion, or your last afternoon, are the best moments. Avoid the sun just after.",
        "If you are pregnant, or have heart or blood pressure problems, ask your doctor first.",
        "Argan oil comes from a nut. Tell us about any allergy when you book.",
      ] },
    ],
    faqHeading: "Hammam in Marrakech: common questions",
    faq: [
      { q: "How much does a hammam cost in Marrakech?", a: "A neighbourhood hammam costs around 10 to 20 MAD to enter, without products or help. Our private packages cost 200 MAD (20 €) for steam and scrub, 330 MAD (33 €) with a clay mask and 30-minute massage, and 550 MAD (55 €) with a 60-minute massage." },
      { q: "Does the scrub hurt?", a: "It is firm but should not hurt. If your skin is sensitive, ask for a softer scrub at the start." },
      { q: "Can couples go to the hammam together?", a: "It depends on the hammam. Tell us when you book, and we will confirm what is possible." },
      { q: "How do I book?", a: "Choose a package on this page and send us your date on WhatsApp. We confirm the time and the address." },
    ],
  },
  fr: {
    metaTitle: "Hammam à Marrakech : prix et déroulement",
    metaDescription: "Hammam traditionnel à Marrakech dès 200 MAD (20 €) : vapeur, savon noir, gommage au kessa, ghassoul et massage à l'argan. Tenue, prix et réservation.",
    title: "Hammam à Marrakech : déroulement, prix et réservation",
    intro: "Le hammam est un bain de vapeur suivi d'un gommage complet du corps, et les Marocains y vont chaque semaine depuis des siècles. Si c'est votre première fois, voici comment cela se passe, quoi porter, combien ça coûte et comment choisir.",
    blocks: [
      { heading: "Comment se passe un hammam marocain, étape par étape", list: [
        "Vous laissez vos vêtements au vestiaire et entrez dans la salle de vapeur. La chaleur ouvre les pores et détend les muscles.",
        "On vous applique le savon noir, une pâte douce à base d'olive appelée savon beldi, que l'on laisse agir quelques minutes.",
        "Vient ensuite le gommage au kessa, un gant rugueux. Les peaux mortes partent en petits rouleaux : c'est surprenant la première fois, et tout à fait normal.",
        "On vous rince à l'eau chaude. Selon la formule, un masque au ghassoul suit.",
        "Vous terminez en salle de repos, ou par un massage à l'huile d'argan de 30 ou 60 minutes.",
      ] },
      { heading: "Que porter ?", paragraphs: [
        "Dans un hammam privé, portez un bas de maillot ou un sous-vêtement qui ne craint ni l'eau ni le savon. Beaucoup de femmes ne gardent que le bas, mais vous pouvez garder un maillot complet.",
        "Prévoyez des sous-vêtements secs pour la sortie, et des tongs si vous en avez. Laissez vos bijoux à l'hôtel : la chaleur et le savon noir peuvent les abîmer.",
      ] },
      { heading: "Hammam de quartier ou hammam privé ?", paragraphs: [
        "Le hammam de quartier coûte très peu, environ 10 à 20 MAD l'entrée. Vous apportez savon, gant, serviette et seau, et les hommes et les femmes ont des salles ou des horaires séparés. C'est le plus authentique, mais pas toujours facile seul la première fois.",
        "Dans un hammam privé, les serviettes et les produits sont fournis, une personne s'occupe de vous et vous réservez une heure. Nos trois formules sont de ce type.",
      ] },
      { heading: "Conseils pour votre premier hammam", list: [
        "Pas de rasage ni d'épilation le jour même : le gommage piquerait.",
        "Attendez qu'un coup de soleil soit guéri.",
        "Mangez léger et buvez de l'eau avant et après.",
        "Le lendemain d'une longue excursion ou votre dernier après-midi sont les meilleurs moments. Évitez le soleil juste après.",
        "Enceinte, ou en cas de problème de cœur ou de tension, demandez d'abord l'avis de votre médecin.",
        "L'huile d'argan vient d'un fruit à coque. Signalez toute allergie à la réservation.",
      ] },
    ],
    faqHeading: "Hammam à Marrakech : questions fréquentes",
    faq: [
      { q: "Combien coûte un hammam à Marrakech ?", a: "L'entrée d'un hammam de quartier coûte environ 10 à 20 MAD, sans produits ni assistance. Nos formules privées coûtent 200 MAD (20 €) pour la vapeur et le gommage, 330 MAD (33 €) avec masque et massage de 30 minutes, et 550 MAD (55 €) avec massage de 60 minutes." },
      { q: "Le gommage fait-il mal ?", a: "Il est énergique mais ne doit pas faire mal. Si votre peau est sensible, demandez un gommage plus doux dès le début." },
      { q: "Peut-on aller au hammam en couple ?", a: "Cela dépend du hammam. Dites-le nous à la réservation et nous confirmons ce qui est possible." },
      { q: "Comment réserver ?", a: "Choisissez une formule sur cette page et envoyez-nous votre date sur WhatsApp. Nous confirmons l'heure et l'adresse." },
    ],
  },
  es: {
    metaTitle: "Hammam en Marrakech: precios y qué esperar",
    metaDescription: "Hammam tradicional en Marrakech desde 200 MAD (20 €): vapor, jabón negro, exfoliación con kessa, ghassoul y masaje de argán. Ropa, precios y reserva.",
    title: "Hammam en Marrakech: qué esperar, precios y reserva",
    intro: "El hammam es un baño de vapor seguido de una exfoliación completa, y los marroquíes van cada semana desde hace siglos. Si es tu primera vez, aquí tienes cómo funciona, qué ponerte, cuánto cuesta y cómo elegir.",
    blocks: [
      { heading: "Cómo es un hammam marroquí, paso a paso", list: [
        "Dejas la ropa en el vestuario y entras en la sala de vapor. El calor abre los poros y relaja los músculos.",
        "Te cubren la piel con jabón negro, una pasta suave de aceituna llamada savon beldi, y lo dejan actuar unos minutos.",
        "Después viene la exfoliación con la kessa, un guante áspero. La piel muerta sale en pequeños rollos: sorprende la primera vez y es completamente normal.",
        "Te aclaran con agua caliente. Según el paquete, sigue una mascarilla de arcilla ghassoul.",
        "Terminas en la sala de descanso, o con un masaje de aceite de argán de 30 o 60 minutos.",
      ] },
      { heading: "Qué ponerse", paragraphs: [
        "En un hammam privado, lleva la parte de abajo del bañador o ropa interior que pueda mojarse y mancharse de jabón. Muchas mujeres llevan solo la parte de abajo, pero puedes llevar el bañador completo.",
        "Trae ropa interior seca para después y chanclas si tienes. Deja las joyas en el hotel: el calor y el jabón negro pueden estropearlas.",
      ] },
      { heading: "¿Hammam de barrio o privado?", paragraphs: [
        "Un hammam de barrio cuesta muy poco, unos 10 a 20 MAD la entrada. Llevas tu jabón, guante, toalla y cubo, y hombres y mujeres tienen salas u horarios separados. Es lo más auténtico, pero no siempre fácil si vas solo la primera vez.",
        "En un hammam privado, las toallas y los productos están incluidos, alguien te atiende y reservas una hora. Nuestros tres paquetes son de este tipo.",
      ] },
      { heading: "Consejos para tu primer hammam", list: [
        "No te afeites ni te depiles el mismo día: la exfoliación escuece.",
        "Espera a que se cure una quemadura de sol.",
        "Come ligero y bebe agua antes y después.",
        "El día después de una excursión larga o tu última tarde son los mejores momentos. Evita el sol justo después.",
        "Si estás embarazada o tienes problemas de corazón o tensión, consulta antes con tu médico.",
        "El aceite de argán viene de un fruto seco. Avísanos de cualquier alergia al reservar.",
      ] },
    ],
    faqHeading: "Hammam en Marrakech: preguntas frecuentes",
    faq: [
      { q: "¿Cuánto cuesta un hammam en Marrakech?", a: "La entrada a un hammam de barrio cuesta unos 10 a 20 MAD, sin productos ni ayuda. Nuestros paquetes privados cuestan 200 MAD (20 €) con vapor y exfoliación, 330 MAD (33 €) con mascarilla y masaje de 30 minutos, y 550 MAD (55 €) con masaje de 60 minutos." },
      { q: "¿Duele la exfoliación?", a: "Es enérgica, pero no debe doler. Si tienes la piel sensible, pide una exfoliación más suave desde el principio." },
      { q: "¿Se puede ir en pareja?", a: "Depende del hammam. Dínoslo al reservar y te confirmamos lo que es posible." },
      { q: "¿Cómo reservo?", a: "Elige un paquete en esta página y envíanos tu fecha por WhatsApp. Te confirmamos la hora y la dirección." },
    ],
  },
  it: {
    metaTitle: "Hammam a Marrakech: prezzi e come funziona",
    metaDescription: "Hammam tradizionale a Marrakech da 200 MAD (20 €): vapore, sapone nero, scrub con kessa, ghassoul e massaggio all'argan. Cosa indossare e prezzi.",
    title: "Hammam a Marrakech: come funziona, prezzi e prenotazione",
    intro: "L'hammam è un bagno di vapore seguito da uno scrub completo, e i marocchini ci vanno ogni settimana da secoli. Se è la tua prima volta, ecco come funziona, cosa indossare, quanto costa e come scegliere.",
    blocks: [
      { heading: "Come si svolge un hammam marocchino, passo dopo passo", list: [
        "Lasci i vestiti nello spogliatoio ed entri nella sala del vapore. Il calore apre i pori e rilassa i muscoli.",
        "Ti coprono la pelle con il sapone nero, una pasta morbida a base di oliva chiamata savon beldi, e lo lasciano agire qualche minuto.",
        "Poi arriva lo scrub con la kessa, un guanto ruvido. La pelle morta viene via in piccoli rotolini: sorprende la prima volta ed è del tutto normale.",
        "Ti sciacquano con acqua calda. A seconda del pacchetto, segue una maschera di argilla ghassoul.",
        "Finisci nella sala relax, oppure con un massaggio all'olio di argan di 30 o 60 minuti.",
      ] },
      { heading: "Cosa indossare", paragraphs: [
        "In un hammam privato indossa il pezzo sotto del costume o biancheria che può bagnarsi e macchiarsi di sapone. Molte donne tengono solo il pezzo sotto, ma puoi tenere il costume intero.",
        "Porta biancheria asciutta per dopo e infradito se le hai. Lascia i gioielli in hotel: calore e sapone nero possono rovinarli.",
      ] },
      { heading: "Hammam di quartiere o privato?", paragraphs: [
        "Un hammam di quartiere costa pochissimo, circa 10-20 MAD l'ingresso. Porti sapone, guanto, asciugamano e secchio, e uomini e donne hanno sale o orari separati. È l'opzione più autentica, ma non sempre facile da soli la prima volta.",
        "In un hammam privato asciugamani e prodotti sono inclusi, qualcuno si occupa di te e prenoti un orario. I nostri tre pacchetti sono di questo tipo.",
      ] },
      { heading: "Consigli per il tuo primo hammam", list: [
        "Niente rasatura o ceretta lo stesso giorno: lo scrub brucerebbe.",
        "Aspetta che una scottatura sia guarita.",
        "Mangia leggero e bevi acqua prima e dopo.",
        "Il giorno dopo una lunga escursione o l'ultimo pomeriggio sono i momenti migliori. Evita il sole subito dopo.",
        "Se sei incinta o hai problemi di cuore o di pressione, chiedi prima al medico.",
        "L'olio di argan viene da un frutto a guscio. Segnalaci eventuali allergie quando prenoti.",
      ] },
    ],
    faqHeading: "Hammam a Marrakech: domande frequenti",
    faq: [
      { q: "Quanto costa un hammam a Marrakech?", a: "L'ingresso in un hammam di quartiere costa circa 10-20 MAD, senza prodotti né assistenza. I nostri pacchetti privati costano 200 MAD (20 €) con vapore e scrub, 330 MAD (33 €) con maschera e massaggio di 30 minuti e 550 MAD (55 €) con massaggio di 60 minuti." },
      { q: "Lo scrub fa male?", a: "È energico ma non deve far male. Se hai la pelle sensibile, chiedi uno scrub più delicato fin dall'inizio." },
      { q: "Si può andare in coppia?", a: "Dipende dall'hammam. Diccelo quando prenoti e ti confermiamo cosa è possibile." },
      { q: "Come prenoto?", a: "Scegli un pacchetto in questa pagina e inviaci la data su WhatsApp. Ti confermiamo orario e indirizzo." },
    ],
  },
  ar: {
    metaTitle: "حمّام مغربي في مراكش: الأسعار والخطوات",
    metaDescription: "حمّام تقليدي في مراكش ابتداءً من 200 درهم (20 €): بخار وصابون بلدي وتقشير بالكيس وغاسول وتدليك بزيت الأركان. ماذا تلبس والأسعار والحجز.",
    title: "حمّام مغربي في مراكش: الخطوات والأسعار والحجز",
    intro: "الحمّام المغربي حمّام بخار يتبعه تقشير كامل للجسم، ويزوره المغاربة كل أسبوع منذ قرون. إذا كانت هذه مرتك الأولى، إليك كيف يتم، وماذا تلبس، وكم يكلف، وكيف تختار.",
    blocks: [
      { heading: "كيف يتم الحمّام المغربي خطوة بخطوة", list: [
        "تترك ملابسك في غرفة التبديل وتدخل قاعة البخار. الحرارة تفتح المسام وترخي العضلات.",
        "يُدهن الجسم بالصابون البلدي، وهو معجون ناعم من الزيتون، ويُترك بضع دقائق.",
        "ثم يأتي التقشير بالكيس، وهو قفاز خشن. يخرج الجلد الميت على شكل لفائف صغيرة، وهذا مفاجئ في المرة الأولى وطبيعي تمامًا.",
        "يُشطف الجسم بالماء الدافئ. وحسب الباقة، يليه قناع الغاسول.",
        "تنتهي في قاعة الاسترخاء، أو بتدليك بزيت الأركان لمدة 30 أو 60 دقيقة.",
      ] },
      { heading: "ماذا تلبس؟", paragraphs: [
        "في الحمّام الخاص، البس الجزء السفلي من لباس السباحة أو ملابس داخلية لا يضرها الماء والصابون. ويمكنك ارتداء لباس سباحة كامل إذا كنت تفضل ذلك.",
        "أحضر ملابس داخلية جافة لما بعد الحمّام، ونعالًا إن وُجدت. اترك المجوهرات في الفندق لأن الحرارة والصابون قد يضران بها.",
      ] },
      { heading: "حمّام الحي أم الحمّام الخاص؟", paragraphs: [
        "حمّام الحي رخيص جدًا، حوالي 10 إلى 20 درهمًا للدخول. تحضر معك الصابون والكيس والمنشفة والدلو، وللرجال والنساء قاعات أو أوقات منفصلة. هو الأكثر أصالة، لكنه ليس سهلًا دائمًا في المرة الأولى.",
        "في الحمّام الخاص، المناشف والمنتجات متوفرة، وهناك من يعتني بك، وتحجز موعدًا. باقاتنا الثلاث من هذا النوع.",
      ] },
      { heading: "نصائح لحمّامك الأول", list: [
        "تجنب الحلاقة أو إزالة الشعر في اليوم نفسه، لأن التقشير سيسبب لسعة.",
        "انتظر حتى تشفى حروق الشمس.",
        "تناول وجبة خفيفة واشرب الماء قبل الحمّام وبعده.",
        "أفضل وقت هو اليوم التالي لرحلة طويلة أو آخر مساء لك. تجنب الشمس بعده مباشرة.",
        "إذا كنتِ حاملًا أو لديك مشاكل في القلب أو الضغط، فاستشر الطبيب أولًا.",
        "زيت الأركان مستخرج من ثمرة ذات نواة. أخبرنا بأي حساسية عند الحجز.",
      ] },
    ],
    faqHeading: "الحمّام في مراكش: أسئلة شائعة",
    faq: [
      { q: "كم يكلف الحمّام في مراكش؟", a: "دخول حمّام الحي يكلف حوالي 10 إلى 20 درهمًا دون منتجات أو مساعدة. باقاتنا الخاصة: 200 درهم (20 €) للبخار والتقشير، و330 درهمًا (33 €) مع قناع وتدليك 30 دقيقة، و550 درهمًا (55 €) مع تدليك 60 دقيقة." },
      { q: "هل التقشير مؤلم؟", a: "هو قوي لكنه لا يجب أن يؤلم. إذا كانت بشرتك حساسة فاطلب تقشيرًا أخف منذ البداية." },
      { q: "هل يمكن للأزواج دخول الحمّام معًا؟", a: "يعتمد ذلك على الحمّام. أخبرنا عند الحجز وسنؤكد لك ما هو ممكن." },
      { q: "كيف أحجز؟", a: "اختر باقة من هذه الصفحة وأرسل لنا التاريخ عبر واتساب. نؤكد لك الموعد والعنوان." },
    ],
  },
};
