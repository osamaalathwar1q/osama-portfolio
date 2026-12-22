import { Project } from "../types";

export const projectsData: Project[] = [
  {
    id: "madid-ai",
    imageFileName: "madid.png",
    publicImagePath: "/images/madid.png",
    name: "نظام مداد الذكي لإدارة الموارد البشرية (MADID AI)",
    description: "منصة ذكية ومتطورة لإدارة الموارد البشرية وشؤون الموظفين، تم تطويرها لرقمنة وأتمتة العمليات الإدارية والمالية باستخدام تقنيات الذكاء الاصطناعي. يهدف النظام إلى توحيد بيانات الموظفين وإدارة الرواتب والمستحقات المالية والمكافآت والشكاوى ضمن بيئة رقمية مركزية وآمنة. يتضمن النظام وكيلاً ذكياً تفاعلياً متكاملاً مع WhatsApp يمكّن الموظفين من الاستعلام عن رواتبهم ومستحقاتهم وتقديم الشكاوى والحصول على المعلومات بصورة فورية، مع الاستفادة من تقنيات RAG وقواعد البيانات المتجهية لاسترجاع المعلومات من مستندات الرواتب والملفات المؤرشفة، بالإضافة إلى لوحة تحكم إدارية متكاملة لمتابعة وإدارة العمليات والبيانات.",
    keyFeatures: [
      "وكيل ذكاء اصطناعي تفاعلي لخدمة الموظفين عبر WhatsApp",
      "إدارة شؤون الموظفين والكوادر والبيانات الوظيفية",
      "إدارة الأقسام والهيكل التنظيمي والصلاحيات الإدارية",
      "أتمتة إدارة الرواتب والاستعلام عنها باستخدام الذكاء الاصطناعي",
      "إدارة المستحقات المالية والمكافآت ومتابعة حالات اعتمادها وصرفها",
      "نظام إلكتروني لاستقبال الشكاوى ومتابعة معالجتها",
      "استخراج المعلومات من ملفات الرواتب باستخدام تقنيات RAG وPinecone",
      "أرشفة ملفات الرواتب والمستندات عبر Google Drive",
      "أتمتة سير العمليات والمهام باستخدام n8n",
      "لوحة تحكم إدارية تفاعلية للإحصائيات ومتابعة العمليات",
      "تكامل مع Google Sheets لإدارة وتحديث البيانات",
      "نظام تسجيل دخول وإدارة صلاحيات المستخدمين"
    ],
    technologies: [
      "Artificial Intelligence (AI)",
      "LLM Agents",
      "RAG Architecture",
      "Pinecone Vector Database",
      "n8n Workflow Automation",
      "WhatsApp API",
      "Node.js",
      "TypeScript",
      "React",
      "Google Sheets API",
      "Google Drive API",
      "REST API",
      "PostgreSQL",
      "Prisma ORM"
    ],
    buttonText: "معاينة النظام الذكي",
    link: null,
    isUnderDevelopment: false
  },
  {
    id: "alhikma-ai-assistant",
    imageFileName: "aiu.png",
    publicImagePath: "/images/aiu.png",
    name: "المساعد الذكي الأكاديمي لجامعة الحكمة (Al-Hikma AI)",
    description: "نظام مساعد ذكي أكاديمي يوظف تقنيات الذكاء الاصطناعي لتطوير تجربة الطلاب داخل جامعة الحكمة، من خلال واجهة محادثة تفاعلية قادرة على فهم استفسارات الطلاب باللغة العربية وتحليلها وتقديم إجابات دقيقة بالاعتماد على المعلومات والمصادر الجامعية المعتمدة. يهدف المشروع إلى تسهيل الوصول إلى المعلومات والخدمات الأكاديمية والإدارية، وتقليل الوقت والجهد في البحث والاستفسار، وتوفير تجربة جامعية ذكية متاحة على مدار الساعة.",
    keyFeatures: [
      "مساعد محادثة ذكي يفهم استفسارات الطلاب باللغة العربية",
      "استرجاع المعلومات من المصادر والوثائق الجامعية المعتمدة",
      "الإجابة عن الاستفسارات الأكاديمية والإدارية المتعلقة بالجامعة",
      "تحليل الأسئلة وتحديد نوع الاستفسار ومصدر المعلومات المناسب",
      "الوصول السريع إلى معلومات المقررات والمحاضرات والاختبارات والجداول الدراسية",
      "تقديم تجربة تفاعلية طبيعية وسهلة الاستخدام على مدار الساعة",
      "قابلية التوسع والتكامل مع الخدمات والأنظمة الجامعية مستقبلاً"
    ],
    technologies: [
      "Artificial Intelligence",
      "AI Agents",
      "Natural Language Processing (NLP)",
      "Large Language Models (LLMs)",
      "Retrieval-Augmented Generation (RAG)",
      "Knowledge Base",
      "API Integration"
    ],
    buttonText: "معاينة مشروع المساعد الذكي",
    link: null,
    isUnderDevelopment: false
  },
  {
    id: "golden-tech-ai-agent",
    imageFileName: "sales.png",
    publicImagePath: "/images/sales.png",
    name: "GOLDEN TECH – وكيل المبيعات الذكي (AI Sales Agent)",
    description: "نظام مبيعات ذكي يعتمد على تقنيات الذكاء الاصطناعي ووكلاء AI Agents، تم تطويره لأتمتة عمليات البيع وخدمة العملاء عبر Telegram. يتيح للعملاء الاستفسار عن المنتجات وأسعارها، والتحقق من بيانات المنتجات مباشرة من Google Sheets، وتنفيذ طلبات الحجز آلياً، مع نظام ذكي لإدارة الحجوزات وإشعار المدير ومتابعة قرارات القبول والرفض. تم بناء النظام باستخدام n8n لربط الخدمات وأتمتة سير العمل، مما يوفر تجربة تفاعلية ويقلل التدخل اليدوي في عمليات المبيعات.",
    keyFeatures: [
      "وكيل مبيعات ذكي يعمل بالذكاء الاصطناعي للتفاعل مع العملاء",
      "الاستعلام عن المنتجات والأسعار بصورة مباشرة من Google Sheets",
      "نظام حجز آلي يجمع بيانات العملاء ويسجل طلبات الحجز",
      "لوحة تحكم إدارية لإدارة ومتابعة طلبات الحجوزات",
      "نظام إشعارات ذكي لإرسال طلبات الحجز إلى المدير",
      "وكيل إداري مستقل لمعالجة قرارات قبول ورفض الحجوزات",
      "تحديث حالات الحجوزات وإشعار العملاء بالقرارات",
      "أتمتة متكاملة لسير عمليات المبيعات باستخدام Workflows",
      "تقييد صلاحيات الوكيل وحماية البيانات والمعلومات الإدارية"
    ],
    technologies: [
      "AI Agents",
      "n8n Automation",
      "Google Sheets API",
      "Telegram Bot API",
      "Gemini AI",
      "JavaScript",
      "Workflow Automation",
      "Prompt Engineering",
      "REST API Integration"
    ],
    buttonText: "تجربة وكيل المبيعات الذكي",
    link: "https://www.instagram.com/reel/DgIe-sjIsli/?cnvx=MW03MmNmanUxdXlubw==",
    isUnderDevelopment: false
  },
  {
    id: "noor-alhayat-clinic-ai-agent",
    imageFileName: "noor.png",
    publicImagePath: "/images/noor.png",
    name: "نظام عيادة نور الحياة الذكي (Noor Alhayat AI Clinic)",
    description: "نظام ذكي لإدارة حجوزات ومواعيد عيادة نور الحياة، تم تطويره بالاعتماد على تقنيات الذكاء الاصطناعي ووكلاء AI Agents وأتمتة سير العمل. يهدف النظام إلى تسهيل التواصل بين العيادة والمراجعين من خلال بوت تفاعلي يستقبل استفسارات العملاء، ويجمع بياناتهم، وينظم طلبات حجز المواعيد، مع ربط العمليات بقاعدة بيانات لإدارة الحجوزات وتحديث حالاتها آلياً. يوفر النظام تجربة رقمية منظمة تقلل التدخل اليدوي وتساهم في تحسين كفاءة إدارة المواعيد وخدمة المراجعين.",
    keyFeatures: [
      "وكيل ذكاء اصطناعي تفاعلي لاستقبال المراجعين والرد على استفساراتهم",
      "نظام آلي لاستقبال طلبات حجز المواعيد",
      "جمع بيانات المراجعين وتنظيمها وتسجيلها تلقائياً",
      "إدارة طلبات الحجوزات ومتابعة حالاتها",
      "أتمتة إجراءات قبول ورفض طلبات الحجز",
      "إشعارات آلية لمتابعة طلبات الحجز ونتائجها",
      "ربط البوت بقاعدة بيانات مركزية لإدارة المعلومات",
      "تقليل التدخل اليدوي في عمليات إدارة المواعيد",
      "تجربة محادثة ذكية ومنظمة لخدمة مراجعي العيادة"
    ],
    technologies: [
      "AI Agents",
      "n8n Automation",
      "Telegram Bot API",
      "Google Sheets",
      "Gemini AI",
      "JavaScript",
      "Workflow Automation",
      "REST API Integration",
      "Prompt Engineering"
    ],
    buttonText: "معاينة نظام العيادة الذكي",
    link: null,
    isUnderDevelopment: false
  },
  {
    id: "afaq-store",
    imageFileName: "afaqstor.png",
    publicImagePath: "/images/afaqstor.png",
    name: "آفاق ستور (AFAQ STORE)",
    description: "منصة تجارة وخدمات رقمية متكاملة، تم تطويرها باستخدام Flutter لتطبيق المستخدمين، وNestJS لبناء الواجهة الخلفية، مع لوحة تحكم إدارية مستقلة. تجمع المنصة أكثر من 600 خدمة لوسائل التواصل الاجتماعي وأكثر من 120 اشتراكًا وأداة للذكاء الاصطناعي في مكان واحد، مع توفير تجربة استخدام سهلة لإدارة الخدمات والطلبات والمحفظة الرقمية وعمليات الدفع والشحن. تعتمد المنصة على التكامل مع مزودي الخدمات الرقمية لتوفير خدمات ديناميكية وإدارة عمليات الشراء ومتابعتها بكفاءة.",
    keyFeatures: [
      "أكثر من 600 خدمة رقمية لوسائل التواصل الاجتماعي",
      "أكثر من 120 اشتراكًا وأداة للذكاء الاصطناعي",
      "تسجيل المستخدمين وتوثيق الحسابات باستخدام Google والبريد الإلكتروني",
      "محفظة رقمية لإدارة الأرصدة ومتابعة المعاملات المالية",
      "دعم وسائل شحن ودفع متعددة وفق الخيارات المتاحة",
      "نظام طلبات متكامل مع متابعة حالات الطلبات",
      "تكامل ديناميكي مع مزودي الخدمات الرقمية PRM4U وCoded Hub وApex Digital Gaming",
      "نظام تسعير وهوامش ربح ديناميكية",
      "إشعارات وإدارة حسابات المستخدمين",
      "لوحة تحكم إدارية مستقلة لإدارة الخدمات والطلبات والمستخدمين والعمليات",
      "تكامل مع Firebase Authentication وFirebase Admin للتحقق من الهوية",
      "واجهة عربية تدعم RTL وتصميم عصري متجاوب"
    ],
    technologies: [
      "Flutter",
      "Dart",
      "NestJS",
      "TypeScript",
      "Node.js",
      "Prisma ORM",
      "PostgreSQL",
      "Supabase",
      "Firebase Authentication",
      "Firebase Admin SDK",
      "REST API",
      "Next.js",
      "React",
      "Tailwind CSS",
      "Provider API Integration"
    ],
    buttonText: "استكشف مشروع آفاق ستور",
    link: "https://t.me/AfaqCode/101",
    isUnderDevelopment: false
  },
  {
    id: "afaq-code-platform",
    imageFileName: "afaq.png",
    publicImagePath: "/images/afaq.png",
    name: "منصة AFAQ CODE للحلول البرمجية",
    description: "الواجهة الرقمية الرسمية لمنظومة AFAQ CODE البرمجية؛ منصة متكاملة مخصصة لتقديم خدمات التحول الرقمي وتطوير الأنظمة السحابية وتطبيقات الموبايل للمؤسسات. تعكس المنصة هويتي الهندسية كـ Founder و Team Leader وتستعرض المعماريات البرمجية والمشاريع المنفذة.",
    keyFeatures: [
      "بنية هندسية متكاملة لتقديم الخدمات البرمجية والتحول الرقمي",
      "معرض تفاعلي للأعمال والأنظمة المنفذة بأحدث التقنيات",
      "لوحة تعريفية متطورة برؤية وتوجه فريق AFAQ CODE",
      "بوابة تواصل واستشارات تقنية سريعة للعملاء والمؤسسات",
      "تصميم مرن ومحسن بالكامل لمحركات البحث والأجهزة المختلفة"
    ],
    technologies: ["Next.js", "React", "TypeScript", "PHP", "MySQL", "Tailwind CSS", "REST API Integration"],
    buttonText: "معاينة المنصة المباشرة",
    link: "https://afaqcodesystem.42web.io/",
    isUnderDevelopment: false
  },
  {
    id: "mihwar-archiving-system",
    imageFileName: "mihwar.png",
    publicImagePath: "/images/mihwar.png",
    name: "نظام محور للأرشفة وإدارة الوثائق (Mihwar System)",
    description: "مشروع نظام أرشفة وإدارة مستندات إلكتروني متقدم مخصص للمؤسسات والشركات لتنظيم وتتبع الأرشيف الورقي والرقمي. يهدف النظام إلى إلغاء المعاملات الورقية وتأمين الوثائق الحساسة وفق أعلى معايير التشفير والأذونات والمراحل الإدارية (Workflow Management).",
    keyFeatures: [
      "أرشفة وتصنيف الوثائق والمستندات ببروتوكولات البحث السريع",
      "تتبع سريان المعاملات والربط بين الإدارات والأقسام",
      "نظام حماية صارم وصلاحيات متعددة مستويات التشفير",
      "أتمتة دورة حياة الوثيقة من الإنشاء حتى الأرشفة النهائية",
      "بنية تحتية حديثة قابلة للتوسع والتكامل المؤسسي"
    ],
    technologies: ["Next.js", "TypeScript", "Node.js API", "MySQL", "Authentication Protocols", "Role-Based Access"],
    buttonText: "معاينة تفاصيل النظام",
    link: "https://www.instagram.com/reel/DezNyIRILUN/?avpt=YmUyeHg2dnlhN2tp",
    isUnderDevelopment: false
  },
  {
    id: "tadbeer-erp-system",
    imageFileName: "tadbeer1.png",
    publicImagePath: "/images/tadbeer1.png",
    name: "نظام تدبير لإدارة المبيعات والمخازن (Tadbeer ERP)",
    description: "نظام ERP مكتبي متكامل جرى تطويره بلغة C# وبيئة WinForms خصيصاً لإدارة المبيعات، المخازن، ومحلات الهواتف الذكية. يحل النظام تعقيدات متابعة الأجهزة وتتبع الأرقام التسلسلية (IMEI) وتدقيق الفواتير والحسابات بمرونة عالية وأداء فائق بدون تهنيج.",
    keyFeatures: [
      "تتبع دقيق لأجهزة الهواتف الذكية برقم الـ IMEI الذاتي",
      "إدارة المخزون، المشتريات، المبيعات، والفواتير الفورية",
      "نظام أذونات وصلاحيات شجري للمستخدمين والموظفين",
      "إصدار تقارير مالي ومخزني دقيق وقابل للتصدير الطباعي",
      "قاعدة بيانات متينة ومحمية بـ Microsoft SQL Server"
    ],
    technologies: ["C#", ".NET WinForms", "Microsoft SQL Server", "Crystal Reports", "ERP Logic Architecture"],
    buttonText: "معاينة تفاصيل النظام",
    link: "https://afaqcodesystem.42web.io/project.html?id=3",
    isUnderDevelopment: false
  },
  {
    id: "smart-store-management",
    imageFileName: "tadbeer.png",
    publicImagePath: "/images/tadbeer.png",
    name: "منظومة المتجر الذكي لإدارة الأعمال (Smart Store)",
    description: "تطبيق ويب سحابي شامل تم تصميمه لتزويد أصحاب المتاجر والمشاريع التجارية بنظام إدارة مركزية ذكي للعمليات اليومية. يربط النظام بين المبيعات، المنتجات، الاشتراكات، وحسابات المستخدمين في بيئة آمنة وقابلة للوصول من أي جهاز عبر المتصفح.",
    keyFeatures: [
      "إدارة المنتجات، الأقسام، والمخزون السحابي لحظة بلحظة",
      "نظام اشتراكات وصلاحيات مرن حسب خطة العمل",
      "لوحة تحكم إحصائية تفاعلية لمتابعة المبيعات والأرباح",
      "واجهة مستخدم سريعة الاستجابة مبنية بـ Next.js و TypeScript",
      "تكامل خادم آمن مع قاعدة بيانات MySQL و RESTful APIs"
    ],
    technologies: ["Next.js", "TypeScript", "React", "PHP Backend", "MySQL", "Tailwind CSS"],
    buttonText: "معاينة النظام السحابي",
    link: "https://afaqcodesystem.42web.io/project.html?id=7",
    isUnderDevelopment: false
  },
  {
    id: "rasd-application",
    imageFileName: "rasd.png",
    publicImagePath: "/images/rasd.png",
    name: "تطبيق رصد الإخباري (Rasd App)",
    description: "تطبيق موبايل ذكي ومحترف تم بناؤه باستخدام فريمورك Flutter لتقديم تجربة قراءة إخبارية سلسة وإدارة الملاحظات الشخصية بأسلوب عصري. يحل التطبيق مشكلة تشتت المصادر الإخبارية وبطء التصفح من خلال تقديم واجهات ديناميكية مريحة للعين وتكامل مباشر مع قواعد البيانات المحلية.",
    keyFeatures: [
      "تصفح إخباري سريع ومبوب حسب الاهتمامات والمصادر",
      "نظام تدوين ملاحظات مدمج مع حفظ محلي باستخدام SQLite",
      "إدارة حالات التطبيق المتقدمة باستخدام Bloc State Management",
      "دعم الأوفلاين وقراءة المقالات المحفوظة بدون إنترنت",
      "واجهات مستخدم تفاعلية بتصميم Material Design 3"
    ],
    technologies: ["Flutter", "Dart", "Bloc Pattern", "SQLite Local DB", "REST API", "Clean Architecture"],
    buttonText: "معاينة مشروع التطبيق",
    link: "https://afaqcodesystem.42web.io/project.html?id=4",
    isUnderDevelopment: false
  },
  {
    id: "world-investment-landing",
    imageFileName: "world.png",
    publicImagePath: "/images/world.png",
    name: "صفحة هبوط عالم الاستثمار (World Investment)",
    description: "صفحة هبوط تسويقية عالية الفخامة تم بناء تصميمها بعناية لتمثيل المحافظ الاستثمارية والخدمات المالية بصورة احترافية تجذب المستثمرين. تركز الصفحة على تحسين معدلات التحويل (Conversion Rate Optimization) والأداء السريع وتوافق محركات البحث.",
    keyFeatures: [
      "تصميم عصري مبهر يضمن تجربة مستخدم فاخرة وموثوقة",
      "تهيئة فائقة لمحركات البحث (Advanced SEO Best Practices)",
      "أقسام تفاعلية لعرض الخدمات الاستثمارية وخطط النمو",
      "سرعة تحميل ممتازة وتوافق تام مع كافة الهواتف والشاشات",
      "أنيميشن ومؤثرات حركية خفيفة تضفي طابعاً احترافياً"
    ],
    technologies: ["HTML5", "CSS3 / Vanilla Styling", "JavaScript (ES6+)", "SEO Optimization", "Responsive Design"],
    buttonText: "معاينة صفحة الهبوط",
    link: "https://afaqcodesystem.42web.io/project.html?id=2",
    isUnderDevelopment: false
  }
];
