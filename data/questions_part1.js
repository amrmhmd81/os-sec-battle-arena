// OS Security Quiz Arena — Metadata + Questions 1 to 60 (Level 1: 30 Qs, Level 2: 30 Qs)
window.OS_SEC_CHAPTERS = [
  { id: 1, name: "أساسيات الـ OS والوظائف الـ 9", en: "OS Foundations & 9 Functions", slides: "3 – 6", color: "#6366f1" },
  { id: 2, name: "الهوية وبيئة الأمان والطبقات الـ 6", en: "Credentials, Bank Model & 6 Layers", slides: "7 – 11", color: "#14b8a6" },
  { id: 3, name: "الخدمات والمهام الإدارية والباسورد", en: "Services, Remote Access & Admin Tasks", slides: "12 – 16", color: "#a855f7" },
  { id: 4, name: "أمان الملفات و chmod ونماذج الوصول", en: "Files, chmod, ACL & DAC/MAC/RBAC", slides: "17 – 19", color: "#10b981" },
  { id: 5, name: "المفاهيم الـ 5 والمالوير وحقوق الملكية", en: "Key Concepts, Malware & Copyright", slides: "20 – 22", color: "#f43f5e" },
  { id: 6, name: "الذاكرة والتفويض وثغرات ويندوز الـ 10", en: "Buffer Overflow, AuthZ & Windows Vulns", slides: "23 – 25", color: "#f59e0b" },
  { id: 7, name: "منهجية NIST والنموذج الطبقي (8 طبقات)", en: "NIST RMF & 8-Layer OS Model", slides: "26 – 29", color: "#0ea5e9" },
  { id: 8, name: "تقوية النظام والجدران النارية و IDS/IPS", en: "Hardening, Firewalls, IDS/IPS & Whitelist", slides: "30 – 33", color: "#818cf8" },
  { id: 9, name: "الصيانة والـ Logging والـ Backups", en: "Maintenance, Logging & Backup/Recovery", slides: "34 – 35", color: "#06b6d4" },
  { id: 10, name: "أمان ويندوز والـ Virtualization", en: "Windows Security & Virtualization", slides: "36 – 38", color: "#eab308" }
];

window.OS_SEC_LEVELS = [
  { id: 1, name: "المستوى 1: الأساسيات", en: "Level 1 — Recruit", badge: "🟢 مبتدئ", color: "#10b981", desc: "التعريفات الأساسية، الطبقات، المكونات، والمصطلحات اللي لازم تكون في جيبك.", xpPerQ: 15 },
  { id: 2, name: "المستوى 2: الفهم والتطبيق", en: "Level 2 — Analyst", badge: "🔵 متوسط", color: "#38bdf8", desc: "المقارنات المهمة، حساب chmod، والتمييز بين الأدوات والنماذج الأمنية.", xpPerQ: 25 },
  { id: 3, name: "المستوى 3: سيناريوهات واقعية", en: "Level 3 — Defender", badge: "🟠 متقدم", color: "#f59e0b", desc: "سيناريوهات عملية وحوادث حقيقية من بنك الأسئلة والمنهج تحتاج تحليل وتشخيص.", xpPerQ: 35 },
  { id: 4, name: "المستوى 4: تحدي الامتحان والتركات", en: "Level 4 — CISO Boss", badge: "🔴 وحش المادة", color: "#f43f5e", desc: "أصعب تركات الامتحانات، أكواد NIST، قواعد الأولوية، وأسئلة التفاصيل الدقيقة!", xpPerQ: 50 }
];

window.OS_SEC_QUESTIONS_PART1 = [
  // ==================== LEVEL 1 (30 Questions) ====================
  {
    id: "Q001", level: 1, chapter: 1, guideSlide: 3, source: "Part 1 — Slide 3",
    qEn: "Which of the following best describes an Operating System (OS)?",
    qAr: "أيهما يصف نظام التشغيل (Operating System) بأدق شكل حسب المنهج؟",
    options: [
      "A collection of programs that allows a user to operate computer hardware",
      "A physical circuit board that stores data permanently",
      "A network router that encrypts Wi-Fi traffic",
      "An antivirus tool designed only to block pop-up ads"
    ],
    answer: 0,
    hintAr: "افتكر دور الـ OS كوسيط بين المستخدم والهاردوير.",
    explanationAr: "نظام التشغيل هو مجموعة برامج (Collection of programs) بتسمح للمستخدم يتعامل ويشغّل الـ Computer Hardware كوسيط ومترجم بينهم."
  },
  {
    id: "Q002", level: 1, chapter: 1, guideSlide: 3, source: "Part 1 — Slide 3",
    qEn: "In the 3 concentric layers of a computer system, which items belong to the Outer Layer (Different Software)?",
    qAr: "في مخطط الطبقات المتداخلة التلاتة، أنهي عناصر تنتمي للطبقة الخارجية (Outer Layer)؟",
    options: [
      "CPU, RAM, and Disk Drives",
      "Kernel and Hardware Abstraction Layer",
      "Internet browser, Antivirus software, Shell, and Customized applications",
      "BIOS firmware and Instruction Set Architecture"
    ],
    answer: 2,
    hintAr: "الطبقة الخارجية فيها كل البرامج والأدوات اللي فوق نظام التشغيل.",
    explanationAr: "الطبقة الخارجية (Application / Different Software) فيها الـ 8 عناصر: Internet browser، Utilities & tools، Antivirus، Programming languages، Program manager، Shell & command line، Customized apps، و Off-the-shelf apps."
  },
  {
    id: "Q003", level: 1, chapter: 1, guideSlide: 4, source: "Part 1 — Slide 5",
    qEn: "Which OS layer component acts as a specialized translator so the OS can control physical hardware like a printer?",
    qAr: "أنهي مكون في طبقة الـ OS بيشتغل كمترجم متخصص يخلي النظام يتحكم في قطعة هاردوير معينة زي الطابعة؟",
    options: ["File Systems", "Device Drivers", "Networking Protocols", "Program Manager"],
    answer: 1,
    hintAr: "فكر في الكلمة اللي بننزلها لما نشتري كارت شاشة أو طابعة جديدة!",
    explanationAr: "الـ Device Drivers (التعريفات) هي المترجم المتخصص اللي بيحول أوامر الـ OS (زي أمر الطباعة) للغة تفهمها قطعة الهاردوير."
  },
  {
    id: "Q004", level: 1, chapter: 1, guideSlide: 4, source: "Part 1 — Slide 6",
    qEn: "Which hardware component provides a high-speed temporary workspace for active running applications?",
    qAr: "أنهي مكون هاردوير بيوفر مساحة عمل مؤقتة وسريعة جداً للبرامج المفتوحة حالياً؟",
    options: ["Disk Drives", "Memory (RAM)", "Input/Output Devices", "BIOS"],
    answer: 1,
    hintAr: "ذاكرة سريعة لكنها مؤقتة (Temporary) مش تخزين دائم بعد الـ Shutdown.",
    explanationAr: "الـ RAM بتوفر High-speed temporary workspace للاحتفاظ ببيانات البرامج الشغالة حالياً، بينما Disk Drives للتخزين الدائم (Non-volatile)."
  },
  {
    id: "Q005", level: 1, chapter: 1, guideSlide: 6, source: "Part 1 — Slide 9",
    qEn: "What is defined as 'the smallest unit of execution that the CPU can run'?",
    qAr: "إيه المصطلح المتعرّف في السلايدز إنه 'أصغر وحدة تنفيذ يقدر الـ CPU يشغلها'؟",
    options: ["A Packet", "A Thread", "A Driver", "A Registry Key"],
    answer: 1,
    hintAr: "مذكور تحت وظيفة Runs software utilities and programs.",
    explanationAr: "الـ Thread هو أصغر وحدة تنفيذ (Smallest unit of execution) يقدر المعالج (CPU) يشغلها لما الـ OS يحمّل كود برنامج في الذاكرة."
  },
  {
    id: "Q006", level: 1, chapter: 1, guideSlide: 6, source: "Part 1 — Slide 10",
    qEn: "Which scheduling algorithms are specifically cited in the course for prioritizing and queuing batch jobs?",
    qAr: "إيه خوارزميات الجدولة المذكورة بالاسم في المنهج لترتيب أولويات المهام (Schedule Jobs)؟",
    options: [
      "AES and RSA",
      "First-Come-First-Served (FCFS) and Round-Robin",
      "DAC and MAC",
      "SSH and TLS"
    ],
    answer: 1,
    hintAr: "واحدة معناها 'اللي ييجي الأول يتنفذ الأول' والتانية بتقسم الوقت بالتساوي بالدور.",
    explanationAr: "السلايد ذكرت بالاسم خوارزميتي First-Come-First-Served (FCFS) و Round-Robin تحت وظيفة Schedule Jobs (مع مثال تشغيل Backup أوتوماتيك نص الليل)."
  },
  {
    id: "Q007", level: 1, chapter: 2, guideSlide: 7, source: "Part 1 — Slide 11",
    qEn: "Basic login credentials usually consist of two main parts. What are they?",
    qAr: "بيانات تسجيل الدخول الأساسية بتتكون عادة من جزئين رئيسيين، هما إيه؟",
    options: [
      "Firewall and Antivirus",
      "Identifier (Who you are) and Authenticator (Proof that it's you)",
      "Backup and Archive",
      "Kernel and Hardware"
    ],
    answer: 1,
    hintAr: "جزء يقول إنت مين (زي Username) وجزء يثبت إنك إنت (زي Password).",
    explanationAr: "أي Login Credential أساسي بيتكون من Identifier (مثل Username, Email, User ID) و Authenticator (مثل Password, PIN, Passphrase, Security Token)."
  },
  {
    id: "Q008", level: 1, chapter: 2, guideSlide: 7, source: "Part 1 — Slide 11",
    qEn: "Which of the following is an example of a Physical Digital Security Token mentioned in modern login credentials?",
    qAr: "أيهما مثال لمفتاح أمان رقمي USB ملموس مذكور في السلايدز؟",
    options: ["YubiKey", "Nessus", "Notepad", "Perl"],
    answer: 0,
    hintAr: "مفتاح USB صغير بتركبه في الجهاز لإثبات هويتك.",
    explanationAr: "الـ YubiKey هو المثال المذكور للـ USB Security Keys تحت فئة Digital Tokens & Certificates (وكمان تحت What You Have)."
  },
  {
    id: "Q009", level: 1, chapter: 2, guideSlide: 8, source: "Part 1 — Slide 12",
    qEn: "In the OS Security Environment 'Bank Model' analogy, what do the Bank Building, Safe, and Money represent respectively?",
    qAr: "في تشبيه البنك في بيئة أمان الـ OS، مبنى البنك والخزنة والفلوس بيمثلوا إيه بالترتيب؟",
    options: [
      "Hardware, Network, Users",
      "Operating System, Database, Data",
      "Firewall, Antivirus, Logs",
      "Browser, Kernel, RAM"
    ],
    answer: 1,
    hintAr: "المبنى بيحمي الخزنة، والخزنة جواها الفلوس!",
    explanationAr: "في تشبيه البنك: Bank Building = Operating System | Safe = Database | Money = Data. ولو المبنى اتخترق فالخزنة والفلوس في خطر!"
  },
  {
    id: "Q010", level: 1, chapter: 2, guideSlide: 9, source: "Part 1 — Slide 13",
    qEn: "What overarching umbrella covers all 6 Secure OS Layers?",
    qAr: "إيه القُبة أو المظلة الشاملة اللي بتغطي طبقات حماية الـ OS الستة؟",
    options: [
      "Peer-to-Peer Sharing",
      "Governance & Audits",
      "Manual Patching Only",
      "Default Configurations"
    ],
    answer: 1,
    hintAr: "موجودة فوق الـ 6 طبقات مباشرة في الرسمة الأصلية (Slide 13).",
    explanationAr: "قُبة Governance & Audits (الحوكمة والمراجعة) هي المظلة اللي بتراقب وتضمن تطبيق كل الـ 6 طبقات من Physical لحد App & Data."
  },
  {
    id: "Q011", level: 1, chapter: 2, guideSlide: 10, source: "Part 1 — Slide 14",
    qEn: "What is the primary purpose of UEFI Secure Boot in Layer 1 (Physical & Hardware Security)?",
    qAr: "إيه الوظيفة الأساسية لبروتوكول UEFI Secure Boot في الطبقة الأولى؟",
    options: [
      "To compress large log files automatically",
      "To prevent unauthorized or malicious software from loading when the computer turns on",
      "To share files over a P2P network",
      "To assign IP addresses via DHCP"
    ],
    answer: 1,
    hintAr: "اسمه Secure Boot — بيشتغل أول ما تدوس زرار الباور!",
    explanationAr: "UEFI (Unified Extensible Firmware Interface) Secure Boot هو بروتوكول إقلاع يمنع تحميل أي سوفتوير غير مصرح به أو خبيث وقت تشغيل الكمبيوتر."
  },
  {
    id: "Q012", level: 1, chapter: 3, guideSlide: 12, source: "Part 1 — Slide 20",
    qEn: "According to Figure 2-3, what are the THREE core components of an OS Security Environment used as access points to a database?",
    qAr: "إيه المكونات الثلاثة لبيئة أمن نظام التشغيل اللي بتشتغل كنقاط وصول لقاعدة البيانات؟",
    options: [
      "CPU, Monitor, and Printer",
      "Services, Files, and Memory",
      "BIOS, ISA, and USB",
      "HTML, CSS, and SQL"
    ],
    answer: 1,
    hintAr: "الـ Services هي المكون الرئيسي ومعاها اتنين كمان بنشرحهم بالتفصيل في الجزء التاني!",
    explanationAr: "المكونات الثلاثة في بيئة أمان الـ OS هي: Services (الرئيسي)، Files، و Memory."
  },
  {
    id: "Q013", level: 1, chapter: 3, guideSlide: 12, source: "Part 1 — Slide 22",
    qEn: "Using Fingerprint, Iris Scan, or Voice Patterns for login belongs to which authentication category?",
    qAr: "استخدام بصمة الصباع أو قزحية العين أو بصمة الصوت يتبع أنهي فئة تحقق؟",
    options: [
      "What You Know (Knowledge-based)",
      "What You Have (Possession-based)",
      "What You Are (Inherence / Biometrics)",
      "Where You Are (Location-based)"
    ],
    answer: 2,
    hintAr: "حاجة في جسمك وكيانك إنت!",
    explanationAr: "البصمات الحيوية (Biometrics) تتبع فئة What You Are (Inherence-based)، بينما الباسورد What You Know، والتوكن What You Have، والـ GPS/IP يتبع Where You Are."
  },
  {
    id: "Q014", level: 1, chapter: 3, guideSlide: 13, source: "Part 1 — Slide 23",
    qEn: "Which protocols represent Administrative Remote Access (providing full control & service configuration)?",
    qAr: "أنهي بروتوكولات تمثل الدخول الإداري عن بُعد (Administrative Access) اللي بيدي تحكم كامل في السيرفر؟",
    options: ["SSH and RDP", "HTTP and POP3", "DNS and ARP", "SMTP and ICMP"],
    answer: 0,
    hintAr: "واحد للينكس/التيرمينال المشفر والتاني لسطح المكتب البعيد في ويندوز.",
    explanationAr: "الدخول الإداري عن بُعد بيستخدم SSH و RDP (للتحكم الكامل وضبط الخدمات)، أما دخول المستخدمين (User Access) فبيستخدم FTP و Web Services و VPN."
  },
  {
    id: "Q015", level: 1, chapter: 3, guideSlide: 15, source: "Part 1 — Slide 28",
    qEn: "Which tool is cited in the course as an example for running weekly automated vulnerability scans across OS instances?",
    qAr: "إيه الأداة المذكورة كمثال في السلايدز لتشغيل فحص ثغرات أوتوماتيك أسبوعياً؟",
    options: ["Nessus", "Photoshop", "Notepad", "Excel"],
    answer: 0,
    hintAr: "أشهر أداة Vulnerability Scanner في مجال الأمن السيبراني!",
    explanationAr: "أداة Nessus مذكورة في الركن الرابع (Vulnerability Management) كمثال لتشغيل Weekly automated vulnerability scans."
  },
  {
    id: "Q016", level: 1, chapter: 3, guideSlide: 16, source: "Part 1 — Slide 31",
    qEn: "Which password policy rule specifically protects accounts against Brute-Force attacks by freezing login after repeated failures?",
    qAr: "أنهي قاعدة في سياسة كلمات السر بتحمي تحديداً ضد هجمات Brute-Force بقفل الحساب مؤقتاً بعد محاولات فاشلة؟",
    options: ["Password History", "Lockout Policy", "Minimum Length", "Consistent Naming"],
    answer: 1,
    hintAr: "اسمها فيه كلمة 'قفل'!",
    explanationAr: "الـ Lockout Policy بتقفل الحساب مؤقتاً بعد عدد معين من محاولات الدخول الغلط، فبتشلّ هجمات التخمين الآلي (Brute-Force)."
  },
  {
    id: "Q017", level: 1, chapter: 4, guideSlide: 17, source: "Part 2 — Slide 3",
    qEn: "In OS file permissions, what are the three basic permission types?",
    qAr: "إيه الأنواع التلاتة الأساسية لصلاحيات الملفات في أنظمة التشغيل؟",
    options: [
      "Create, Compress, Encrypt",
      "Read (r), Write (w), Execute (x)",
      "Ping, Trace, Route",
      "Scan, Patch, Boot"
    ],
    answer: 1,
    hintAr: "رموزهم r و w و x!",
    explanationAr: "الصلاحيات الأساسية الثلاثة هي Read (r=4)، Write (w=2)، و Execute (x=1) وبتتوزع على Owner و Group و Others."
  },
  {
    id: "Q018", level: 1, chapter: 5, guideSlide: 20, source: "Part 2 — Slide 7",
    qEn: "A known unpatched flaw in the Windows Kernel is best classified as a:",
    qAr: "عيب أو خلل أمني غير مرقّع (Unpatched flaw) في نواة ويندوز بيتصنّف كـ إيه في المفاهيم الخمسة؟",
    options: ["Vulnerability", "Privacy", "Confidentiality", "Policy"],
    answer: 0,
    hintAr: "نقطة ضعف أو فجوة موجودة في السوفتوير نفسه.",
    explanationAr: "الـ Vulnerability (الثغرة) هي نقطة ضعف أو عيب في الـ OS أو السوفتوير ممكن يستغلها تهديد (Threat) فيحصل Risk!"
  },
  {
    id: "Q019", level: 1, chapter: 5, guideSlide: 21, source: "Part 2 — Slide 8",
    qEn: "Which type of malicious code encrypts the victim's files and demands payment to restore access?",
    qAr: "أنهي نوع من البرمجيات الخبيثة بيشفر بياناتك ويطلب فدية عشان يفك التشفير؟",
    options: ["Adware", "Ransomware", "Worm", "Spyware"],
    answer: 1,
    hintAr: "مثالها الأشهر اللي جه في السلايدز هو WannaCry!",
    explanationAr: "الـ Ransomware (فيروس الفدية) يشفر ملفات الضحية ويطلب فدية (Ransom) لفك التشفير."
  },
  {
    id: "Q020", level: 1, chapter: 5, guideSlide: 21, source: "Part 2 — Slide 8",
    qEn: "Which malware type disguises itself as legitimate or free software to trick users into installing it?",
    qAr: "أنهي برمجية خبيثة بتتنكر في صورة برنامج مفيد أو مجاني عشان تخدع المستخدم ينزلها؟",
    options: ["Trojan", "Firewall", "Hypervisor", "Kerberos"],
    answer: 0,
    hintAr: "اسمه مستوحى من قصة حصان طروادة!",
    explanationAr: "الـ Trojan (حصان طروادة) بيتنكر في شكل برنامج طبيعي أو مجاني عشان يخدع المستخدم يشغّله على جهازه."
  },
  {
    id: "Q021", level: 1, chapter: 5, guideSlide: 22, source: "Part 2 — Slide 10",
    qEn: "Which license agreements are typical of Open Source software like the Linux Kernel and BSD?",
    qAr: "إيه التراخيص المشهورة للبرمجيات مفتوحة المصدر (Open Source) زي Linux و BSD؟",
    options: ["EULA only", "GPL, BSD, and MIT", "FIPS 199 and 200", "SNMP and MDAC"],
    answer: 1,
    hintAr: "تراخيص مفتوحة أشهرها اللي بيلزمك تشارك تعديلاتك (GPL).",
    explanationAr: "البرامج مفتوحة المصدر بتستخدم تراخيص زي GPL و BSD و MIT، أما البرامج المغلقة (Proprietary) زي Windows و macOS فبتستخدم EULA."
  },
  {
    id: "Q022", level: 1, chapter: 6, guideSlide: 25, source: "Part 2 — Slide 18",
    qEn: "What is Kerberos in Windows/network security?",
    qAr: "ما هو بروتوكول Kerberos كما ورد تعريفه في السلايدز؟",
    options: [
      "A disk defragmentation utility",
      "A network authentication protocol using secret-key cryptography and tickets without sending passwords",
      "A type of ransomware targeting email clients",
      "A command to list Windows registry hives"
    ],
    answer: 1,
    hintAr: "بيعتمد على 'التذاكر' وتشفير المفتاح السري عشان ميبعتش الباسورد على الشبكة!",
    explanationAr: "Kerberos هو بروتوكول تحقق آمن للشبكات بيستخدم Secret-key cryptography و Tickets لإثبات الهوية عبر شبكة غير آمنة من غير إرسال كلمات السر!"
  },
  {
    id: "Q023", level: 1, chapter: 7, guideSlide: 26, source: "Part 2 — Slide 21",
    qEn: "What are the 5 core functions of the NIST Cybersecurity Framework (CSF)?",
    qAr: "إيه الوظائف الخمسة الأساسية في إطار NIST Cybersecurity Framework (CSF)؟",
    options: [
      "Plan, Code, Build, Ship, Market",
      "Identify, Protect, Detect, Respond, and Recover",
      "Read, Write, Execute, Grant, Revoke",
      "Full, Incremental, Differential, Mirror, Snapshot"
    ],
    answer: 1,
    hintAr: "تبدأ بـ Identify وتنتهي بـ Recover!",
    explanationAr: "إطار NIST CSF بيتكون من 5 مراحل متتالية: Identify → Protect → Detect → Respond → Recover."
  },
  {
    id: "Q024", level: 1, chapter: 8, guideSlide: 30, source: "Part 2 — Slide 36",
    qEn: "Why do operating systems require 'Hardening' right after installation?",
    qAr: "ليه أنظمة التشغيل بتحتاج عملية تقوية (Hardening) بمجرد تنصيبها؟",
    options: [
      "Because default OS configurations are designed for ease of use, not maximum security",
      "Because default OS installations cannot run any applications",
      "Because hardening doubles the physical RAM size",
      "Because default OS has no kernel"
    ],
    answer: 0,
    hintAr: "الإعدادات الافتراضية هدفها راحة المستخدم وسهولة الاستخدام مش الأمان الصارم.",
    explanationAr: "الإعدادات الافتراضية لأي OS مصممة لـ Ease of Use (سهولة الاستخدام)، فبتسيب خدمات وبورتات كتير مفتوحة لازم نقفلها بالـ Hardening."
  },
  {
    id: "Q025", level: 1, chapter: 8, guideSlide: 32, source: "Part 2 — Slide 42",
    qEn: "Which firewall type combines multiple security features (firewall, antivirus, IPS) into a single device?",
    qAr: "أنهي نوع Firewall بيدمج أكتر من أداة أمان (جدار ناري + أنتي فيرس + IPS) في جهاز واحد؟",
    options: [
      "Packet-Filtering Firewall",
      "Unified Threat Management (UTM) Firewall",
      "Basic Host Firewall",
      "Proxy Script"
    ],
    answer: 1,
    hintAr: "كلمة Unified معناها موحّد/مدمج!",
    explanationAr: "الـ UTM (Unified Threat Management) بيجمع Firewall + Antivirus + IPS في جهاز واحد متكامل."
  },
  {
    id: "Q026", level: 1, chapter: 9, guideSlide: 35, source: "Part 2 — Slide 50",
    qEn: "Which recovery type restores a system completely from scratch onto brand-new hardware using a full backup image?",
    qAr: "أنهي نوع استرجاع (Recovery) بيرجّع النظام من الصفر على هاردوير جديد تماماً؟",
    options: ["Partial Recovery", "System Recovery", "Bare-Metal Recovery", "Incremental Recovery"],
    answer: 2,
    hintAr: "افتكر جملتنا بالبلدي: 'على حديدة جديدة'!",
    explanationAr: "الـ Bare-Metal Recovery بيرجّع النظام كامل من الصفر على هاردوير جديد (New hardware) باستخدام Complete backup image."
  },
  {
    id: "Q027", level: 1, chapter: 9, guideSlide: 35, source: "Part 2 — Slide 49",
    qEn: "Which backup type captures the exact state of a system at a specific point in time for quick recovery?",
    qAr: "أنهي نوع Backup بياخد 'لقطة' لحالة النظام في لحظة زمنية معينة للاسترجاع السريع؟",
    options: ["Snapshot Backup", "Archive Backup", "Differential Backup", "Offline Tape"],
    answer: 0,
    hintAr: "كلمة معناها 'لقطة كاميرا'!",
    explanationAr: "الـ Snapshot Backup بيلتقط حالة النظام في لحظة محددة (Point in time) عشان تقدر ترجع لها بسرعة فائقة."
  },
  {
    id: "Q028", level: 1, chapter: 10, guideSlide: 36, source: "Part 2 — Slide 53",
    qEn: "Where does Windows store user account information such as passwords?",
    qAr: "فين نظام ويندوز بيخزن معلومات حسابات المستخدمين زي كلمات السر؟",
    options: [
      "Security Account Manager (SAM)",
      "Device Manager",
      "Internet Information Services (IIS)",
      "Hardware Abstraction Layer (HAL)"
    ],
    answer: 0,
    hintAr: "اختصاره من 3 حروف بيبدأ بحرف S!",
    explanationAr: "في ويندوز: كل مستخدم ليه Security ID (SID)، ومعلوماته زي كلمات السر بتتخزن في الـ Security Account Manager (SAM)."
  },
  {
    id: "Q029", level: 1, chapter: 10, guideSlide: 36, source: "Part 2 — Slide 53",
    qEn: "Besides Windows itself, which specific third-party software does the lecture highlight for enabling Automatic Updates?",
    qAr: "بجانب نظام ويندوز نفسه، إيه البرامج المحددة اللي السلايد شددت على تفعيل Automatic Updates ليها؟",
    options: [
      "WinRAR and VLC",
      "Adobe Acrobat Reader, Flash Plugin, and Java",
      "Notepad and Paint",
      "Photoshop and Premiere"
    ],
    answer: 1,
    hintAr: "برامج PDF وملفات الفلاش ولغة برمجة مشهورة بكثرة ثغراتها زمان!",
    explanationAr: "Slide 53 ذكرت تحديداً: Windows + Adobe Acrobat Reader and Flash Plugin + Java لأنها كانت من أكتر البرامج اللي بيتم استغلال ثغراتها."
  },
  {
    id: "Q030", level: 1, chapter: 10, guideSlide: 37, source: "Part 2 — Slide 55",
    qEn: "Which encryption algorithm does Windows BitLocker use for Full Disk Encryption?",
    qAr: "إيه خوارزمية التشفير اللي بيستخدمها BitLocker لتشفير الهارد بالكامل؟",
    options: ["MD5", "AES", "HTML5", "SNMP"],
    answer: 1,
    hintAr: "أشهر خوارزمية تشفير متماثل معيارية من 3 حروف!",
    explanationAr: "BitLocker بيقوم بعمل Full Disk Encryption باستخدام خوارزمية AES القوية."
  },

  // ==================== LEVEL 2 (30 Questions — Comparisons & Applied Mastery) ====================
  {
    id: "Q031", level: 2, chapter: 2, guideSlide: 10, source: "Part 1 — Slide 15",
    qEn: "According to the CIS Benchmarks example in the course, what should Windows 'Minimum Password Length' be set to instead of the default 0?",
    qAr: "حسب مثال CIS Benchmarks في السلايدز، المفروض نضبط أقل طول للباسورد في ويندوز على كام حرف بدل الافتراضي 0؟",
    options: ["4 or more characters", "6 or more characters", "14 or more characters", "Exactly 8 characters maximum"],
    answer: 2,
    hintAr: "رقم أكبر من الـ 8 اللي في السياسة التقليدية!",
    explanationAr: "مثال Layer 2 (CIS Benchmarks) في Slide 15 بيقول تحديداً: ضبط Minimum Password Length في ويندوز على 14 حرف أو أكتر بدل Default = 0."
  },
  {
    id: "Q032", level: 2, chapter: 2, guideSlide: 11, source: "Part 1 — Slide 19",
    qEn: "How does a Web Application Firewall (WAF) differ from a Traditional Firewall?",
    qAr: "إيه الفرق الجوهري بين الـ WAF والـ Traditional Firewall؟",
    options: [
      "Traditional Firewall works at Layer 7 HTTP, while WAF only blocks IP addresses",
      "Traditional Firewall filters IPs and ports, while WAF inspects Layer 7 HTTP/HTTPS content to block SQLi and XSS",
      "WAF only protects physical data center doors",
      "There is no difference; they are synonyms"
    ],
    answer: 1,
    hintAr: "التقليدي يبص على البوابة والعنوان، والـ WAF يقرأ محتوى الطلب نفسه!",
    explanationAr: "الـ Traditional Firewall بيفلتر بناءً على IP و Port (مستوى النقل)، أما الـ WAF فيفحص محتوى HTTP/HTTPS على Layer 7 عشان يصد هجمات SQL Injection و XSS."
  },
  {
    id: "Q033", level: 2, chapter: 2, guideSlide: 11, source: "Part 1 — Slide 17",
    qEn: "What is the key limitation of 'Channel Encryption' (like TLS/VPN) highlighted by the highway analogy?",
    qAr: "إيه القيد المهم في الـ Channel Encryption (تشبيه الطريق السريع) اللي السلايد نبهت عليه؟",
    options: [
      "It slows the CPU by 90%",
      "It only protects data while traveling from point A to B; the data is unencrypted once it reaches its destination",
      "It only encrypts audio files",
      "It permanently deletes data after transmission"
    ],
    answer: 1,
    hintAr: "بيأمّن الطريق السريع بس (في الرحلة) — لكن أول ما البضاعة توصل المخزن؟",
    explanationAr: "Channel Encryption بيحمي البيانات وهي مسافرة في الطريق (In transit) من A لـ B فقط، لكنها بتبقى Unencrypted أول ما توصل لوجهتها (عشان كده بنحتاج Database/Disk encryption كمان)."
  },
  {
    id: "Q034", level: 2, chapter: 2, guideSlide: 11, source: "Part 1 — Slide 18",
    qEn: "How does 'Behavior Analysis' in Endpoint Protection detect an unknown ransomware attack?",
    qAr: "إزاي تقنية Behavior Analysis بتكشف هجمة ransomware جديدة ملهاش توقيع معروف؟",
    options: [
      "By comparing file names against a static dictionary only",
      "By monitoring real-time system activity to detect suspicious actions like a program suddenly encrypting multiple files",
      "By disabling the network cable manually",
      "By checking the user's password length"
    ],
    answer: 1,
    hintAr: "بتركز على 'التصرفات الغريبة' مش على بصمة/توقيع قديم!",
    explanationAr: "الـ Behavior Analysis بيراقب السلوك لحظياً فيكتشف ويوقف تصرفات مريبة زي برنامج بدأ فجأة يشفر ملفات كتير — حتى لو ملوش Virus Signature قديم!"
  },
  {
    id: "Q035", level: 2, chapter: 3, guideSlide: 12, source: "Part 1 — Slide 22",
    qEn: "Restricting server access to only the corporate office Wi-Fi and specific GPS coordinates uses which authentication factor?",
    qAr: "تقييد الدخول للسيرفر بحيث يشتغل بس من شبكة المكتب وإحداثيات GPS معينة بيتبع أنهي فئة؟",
    options: [
      "What You Know",
      "What You Have",
      "What You Are",
      "Where You Are (Location-based)"
    ],
    answer: 3,
    hintAr: "بتتأكد من المكان الجغرافي والشبكة!",
    explanationAr: "التحقق من IP Address Restrictions و Geolocation/GPS و Trusted Office Network يتبع فئة Where You Are (Location-based)."
  },
  {
    id: "Q036", level: 2, chapter: 3, guideSlide: 13, source: "Part 1 — Slide 23",
    qEn: "An attacker steals an already authenticated user's active token/cookie to impersonate them over a remote connection. What attack is this?",
    qAr: "مهاجم سرق جلسة دخول مفتوحة وموثّقة بالفعل لمستخدم عشان يدخل مكانه من غير باسورد — دي هجمة إيه؟",
    options: ["Brute Force", "Denial-of-Service (DoS)", "Session Hijacking", "Buffer Overflow"],
    answer: 2,
    hintAr: "اختطاف الجلسة المفتوحة!",
    explanationAr: "Session Hijacking بيستهدف الـ Authenticated Sessions المفتوحة فعلياً، بينما MITM يستهدف Unencrypted data و Brute Force يستهدف Weak credentials."
  },
  {
    id: "Q037", level: 2, chapter: 3, guideSlide: 14, source: "Part 1 — Slide 27",
    qEn: "Automatically creating an employee's OS account on day one and immediately revoking it when they resign is an example of:",
    qAr: "إنشاء حساب لموظف جديد فور تعيينه وإلغاءه فوراً عند مغادرته الشركة ده مثال على إيه؟",
    options: [
      "User Account Provisioning & Deprovisioning",
      "Vulnerability Scanning",
      "Bare-Metal Recovery",
      "Hardware Abstraction"
    ],
    answer: 0,
    hintAr: "إدارة دورة حياة الحساب (Onboarding / Offboarding) تحت IAM.",
    explanationAr: "تندرج تحت IAM (الركن 3): User Account Provisioning (الإنشاء عند التعيين) و Deprovisioning (الإلغاء الفوري عند المغادرة)."
  },
  {
    id: "Q038", level: 2, chapter: 3, guideSlide: 15, source: "Part 1 — Slide 29",
    qEn: "Aggregating Windows Security Event Logs and Linux syslog into one central dashboard for analysis is the role of a:",
    qAr: "تجميع سجلات Windows Event Logs و Linux syslog في منصة مركزية واحدة للتحليل والمراقبة ده دور إيه؟",
    options: ["SIEM (Security Information and Event Management)", "BIOS", "P2P Client", "WSH"],
    answer: 0,
    hintAr: "أشهر اختصار من 4 حروف في غرف الـ SOC!",
    explanationAr: "منصة الـ SIEM بتجمع وتحليل Logs من كل الأنظمة (Windows & Linux) في مكان مركزي وتطلع Alerts فورية عند أي نشاط مشبوه."
  },
  {
    id: "Q039", level: 2, chapter: 4, guideSlide: 17, source: "Part 2 — Slide 3",
    qEn: "What permissions does the Linux command `chmod 755 myfile` grant to Owner, Group, and Others respectively?",
    qAr: "الأمر `chmod 755 myfile` بيدي صلاحيات إيه بالظبط لـ Owner و Group و Others بالترتيب؟",
    options: [
      "Owner: r-- | Group: rwx | Others: rwx",
      "Owner: rwx (7) | Group: r-x (5) | Others: r-x (5)",
      "Owner: rw- (6) | Group: r-- (4) | Others: --- (0)",
      "Owner: r-x (5) | Group: r-x (5) | Others: rwx (7)"
    ],
    answer: 1,
    hintAr: "احسبها: r=4, w=2, x=1. يبقى 7=4+2+1 و 5=4+0+1!",
    explanationAr: "الرقم 7 = 4+2+1 (rwx تحكم كامل للمالك)، والرقم 5 = 4+0+1 (r-x قراءة وتشغيل فقط بدون تعديل للمجموعة والآخرين)."
  },
  {
    id: "Q040", level: 2, chapter: 4, guideSlide: 17, source: "Part 2 — Slide 3",
    qEn: "If you want the Owner to have Read+Write (no execute), Group to have Read only, and Others to have NO access, what `chmod` value should you use?",
    qAr: "لو عايز المالك يقرأ ويكتب بس (من غير تشغيل)، والمجموعة تقرأ بس، والباقي ممنوع تماماً — تكتب `chmod` كام؟",
    options: ["chmod 755", "chmod 640", "chmod 777", "chmod 544"],
    answer: 1,
    hintAr: "المالك = 4+2 | المجموعة = 4 | الباقي = 0.",
    explanationAr: "Owner: rw- = 4+2 = 6 | Group: r-- = 4 | Others: --- = 0 ← إذن الأمر هو chmod 640!"
  },
  {
    id: "Q041", level: 2, chapter: 4, guideSlide: 19, source: "Part 2 — Slide 6",
    qEn: "In which access control model does the System Policy Engine enforce rules using security labels (Confidential, Secret) and clearances, so users CANNOT change permissions?",
    qAr: "في أنهي نموذج تحكم في الوصول بيفرض النظام القواعد بناءً على التصنيفات (Secret/Confidential) ومستويات التصريح بحيث المستخدم ميقدرش يغير الصلاحية؟",
    options: [
      "Discretionary Access Control (DAC)",
      "Mandatory Access Control (MAC)",
      "Peer-to-Peer Access",
      "Unrestricted Access"
    ],
    answer: 1,
    hintAr: "كلمة 'إلزامي' بالإنجليزي — النظام هو اللي بيفرضه ومفيش اختيار للمستخدم!",
    explanationAr: "في MAC (Mandatory Access Control) النظام هو اللي بيفرض القواعد بالتصنيفات (Labels) والـ Clearances ومستحيل المستخدم يعدّلها، عكس DAC اللي صاحب الملف بيتحكم فيه بمزاجه."
  },
  {
    id: "Q042", level: 2, chapter: 4, guideSlide: 19, source: "Part 2 — Slide 6",
    qEn: "Alice owns REPORT.DOC and manually grants Read access to Bob and Group TeamA via an ACL. Which access control model is this?",
    qAr: "Alice تملك ملف REPORT.DOC وبمزاجها ادّت Bob ومجموعة TeamA صلاحية قراءة عبر ACL — ده أنهي نموذج؟",
    options: [
      "Mandatory Access Control (MAC)",
      "Discretionary Access Control (DAC)",
      "Bare-Metal Access Control",
      "BIOS Access Control"
    ],
    answer: 1,
    hintAr: "صاحب الملف (File Owner) هو اللي بيتصرف ويدي صلاحيات!",
    explanationAr: "ده المثال النصّي في Slide 6 لـ DAC (Discretionary Access Control): يعتمد على Owner-Managed و ACLs و User Responsibility."
  },
  {
    id: "Q043", level: 2, chapter: 5, guideSlide: 20, source: "Part 2 — Slide 7",
    qEn: "What is the key difference between Privacy and Confidentiality in OS security?",
    qAr: "إيه الفرق الأساسي بين الخصوصية (Privacy) والسرية (Confidentiality)؟",
    options: [
      "Privacy is user control/consent over personal data; Confidentiality ensures data is accessible only to authorized parties (e.g., via BitLocker encryption)",
      "Privacy uses BitLocker encryption; Confidentiality is only about Android location pop-ups",
      "Privacy applies only to Windows; Confidentiality applies only to Linux",
      "They mean the exact same thing"
    ],
    answer: 0,
    hintAr: "اربط Privacy بـ User Consent (إذن تطبيق Android)، و Confidentiality بالتشفير (BitLocker/FileVault).",
    explanationAr: "Privacy = تحكمك وموافقتك على جمع واستخدام بياناتك الشخصية (زي أذونات تطبيقات Android). أما Confidentiality = ضمان إن البيانات متاحة للمصرح ليهم بس (زي التشفير بـ BitLocker/FileVault)."
  },
  {
    id: "Q044", level: 2, chapter: 5, guideSlide: 21, source: "Part 2 — Slide 9",
    qEn: "How does Anti-Malware differ from traditional Antivirus according to the course?",
    qAr: "إزاي الـ Anti-Malware يختلف عن الـ Antivirus التقليدي حسب السلايدز؟",
    options: [
      "Antivirus is newer and protects against zero-day exploits only",
      "Antivirus focuses on traditional signatures (viruses, Trojans, worms), while Anti-Malware covers a broader modern spectrum including ransomware, spyware, adware, and zero-day exploits",
      "Anti-Malware cannot detect ransomware",
      "Antivirus is a hardware device while Anti-Malware is a BIOS setting"
    ],
    answer: 1,
    hintAr: "واحد تقليدي للتواقيع المعروفة والتاني أشمل وأحدث!",
    explanationAr: "الـ Antivirus متخصص في التواقيع التقليدية (Viruses, Trojans, Worms)، أما الـ Anti-Malware فأوسع وبيحمي من التهديدات الحديثة (Ransomware, Spyware, Adware, Zero-day exploits)."
  },
  {
    id: "Q045", level: 2, chapter: 5, guideSlide: 22, source: "Part 2 — Slide 10",
    qEn: "Which security measures best mitigate risks in Third-Party Drivers & Applications?",
    qAr: "إيه إجراءات الأمان المذكورة في السلايدز لتقليل مخاطر التعريفات والتطبيقات الخارجية (Third-Party Drivers & Apps)؟",
    options: [
      "Security by obscurity and piracy",
      "Signed drivers and application sandboxing",
      "Turning off automatic updates",
      "Enabling P2P sharing"
    ],
    answer: 1,
    hintAr: "تعريفات موقّعة رقمياً + عزل التطبيقات في صندوق رمل!",
    explanationAr: "عشان نمنع الأبواب الخلفية في برامج وتعريفات الطرف الثالث، بنستخدم Signed drivers (تعريفات موقعة موثوقة) و Application sandboxing (عزل التطبيقات)."
  },
  {
    id: "Q046", level: 2, chapter: 6, guideSlide: 24, source: "Part 2 — Slide 14",
    qEn: "What is the exact distinction between 'Rights' and 'Privileges' in Authorization?",
    qAr: "إيه الفرق الدقيق بين Rights (الحقوق) و Privileges (الامتيازات)؟",
    options: [
      "Rights are basic entitlements a user inherently has; Privileges are special permissions granted to perform specific actions",
      "Rights are only for admins; Privileges are only for guests",
      "Privileges happen before Authentication; Rights happen after",
      "Rights are hardware components; Privileges are software"
    ],
    answer: 0,
    hintAr: "افتكر: Right = حق أساسي فطري، Privilege = امتياز خاص يُمنح ليك.",
    explanationAr: "حسب Slide 14: الـ Rights هي استحقاقات أساسية يمتلكها المستخدم بالأصل (Inherently has)، أما الـ Privileges فهي صلاحيات خاصة تُمنح لتنفيذ أفعال محددة."
  },
  {
    id: "Q047", level: 2, chapter: 6, guideSlide: 25, source: "Part 2 — Slide 18",
    qEn: "Why is Windows Scripting Host (WSH) listed among the Top 10 Windows vulnerabilities?",
    qAr: "ليه Windows Scripting Host (WSH) موجود في قائمة أخطر 10 ثغرات لويندوز؟",
    options: [
      "Because it encrypts the hard drive automatically",
      "Because it executes scripts (VBScript, JScript) and can be abused by malware to run malicious scripts automatically",
      "Because it disables the mouse and keyboard",
      "Because it replaces the BIOS"
    ],
    answer: 1,
    hintAr: "اسمه Scripting Host — بيشغل سكريبتات زي VBScript و JScript!",
    explanationAr: "الـ WSH بيسمح بتشغيل سكريبتات VBScript و JScript، وده بيخلي البرمجيات الخبيثة تستغل ثغراته لتشغيل أكواد ضارة أوتوماتيك."
  },
  {
    id: "Q048", level: 2, chapter: 7, guideSlide: 26, source: "Part 2 — Slide 21",
    qEn: "Which NIST publication specifically focuses on protecting sensitive data on NON-FEDERAL systems (e.g., configuration management and user privileges)?",
    qAr: "أنهي معيار من معايير NIST مخصص تحديداً لحماية البيانات الحساسة على الأنظمة غير الفيدرالية (Non-federal systems)؟",
    options: ["NIST SP 800-53", "NIST SP 800-171", "FIPS 199", "ISO 9001"],
    answer: 1,
    hintAr: "الرقم التاني في الشريحة اللي فيه 171!",
    explanationAr: "NIST SP 800-171 مخصص للأنظمة غير الفيدرالية (Non-federal systems)، أما NIST SP 800-53 فبيوفر ضوابط الأمان العامة لأنظمة التشغيل."
  },
  {
    id: "Q049", level: 2, chapter: 7, guideSlide: 29, source: "Part 2 — Slide 30",
    qEn: "When Microsoft Word prints a document, what role does the Printer Driver play after receiving the job from Windows HAL?",
    qAr: "لما تطبع ملف من Word، إيه دور الـ Printer Driver بعد ما يستلم الأمر من طبقة Windows HAL؟",
    options: [
      "It converts the print job into printer-specific language like PCL or PostScript",
      "It encrypts the entire hard drive with AES",
      "It boots the Linux kernel",
      "It runs a Nessus vulnerability scan"
    ],
    answer: 0,
    hintAr: "بيترجم الأمر للغة تفهمها الطابعة (حرفين أو كلمة بتبدأ بـ P)!",
    explanationAr: "Word يبعت للـ HAL ← والـ HAL يبعت للـ Driver المخصص ← والـ Driver يحوّل الأمر للغة الطابعة زي PCL أو PostScript فـ HP/Canon/Epson تطبع فوراً!"
  },
  {
    id: "Q050", level: 2, chapter: 8, guideSlide: 31, source: "Part 2 — Slide 39",
    qEn: "Which built-in tools are mentioned in the course to disable unnecessary startup programs/services on Windows and Linux respectively?",
    qAr: "إيه الأدوات المذكورة في المنهج لتعطيل الخدمات الزائدة في Windows و Linux بالترتيب؟",
    options: [
      "regedit (Windows) and chmod (Linux)",
      "msconfig (Windows) and yast (Linux)",
      "BitLocker (Windows) and Perl (Linux)",
      "IIS (Windows) and SSH (Linux)"
    ],
    answer: 1,
    hintAr: "أمر في ويندوز بيبدأ بـ ms... وأداة في لينكس من 4 حروف!",
    explanationAr: "Slide 39 ذكرت: أمر msconfig في ويندوز، وأداة yast (أو ما يعادلها) في لينكس، بجانب Control Panel."
  },
  {
    id: "Q051", level: 2, chapter: 8, guideSlide: 32, source: "Part 2 — Slide 43",
    qEn: "What is the fundamental operational difference between an IDS and an IPS?",
    qAr: "إيه الفرق الأساسي في طريقة العمل بين IDS و IPS؟",
    options: [
      "IDS blocks traffic automatically; IPS only sends alerts",
      "IDS runs passively to monitor and alert without blocking; IPS runs inline to automatically block/drop malicious traffic in real time",
      "IDS is only for hardware; IPS is only for passwords",
      "IPS cannot inspect network packets"
    ],
    answer: 1,
    hintAr: "D = Detection (كشف وإنذار بس) | P = Prevention (منع وحظر فوري)!",
    explanationAr: "الـ IDS بيشتغل Passive (مراقبة وإنذار فقط عبر sensors/agents بدون حظر)، أما الـ IPS فبيشتغل Inline جوه مسار الشبكة ويقدر يعمل Drop / Block / Modify لحظياً!"
  },
  {
    id: "Q052", level: 2, chapter: 8, guideSlide: 32, source: "Part 2 — Slide 42",
    qEn: "Which firewall type tracks active connections and makes allow/block decisions based on connection context?",
    qAr: "أنهي نوع Firewall بيتابع حالة الاتصالات النشطة ويقرر السماح أو المنع بناءً على السياق (Context)؟",
    options: [
      "Packet-Filtering Firewall",
      "Stateful Inspection Firewall",
      "Air-Gap Firewall",
      "BIOS Firewall"
    ],
    answer: 1,
    hintAr: "اسمه فيه كلمة State (حالة الاتصال)!",
    explanationAr: "الـ Stateful Inspection Firewall بيتابع حالة الاتصالات النشطة (Active connections) ويقرر حسب السياق، عكس Packet-Filtering اللي بيبص على IP/Port بس."
  },
  {
    id: "Q053", level: 2, chapter: 9, guideSlide: 35, source: "Part 2 — Slide 49",
    qEn: "What is the exact difference between an Incremental Backup and a Differential Backup?",
    qAr: "إيه الفرق الدقيق بين Incremental Backup و Differential Backup؟",
    options: [
      "Incremental saves changes since the last backup of ANY type; Differential saves all changes since the last FULL backup",
      "Incremental copies the entire drive every day; Differential only copies deleted files",
      "Differential is always smaller than Incremental",
      "Incremental requires legal archiving for 10 years"
    ],
    answer: 0,
    hintAr: "Incremental = من آخر أي Backup | Differential = من آخر Full Backup!",
    explanationAr: "دي من أضمن أسئلة الامتحانات: Incremental يحفظ التغييرات منذ آخر backup من أي نوع (أسرع وأصغر)، أما Differential فيحفظ كل التغييرات منذ آخر Full Backup (أسهل في الاسترجاع)."
  },
  {
    id: "Q054", level: 2, chapter: 10, guideSlide: 37, source: "Part 2 — Slide 55",
    qEn: "How does EFS (Encrypting File Systems) differ from BitLocker in Windows?",
    qAr: "إيه الفرق بين EFS و BitLocker في نظام ويندوز؟",
    options: [
      "EFS encrypts individual files/folders (configured via Local Security Policy), while BitLocker provides Full Disk Encryption with AES",
      "EFS is for Linux and BitLocker is for Mac",
      "BitLocker only encrypts text files",
      "EFS is a network firewall"
    ],
    answer: 0,
    hintAr: "واحد على مستوى الملفات (File System) والتاني على مستوى الهارد كله (Full Disk)!",
    explanationAr: "EFS بيشفر ملفات وفولدرات محددة ويُضبط من Local Security Policy، أما BitLocker فبيشفر الهارد بالكامل (Full Disk Encryption) بخوارزمية AES."
  },
  {
    id: "Q055", level: 2, chapter: 6, guideSlide: 24, source: "Question Bank #41", bankScenarioNum: 41,
    qEn: "A user swipes a magnetic card at the door to enter the company's server room. What type of authentication is this?",
    qAr: "موظف بيمرر كارت ممغنط على الباب عشان يدخل غرفة السيرفرات في الشركة — ده أنهي نوع Authentication؟",
    options: [
      "Digital authentication",
      "Physical authentication",
      "Kerberos ticket authentication",
      "Anonymous authentication"
    ],
    answer: 1,
    hintAr: "دخول مادي لمكان حقيقي باستخدام كارت ممغنط أو بصمة!",
    explanationAr: "سيناريو 41 من بنك الأسئلة: الـ Physical Authentication بيسمح بالدخول المادي لممتلكات الشركة باستخدام Magnetic Cards أو Biometrics."
  },
  {
    id: "Q056", level: 2, chapter: 6, guideSlide: 24, source: "Question Bank #42", bankScenarioNum: 42,
    qEn: "A user logs in successfully with username and password, then tries to delete a system file and is blocked. Which security process stopped them?",
    qAr: "مستخدم سجل دخول بنجاح باليوزر والباسورد، وبعدين حاول يمسح ملف نظام فاتمنع — أنهي عملية أمنية اللي وقّفته؟",
    options: ["Authentication", "Authorization", "Virtualization", "Defragmentation"],
    answer: 1,
    hintAr: "هو خلاص أثبت هويته (AuthN)، لكن معندوش صلاحية للفعل ده!",
    explanationAr: "سيناريو 42 من بنك الأسئلة: بما إنه دخل بنجاح يبقى عدّى مرحلة Authentication. اللي منعته يمسح الملف هي مرحلة Authorization لأنها بتفحص هل معاه صلاحية الفعل ده ولا لأ."
  },
  {
    id: "Q057", level: 2, chapter: 10, guideSlide: 36, source: "Question Bank #45", bankScenarioNum: 45,
    qEn: "A Windows auditing program asks for the Security ID (SID). What entity does a SID uniquely identify in Windows?",
    qAr: "برنامج مراجعة في ويندوز طلب الـ Security ID (SID) — الـ SID ده بيعرّف إيه بالظبط في ويندوز؟",
    options: ["A User (Account)", "A Printer Driver", "A BIOS Version", "A Backup Archive"],
    answer: 0,
    hintAr: "حتى لو اسم المستخدم اتغير، الرقم الأمني ده بيفضل ثابت!",
    explanationAr: "سيناريو 45 من بنك الأسئلة: في ويندوز بيتم تعريف كل مستخدم (User) برقم فريد اسمه Security ID (SID) حتى لو اتغير اسمه."
  },
  {
    id: "Q058", level: 2, chapter: 8, guideSlide: 33, source: "Question Bank #48", bankScenarioNum: 48,
    qEn: "You need to transmit a sensitive file between two servers securely over a network. Which protocol should you use to protect it during transmission?",
    qAr: "محتاج تبعت ملف حساس بين سيرفرين عبر الشبكة بأمان — أنهي بروتوكول تستخدمه لحماية الملف أثناء النقل؟",
    options: ["Telnet", "SSH (Secure Shell)", "Unencrypted FTP", "P2P Sharing"],
    answer: 1,
    hintAr: "بروتوكول التشفير المذكور في Application Security للنقل (For transmit)!",
    explanationAr: "سيناريو 48 من بنك الأسئلة: حسب Application Security (Slide 46) نستخدم التشفير أثناء النقل عبر SSH connections، وبنرفض Telnet لأنه Plaintext."
  },
  {
    id: "Q059", level: 2, chapter: 9, guideSlide: 34, source: "Question Bank #35", bankScenarioNum: 35,
    qEn: "Your manager asks how to guarantee the company can recover its files if the server crashes today. Which Maintenance task directly addresses this?",
    qAr: "مديرك سألك إزاي نضمن إننا نقدر نرجّع ملفاتنا لو السيرفر وقع النهاردة — أنهي مهمة صيانة ترد بيها؟",
    options: [
      "Disabling BIOS boot order",
      "Performing regular backups",
      "Installing Internet Explorer",
      "Running msconfig"
    ],
    answer: 1,
    hintAr: "عمل نسخ من المعلومات عشان نقدر نسترجعها وقت الضياع!",
    explanationAr: "سيناريو 35 من بنك الأسئلة: مهمة Performing regular backups تحت مرحلة Maintenance هي اللي بتضمن وجود نسخ جاهزة للاسترجاع لو النظام وقع."
  },
  {
    id: "Q060", level: 2, chapter: 6, guideSlide: 23, source: "Question Bank #40", bankScenarioNum: 40,
    qEn: "What is the primary security purpose of applying a Service Pack or security patch to an OS?",
    qAr: "إيه الهدف الأمني الأساسي من تثبيت Service Pack أو Patch على نظام التشغيل؟",
    options: [
      "To delete all user accounts",
      "To fix security vulnerabilities, bugs, or memory corruption by replacing flawed code",
      "To enable P2P file sharing by default",
      "To remove encryption from the hard drive"
    ],
    answer: 1,
    hintAr: "بيعدل الملفات والمكتبات والتعريفات عشان يقفل الثغرات!",
    explanationAr: "سيناريو 40 من بنك الأسئلة: الـ Service Pack / Patch بيصلّح الثغرات الأمنية والعيوب البرمجية (زي Buffer Overflow) بتعديل أو استبدال الكود المعطوب."
  }
];
