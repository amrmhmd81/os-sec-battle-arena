// OS Security Quiz Arena — Questions 61 to 120 (Level 3: 35 Qs, Level 4: 25 Qs)
// Includes ALL remaining Ali Tito Question Bank Scenarios so all 50 scenarios (1..50) are 100% covered!
window.OS_SEC_QUESTIONS_PART2 = [
  // ==================== LEVEL 3 (35 Questions — Real-World Scenarios) ====================
  {
    id: "Q061", level: 3, chapter: 7, guideSlide: 28, source: "Question Bank #1", bankScenarioNum: 1,
    qEn: "A developer writes a program that tries to write directly to the hard disk bypassing the OS to save time, and it immediately crashes. Why did it fail, and what mechanism MUST it use instead?",
    qAr: "مبرمج كتب برنامج يحاول يكتب على الهارد مباشرة متجاهلاً الـ OS عشان يوفر وقت، فالبرنامج عمل Crash فوراً. ليه فشل وإيه الآلية الصح؟",
    options: [
      "User Space programs cannot access hardware directly; it must use System Calls to ask the kernel",
      "The hard drive is full; it must use BitLocker",
      "It needs a magnetic card for physical authentication",
      "It should disable the firewall first"
    ],
    answer: 0,
    hintAr: "البرامج في User Space ممنوع تلمس الهاردوير مباشرة — لازم تعدي على الكوبري!",
    explanationAr: "سيناريو 1 من بنك الأسئلة: تطبيقات الـ User Space معزولة عن الهاردوير لحماية النظام؛ لازم تطلب العملية من الـ Kernel عن طريق System Calls (مثل open() و read()/write())."
  },
  {
    id: "Q062", level: 3, chapter: 7, guideSlide: 27, source: "Question Bank #2", bankScenarioNum: 2,
    qEn: "You are designing software that needs to understand the exact machine-level commands the CPU executes. Which layer serves as the bridge between software instructions and physical hardware execution?",
    qAr: "بتصمم سوفتوير محتاج يفهم أوامر لغة الآلة اللي الـ CPU بينفذها — أنهي طبقة هي الجسر بين تعليمات السوفتوير والتنفيذ الفيزيائي على الهاردوير؟",
    options: [
      "User Space",
      "Instruction Set Architecture (ISA)",
      "Application Whitelist",
      "Windows Registry"
    ],
    answer: 1,
    hintAr: "الطبقة السادسة في النموذج الطبقي فوق الـ Hardware مباشرة!",
    explanationAr: "سيناريو 2 من بنك الأسئلة: طبقة الـ Instruction Set Architecture (ISA) هي اللي بتحدد أوامر لغة الآلة اللي المعالج بيفهمها وبتوصل بين السوفتوير والهاردوير."
  },
  {
    id: "Q063", level: 3, chapter: 7, guideSlide: 27, source: "Question Bank #3", bankScenarioNum: 3,
    qEn: "A computer powers on and successfully initializes its hardware, but fails to load the OS kernel. Which layer handles hardware initialization during startup, and where is the failure occurring?",
    qAr: "جهاز فتح وجهّز الهاردوير بنجاح، بس فشل يحمّل الـ OS Kernel — أنهي مكون بيجهز الهاردوير وقت الإقلاع وفين العطل؟",
    options: [
      "The WAF failed to inspect HTTP packets",
      "BIOS initializes hardware during startup; the failure is in the BIOS-to-Kernel transition (Bootloader / boot sector)",
      "The printer driver is missing in User Space",
      "System Restore deleted the RAM"
    ],
    answer: 1,
    hintAr: "طبقة 5 فيها حاجتين: واحدة بتبدأ وقت التشغيل والتانية بتستلم بعدها!",
    explanationAr: "سيناريو 3 من بنك الأسئلة: الـ BIOS بيجهز الهاردوير وقت الإقلاع ثم يسلّم التحكم للـ Bootloader عشان يحمّل الـ Kernel — فالفشل هنا في مرحلة الانتقال دي."
  },
  {
    id: "Q064", level: 3, chapter: 7, guideSlide: 27, source: "Question Bank #4", bankScenarioNum: 4,
    qEn: "A malicious application tries to manage CPU scheduling directly. What security risk does this pose, and which layer prevents it?",
    qAr: "تطبيق خبيث بيحاول يتحكم في جدولة الـ CPU مباشرة — إيه الخطر الأمني وأنهي طبقة بتتحكم في ده وتمنعه؟",
    options: [
      "Risk: Copyright infringement | Layer: Physical World",
      "Risk: Monopolizing resources causing Denial of Service (DoS) | Layer: Kernel",
      "Risk: SQL Injection | Layer: HAL",
      "Risk: Adware pop-ups | Layer: Browser"
    ],
    answer: 1,
    hintAr: "لو برنامج واحد استولى على الـ CPU كله، باقي النظام هيقف!",
    explanationAr: "سيناريو 4 من بنك الأسئلة: لو تطبيق اتحكم في جدولة الـ CPU هيحتكر الموارد ويعمل Denial of Service (DoS) للنظام كله؛ عشان كده الـ Kernel وحده المسؤول عن إدارة الـ CPU والذاكرة والـ I/O."
  },
  {
    id: "Q065", level: 3, chapter: 7, guideSlide: 28, source: "Question Bank #5", bankScenarioNum: 5,
    qEn: "An application needs to fetch data from 'report.txt' on disk. What is the exact sequence between User Space and Kernel Space?",
    qAr: "تطبيق عايز يقرأ بيانات من ملف report.txt على الهارد — إيه الترتيب الصح للتعامل بين User Space و Kernel Space؟",
    options: [
      "App reads disk directly → notifies User Space",
      "App in User Space invokes a System Call like read() → switches to Kernel Space to verify permissions & read disk via driver → Kernel returns data to program memory",
      "Kernel opens Notepad → BIOS formats the disk → App displays text",
      "User emails report.txt to Kerberos"
    ],
    answer: 1,
    hintAr: "افتكر رسمة الـ 4 خطوات لمثال Notepad/gedit و read()!",
    explanationAr: "سيناريو 5 من بنك الأسئلة: التطبيق في User Space ينادي System Call (مثل read()) ← الـ Kernel في Kernel Space يفحص الصلاحيات ويقرأ الملف من الهارد عبر الـ Driver ← ويرجع البيانات لذاكرة التطبيق."
  },
  {
    id: "Q066", level: 3, chapter: 7, guideSlide: 29, source: "Question Bank #6", bankScenarioNum: 6,
    qEn: "You connect a brand-new printer model to your computer, but the OS cannot communicate with it. What component is missing, and which OS layer does it belong to?",
    qAr: "وصلّت طابعة بموديل جديد تماماً بالكمبيوتر بس الـ OS مش قادر يتواصل معاها — إيه اللي ناقص وتبع أنهي طبقة؟",
    options: [
      "Missing: Antivirus | Layer: User Space",
      "Missing: Device Driver | Layer: Hardware Abstraction Layer (HAL)",
      "Missing: SAM Database | Layer: Physical World",
      "Missing: SIEM Agent | Layer: BIOS"
    ],
    answer: 1,
    hintAr: "الطبقة الرابعة اللي بتترجم أوامر الطباعة للطابعة!",
    explanationAr: "سيناريو 6 من بنك الأسئلة: اللي ناقص هو الـ Device Driver (التعريف)، ومكانه في طبقة الـ Hardware Abstraction Layer (HAL) اللي بتوفر واجهة موحدة للأجهزة."
  },
  {
    id: "Q067", level: 3, chapter: 6, guideSlide: 23, source: "Question Bank #7", bankScenarioNum: 7,
    qEn: "An attacker sends an unusually long string into an app's input field, crashing the app and gaining root shell access. What vulnerability did they exploit?",
    qAr: "مهاجم بعت نص طويل جداً في خانة إدخال ببرنامج، فالبرنامج عمل Crash والمهاجم خد صلاحيات root — استغل أنهي ثغرة؟",
    options: ["Session Hijacking", "Buffer Overflow", "Phishing", "Clickjacking"],
    answer: 1,
    hintAr: "بيانات أكتر من سعة المساحة المحجوزة في الذاكرة فطَفحت فوق اللي جنبها!",
    explanationAr: "سيناريو 7 من بنك الأسئلة: هجمة Buffer Overflow — البيانات الزيادة طفحت خارج الـ Target Buffer وكتبت فوق الذاكرة المجاورة (Return Address) فنفذت Shellcode وادّته root!"
  },
  {
    id: "Q068", level: 3, chapter: 6, guideSlide: 23, source: "Question Bank #8", bankScenarioNum: 8,
    qEn: "A badly written legacy accounting program causes frequent OS crashes by corrupting hardware memory and harming data integrity. What are the TWO course-recommended options?",
    qAr: "برنامج محاسبة قديم مكتوب بشكل سيء بيسبب كراشات متكررة وتلف في الذاكرة وسلامة البيانات — إيه الحلين المذكورين في المنهج؟",
    options: [
      "Install P2P software or disable UAC",
      "Stop using the program OR apply a patch / service pack to fix it",
      "Disable the firewall OR turn off BitLocker",
      "Format the BIOS OR install Telnet"
    ],
    answer: 1,
    hintAr: "الحلين البسيطين في Slide 11: يا توقفه، يا ترقّعه!",
    explanationAr: "سيناريو 8 من بنك الأسئلة: في Slide 11 لما برنامج يبوّظ الذاكرة ويضر Data Integrity قدامك خيارين: (1) Stop using the program، أو (2) Apply a patch / service pack."
  },
  {
    id: "Q069", level: 3, chapter: 4, guideSlide: 19, source: "Question Bank #9", bankScenarioNum: 9,
    qEn: "Employees use Peer-to-Peer (P2P) file-sharing software on office PCs, leading to leaked confidential company documents. Which security concepts are violated and what action is required?",
    qAr: "موظفين بيشغلوا برامج P2P على أجهزة الشركة فحصل تسريب لمستندات سرية — إيه اللي انتُهك وإيه التصرف الصح؟",
    options: [
      "Violates Privacy & Confidentiality; Action: Block P2P file-sharing software",
      "Violates CPU Scheduling; Action: Add more RAM",
      "Violates BIOS Booting; Action: Enable Guest account",
      "Violates Print Spooling; Action: Update printer drivers"
    ],
    answer: 0,
    hintAr: "أحد الأسباب الخمسة لمنع P2P في Slide 5!",
    explanationAr: "سيناريو 9 من بنك الأسئلة: برامج P2P تشارك الملفات مباشرة عبر الإنترنت وتنتهك الـ Privacy and Confidentiality (بجانب مخاطر Malicious code, Adware/Spyware, Pornography, Copyright) — والحل حظرها تماماً."
  },
  {
    id: "Q070", level: 3, chapter: 6, guideSlide: 25, source: "Question Bank #10", bankScenarioNum: 10,
    qEn: "A Windows server running IIS (Internet Information Services) is compromised. Based on the course, was IIS a random fluke or a prime known target?",
    qAr: "سيرفر ويندوز مشغّل IIS اتخترق — حسب المنهج دي صدفة نادرة ولا هدف معروف جداً؟",
    options: [
      "A random fluke; IIS has never had vulnerabilities",
      "A prime known target — IIS is listed #1 among the Top 10 Windows vulnerabilities and needs hardening, patching, or removal if unused",
      "IIS is a Linux-only kernel module",
      "IIS is an antivirus tool that cannot be attacked"
    ],
    answer: 1,
    hintAr: "راجع أول عنصر في قائمة الـ Top 10 Vulnerabilities to Windows Systems!",
    explanationAr: "سيناريو 10 من بنك الأسئلة: مش صدفة خالص! IIS موجود رقم 1 في قائمة Top 10 Windows vulnerabilities لأنه سيرفر ويب معرض للإنترنت ولازم يتقوى ويتحدث أو يتشال لو مش محتاجينه."
  },
  {
    id: "Q071", level: 3, chapter: 6, guideSlide: 24, source: "Question Bank #11", bankScenarioNum: 11,
    qEn: "An employee reuses their Windows login password for personal email; the email gets breached and attackers log into the Windows OS. Which Windows vulnerability area and policy best practice apply?",
    qAr: "موظف بيستخدم نفس باسورد ويندوز لإيميله الشخصي؛ الإيميل اتسرق فالمهاجمين دخلوا على الويندوز — ده تبع أنهي ثغرة وأنهي قاعدة حماية؟",
    options: [
      "SNMP vulnerability — disable BIOS",
      "Windows Authentication vulnerability — enforce policy to protect passwords, avoid default passwords, and forbid password reuse",
      "MDAC vulnerability — enable P2P",
      "HAL vulnerability — reinstall printer driver"
    ],
    answer: 1,
    hintAr: "الخلل في إدارة بيانات الدخول في ويندوز!",
    explanationAr: "سيناريو 11 من بنك الأسئلة: ده خلل في Windows Authentication (ثغرة رقم 3 في ويندوز)؛ ومنعه يكون بتطبيق سياسات حماية كلمات السر ومنع تكرارها أو استخدام الافتراضي."
  },
  {
    id: "Q072", level: 3, chapter: 8, guideSlide: 30, source: "Question Bank #12", bankScenarioNum: 12,
    qEn: "While installing a brand-new server OS, a technician immediately plugs it into the open internet to download drivers. What critical Installation guideline did they violate?",
    qAr: "أثناء تنصيب سيرفر جديد، فني وصّله فوراً بالإنترنت المفتوح عشان ينزل تعريفات — إيه قاعدة التنصيب الحرجة اللي خالفها؟",
    options: [
      "Machines should NOT connect to the network until secured (or only via a limited firewall with no inbound connections)",
      "Drivers must always be downloaded via P2P",
      "Servers must run Telnet before patching",
      "Passwords must be left blank during installation"
    ],
    answer: 0,
    hintAr: "أول نقطة في Slide 37 تحت Installation!",
    explanationAr: "سيناريو 12 من بنك الأسئلة: القاعدة الذهبية: Machines should not connect to the network until secured! لأن الجهاز قبل التأمين بيكون لقمة سائغة للهجمات الآلية خلال ثواني."
  },
  {
    id: "Q073", level: 3, chapter: 8, guideSlide: 30, source: "Question Bank #13", bankScenarioNum: 13,
    qEn: "You want to prevent an insider from plugging in a malicious bootable USB flash drive and restarting the computer to load another OS. What configuration prevents this?",
    qAr: "عايز تمنع أي شخص يحط فلاشة USB خبيثة ويعمل ريستارت عشان يقلع من نظام تاني — إيه التعديل المطلوب؟",
    options: [
      "Enable Guest account in Control Panel",
      "Disable bootable media (USB/CD) in BIOS and protect BIOS changes with a password",
      "Install Adobe Flash Plugin",
      "Turn off UAC"
    ],
    answer: 1,
    hintAr: "خطوتين من تأمين الـ Booting في Slide 37!",
    explanationAr: "سيناريو 13 من بنك الأسئلة: تعطيل الإقلاع من الوسائط الخارجية (Disable bootable media like USB/CD) مع قفل الـ BIOS بباسورد عشان محدش يرجّعها!"
  },
  {
    id: "Q074", level: 3, chapter: 8, guideSlide: 31, source: "Question Bank #14", bankScenarioNum: 14,
    qEn: "An audit reveals a production server has 'Print Spooler' running even though no printers are attached. Which hardening step was missed?",
    qAr: "مراجعة أمنية اكتشفت إن سيرفر شغال عليه خدمة Print Spooler رغم إن مفيش ولا طابعة متوصلة بيه — إيه خطوة الـ Hardening المفقودة؟",
    options: [
      "Remove Unnecessary Support (more software = more vulnerabilities)",
      "Install Additional Software",
      "Bare-Metal Recovery",
      "Archive for 10 years"
    ],
    answer: 0,
    hintAr: "قاعدة: كل برنامج أو خدمة زيادة = ثغرات زيادة!",
    explanationAr: "سيناريو 14 من بنك الأسئلة: خطوة Remove Unnecessary Support (Slide 39) — لازم نوقف أو نحذف Print Spooler لأن أي خدمة ملهاش لازمة بتوسّع سطح الهجوم."
  },
  {
    id: "Q075", level: 3, chapter: 6, guideSlide: 24, source: "Question Bank #15", bankScenarioNum: 15,
    qEn: "An admin creates account 'User1' with a blank password intending to let the user set one next week. Which User Administration best practice does this violate?",
    qAr: "أدمن أنشأ حساب User1 بباسورد فاضي على أساس الموظف يحط باسورد الأسبوع الجاي — خالف أنهي قاعدة في إدارة المستخدمين؟",
    options: [
      "Always provide a password to an account AND force the user to change it at the first logon",
      "Always use the same default password for everyone",
      "Allow blank passwords for limited users only",
      "Store passwords in a public shared folder"
    ],
    answer: 0,
    hintAr: "ممارسة رقم 2 في Slide 15 (User Administration)!",
    explanationAr: "سيناريو 15 من بنك الأسئلة: القاعدة في User Administration: دايماً حط باسورد للحساب لحظة إنشائه، وأجبر المستخدم يغيّره عند أول تسجيل دخول (First logon)."
  },
  {
    id: "Q076", level: 3, chapter: 7, guideSlide: 26, source: "Question Bank #16", bankScenarioNum: 16,
    qEn: "Following the 5-phase NIST Approach, your team has just finished 'Installation' and 'Configuration'. What are the next two immediate phases in order?",
    qAr: "شغالين بمنهجية NIST Approach وخلصتوا مرحلتي Installation و Configuration — إيه المرحلتين اللي بعدهم بالترتيب؟",
    options: [
      "Planning then Categorize",
      "Update then Maintenance",
      "Booting then Archiving",
      "Recovery then Deletion"
    ],
    answer: 1,
    hintAr: "الترتيب الكامل: Planning → Installation → Configuration → ... → ...",
    explanationAr: "سيناريو 16 من بنك الأسئلة: مراحل NIST Approach الخمسة بالترتيب هي: Planning → Installation → Configuration → Update → Maintenance."
  },
  {
    id: "Q077", level: 3, chapter: 8, guideSlide: 33, source: "Question Bank #17", bankScenarioNum: 17,
    qEn: "A junior admin wants to manage a remote Linux server using Telnet. Should you approve this request?",
    qAr: "أدمن مبتدئ عايز يدير سيرفر لينكس عن بُعد باستخدام Telnet — توافق على طلبه ولا لأ وليه؟",
    options: [
      "Yes, Telnet uses AES-256 encryption",
      "No — reject Telnet because it sends plaintext; require SSH (Secure Shell) to encrypt transmissions",
      "Yes, if the server has a Print Spooler disabled",
      "Only on weekends"
    ],
    answer: 1,
    hintAr: "Telnet بيبعت الباسورد والأوامر كنص مكشوف (Plaintext)!",
    explanationAr: "سيناريو 17 من بنك الأسئلة: مرفوض تماماً! Telnet غير مشفر (Plaintext)، والمفروض نطبق قاعدة Application Security باستخدام SSH المشفر."
  },
  {
    id: "Q078", level: 3, chapter: 9, guideSlide: 34, source: "Question Bank #18", bankScenarioNum: 18,
    qEn: "Microsoft released a critical Windows security patch, but you worry it might break your company's custom app. What should you do before deploying it to live servers?",
    qAr: "مايكروسوفت نزّلت تحديث أمني مهم، بس إنت خايف يبوّظ برنامج مخصص للشركة — تعمل إيه قبل ما تنزّله على السيرفرات الحقيقية؟",
    options: [
      "Never install security patches again",
      "Apply the patch in a test environment / sandbox first (Regular testing of security) to verify compatibility",
      "Disable the firewall and install immediately on live production",
      "Switch the server to P2P mode"
    ],
    answer: 1,
    hintAr: "مهمة من مهام الـ Maintenance: اختبر قبل الـ Live!",
    explanationAr: "سيناريو 18 من بنك الأسئلة: نطبّق التحديث في بيئة اختبار معزولة (Test environment / Sandbox) الأول عشان نتأكد إنه مش بيكسر البرنامج، وبعدين ننزّله على الـ Production."
  },
  {
    id: "Q079", level: 3, chapter: 8, guideSlide: 30, source: "Question Bank #19", bankScenarioNum: 19,
    qEn: "An attacker with physical access to a server restarts it and tries to enter setup to change the BIOS boot order. What prevents them from changing BIOS settings?",
    qAr: "مهاجم وصل فيزيائياً للسيرفر وعمل ريستارت وحاول يغير ترتيب الإقلاع في الـ BIOS — إيه اللي هيمنعه؟",
    options: [
      "Protecting BIOS changes with a strong BIOS password",
      "Running Microsoft Word",
      "Enabling automatic browser extension updates",
      "Using chmod 755"
    ],
    answer: 0,
    hintAr: "إعداد أمان في مرحلة Booting بيقفل شاشة الـ BIOS نفسها!",
    explanationAr: "سيناريو 19 من بنك الأسئلة: حماية إعدادات الـ BIOS بكلمة سر (Protect BIOS changes with password) تمنع أي شخص حتى لو قدام الجهاز مادياً من تعديل ترتيب الإقلاع."
  },
  {
    id: "Q080", level: 3, chapter: 8, guideSlide: 30, source: "Question Bank #20", bankScenarioNum: 20,
    qEn: "During OS hardening, you must use a limited network to pull official updates. What is the ideal firewall configuration for this stage?",
    qAr: "أثناء الـ Hardening محتاج توصل شبكة محدودة لتنزيل التحديثات الرسمية — إيه إعداد الـ Firewall المثالي؟",
    options: [
      "Allow all inbound traffic and block all outbound traffic",
      "No inbound connections allowed; outbound allowed ONLY to certain key trusted sites (e.g., official update servers)",
      "Disable the firewall completely during setup",
      "Allow inbound RDP from any IP"
    ],
    answer: 1,
    hintAr: "مفيش أي حد يدخل من برة، والخروج لمواقع محددة بس!",
    explanationAr: "سيناريو 20 من بنك الأسئلة: الإعداد المثالي في Slide 37 هو: No inbound connections + Only outbound to certain key sites."
  },
  {
    id: "Q081", level: 3, chapter: 4, guideSlide: 18, source: "Question Bank #21", bankScenarioNum: 21,
    qEn: "Where in the Windows GUI do you verify whether a specific user has Read or Write permissions on a confidential file?",
    qAr: "فين في واجهة ويندوز الرسومية (GUI) تتأكد هل مستخدم معين ليه صلاحية Read أو Write على ملف سري؟",
    options: [
      "Right-click file → Properties → Security tab (check Allow / Deny boxes)",
      "Open Device Manager → Display Adapters",
      "Open msconfig → Boot tab",
      "Open Outlook Express → Inbox"
    ],
    answer: 0,
    hintAr: "كليك يمين على الملف ← خصائص ← تبويب الأمان!",
    explanationAr: "سيناريو 21 من بنك الأسئلة: Right-click على الملف ← Properties ← تبويب Security ← وتراجع مربعات Allow و Deny لـ Read/Write."
  },
  {
    id: "Q082", level: 3, chapter: 10, guideSlide: 36, source: "Question Bank #22", bankScenarioNum: 22,
    qEn: "You suspect a user modified a hidden Windows startup program configuration. Which centralized database stores this setting, and which tool lets you view everything in it?",
    qAr: "شاكك إن مستخدم عدّل إعداد مخفي لبرامج بداية التشغيل في ويندوز — أنهي قاعدة بيانات مركزية بتخزنه وإيه الأداة اللي تخليك تشوف كل حاجة فيها؟",
    options: [
      "Database: SAM | Tool: MBSA",
      "Database: Windows Registry | Tool: regedit",
      "Database: MSSQL | Tool: Nessus",
      "Database: Archive | Tool: Perl"
    ],
    answer: 1,
    hintAr: "سجل ويندوز المركزي وأداة تعديله المشهورة!",
    explanationAr: "سيناريو 22 من بنك الأسئلة: الـ Windows Registry بيخزن إعدادات النظام والتطبيقات، وأداة regedit بتسمحلك تشوف كل حاجة فيه (حتى التفاصيل المعقدة اللي بعض البرامج بتخفيها)."
  },
  {
    id: "Q083", level: 3, chapter: 10, guideSlide: 37, source: "Question Bank #23", bankScenarioNum: 23,
    qEn: "A company laptop is stolen; the thief removes the hard drive and connects it to another PC to read the files. Which built-in Windows feature keeps the data unreadable?",
    qAr: "لابتوب شركة اتسرق والحرامي فك الهارد ووصّله بجهاز تاني عشان يقرأ الملفات — أنهي ميزة في ويندوز تخلي الهارد غير قابل للقراءة؟",
    options: ["System Restore", "BitLocker (Full Disk Encryption with AES)", "Windows Scripting Host", "Task Manager"],
    answer: 1,
    hintAr: "تشفير القرص بالكامل بـ AES!",
    explanationAr: "سيناريو 23 من بنك الأسئلة: BitLocker بيشفر الهارد بالكامل بخوارزمية AES، فحتى لو الهارد اتفك وركب في جهاز تاني هيبقى مشفر ومستحيل يتقري من غير مفتاح التشفير."
  },
  {
    id: "Q084", level: 3, chapter: 10, guideSlide: 37, source: "Question Bank #24", bankScenarioNum: 24,
    qEn: "You need a quick, FREE Microsoft tool to check whether a Windows machine meets minimal recommended security requirements. Which tool do you use?",
    qAr: "محتاج أداة سريعة ومجانية من مايكروسوفت تفحص هل جهاز ويندوز مستوفي الحد الأدنى الموصى به للأمان — تستخدم إيه؟",
    options: [
      "Parallels Desktop",
      "Microsoft Baseline Security Analyzer (MBSA)",
      "VMware ESXi",
      "Internet Explorer"
    ],
    answer: 1,
    hintAr: "اختصاره من 4 حروف ومكتوب جنبه في السلايد 'It's free'!",
    explanationAr: "سيناريو 24 من بنك الأسئلة: أداة MBSA (Microsoft Baseline Security Analyzer) بتفحص الحد الأدنى الموصى به لمتطلبات الأمان في ويندوز ومجانية بالكامل."
  },
  {
    id: "Q085", level: 3, chapter: 10, guideSlide: 36, source: "Question Bank #25", bankScenarioNum: 25,
    qEn: "After installing a bad hardware driver, Windows becomes unstable and corrupted. Which built-in Windows feature rolls the OS back to a previous working state?",
    qAr: "بعد تنصيب تعريف هاردوير بايظ، ويندوز بقى غير مستقر — أنهي ميزة في ويندوز ترجّع النظام لحالته السليمة السابقة؟",
    options: ["System Restore", "BitLocker", "Kerberos", "SNMP"],
    answer: 0,
    hintAr: "نقاط استعادة النظام!",
    explanationAr: "سيناريو 25 من بنك الأسئلة: ميزة System Restore بترجّع ملفات وإعدادات النظام لنقطة استعادة سابقة (Restore Point) قبل ما التعريف البايظ ينزل."
  },
  {
    id: "Q086", level: 3, chapter: 10, guideSlide: 36, source: "Question Bank #26", bankScenarioNum: 26,
    qEn: "A standard user tries to install new software in Windows and a pop-up asks for Administrator approval. Which feature (introduced in Windows Vista and later) triggered this?",
    qAr: "مستخدم حاول ينصب برنامج جديد على ويندوز فظهرت شاشة بتطلب موافقة الأدمن — أنهي ميزة (بدأت من ويندوز Vista) اللي عملت ده؟",
    options: [
      "User Account Control (UAC)",
      "Encrypting File System (EFS)",
      "Hardware Abstraction Layer (HAL)",
      "Peer-to-Peer Sharing"
    ],
    answer: 0,
    hintAr: "بتعامل الأدمن كمستخدم عادي ومبتديلوش صلاحيات إلا عند الحاجة!",
    explanationAr: "سيناريو 26 من بنك الأسئلة: User Account Control (UAC) ظهرت من Windows Vista وما بعدها، وبتتعامل مع المستخدم كعادي ولا تفعّل صلاحيات الأدمن إلا عند الطلب وبموافقة صريحة."
  },
  {
    id: "Q087", level: 3, chapter: 8, guideSlide: 31, source: "Question Bank #28", bankScenarioNum: 28,
    qEn: "During Windows hardening, you disable the unused built-in 'Guest' account. Which User Administration / Authentication hardening practice are you applying?",
    qAr: "أثناء تقوية ويندوز عطّلت حساب Guest غير المستخدم — إيه الممارسة الأمنية اللي طبّقتها هنا؟",
    options: [
      "Remove or disable old/unused accounts",
      "Enable P2P file sharing",
      "Increase password lifespan to 10 years",
      "Apply Bare-Metal Recovery"
    ],
    answer: 0,
    hintAr: "مذكورة في Slide 40 تحت Configure Authentication!",
    explanationAr: "سيناريو 28 من بنك الأسئلة: خطوة Remove or disable old/unused accounts بتقفل نقاط دخول مجانية زي حساب Guest اللي ممكن المهاجمين يستغلوها."
  },
  {
    id: "Q088", level: 3, chapter: 10, guideSlide: 38, source: "Question Bank #29", bankScenarioNum: 29,
    qEn: "Your company wants to run BOTH Linux and Windows servers simultaneously on a single physical server with strong isolation. What technology and layer enable this?",
    qAr: "شركتك عايزة تشغّل سيرفر Linux وسيرفر Windows في نفس الوقت على جهاز فيزيائي واحد مع عزل تام — إيه التقنية والطبقة المسؤولة؟",
    options: [
      "Technology: Virtualization | Layer: Hypervisor (Virtualization Layer)",
      "Technology: Archiving | Layer: Physical World",
      "Technology: Channel Encryption | Layer: WAF",
      "Technology: Logging | Layer: SAM"
    ],
    answer: 0,
    hintAr: "زي مثال VMware ESXi اللي شغّل Windows و Ubuntu و CentOS على سيرفر واحد!",
    explanationAr: "سيناريو 29 من بنك الأسئلة: تقنية الـ Virtualization عبر طبقة الـ Hypervisor (Virtualization Layer) بتعمل Isomorphism وتسمح بتشغيل أنظمة متعددة معزولة على نفس الهاردوير."
  },
  {
    id: "Q089", level: 3, chapter: 10, guideSlide: 38, source: "Question Bank #30", bankScenarioNum: 30,
    qEn: "A security analyst wants to run and analyze a suspected virus without risking infection of their main workstation. How does Virtualization make this safe?",
    qAr: "محلل أمني عايز يشغّل ويفحص فيروس مشبوه من غير ما يعدي جهازه الأساسي — إزاي الـ Virtualization بتحميه؟",
    options: [
      "Virtualization automatically deletes all viruses on sight",
      "Virtualization adds a level of indirection — running the virus inside an isolated Virtual Machine damages only the virtual object, protecting the physical host",
      "Virtualization turns off the CPU completely",
      "Virtualization converts viruses into Perl scripts"
    ],
    answer: 1,
    hintAr: "بتضيف Level of Indirection وعزل كامل بين الـ Virtual Guest والـ Physical Host!",
    explanationAr: "سيناريو 30 من بنك الأسئلة: الـ Virtualization بتضيف Level of Indirection، فلو شغّلنا الفيروس جوه VM معزولة هيبوّظ الـ Virtual Object بس، والـ Physical Host يفضل سليم 100%."
  },
  {
    id: "Q090", level: 3, chapter: 10, guideSlide: 38, source: "Question Bank #32", bankScenarioNum: 32,
    qEn: "Which virtualization software is specifically referenced in the Question Bank as a popular tool for running Virtual Machines on a Mac desktop?",
    qAr: "إيه برنامج المحاكاة الافتراضية المذكور بالاسم في بنك الأسئلة لتشغيل أنظمة افتراضية على أجهزة Mac؟",
    options: ["Parallels Desktop", "msconfig", "regedit", "MBSA"],
    answer: 0,
    hintAr: "مشهور جداً على أجهزة macOS لتشغيل ويندوز جنب الماك!",
    explanationAr: "سيناريو 32 من بنك الأسئلة: برنامج Parallels Desktop هو البرنامج المشهور المذكور لتشغيل Virtual Machines على أجهزة Mac."
  },
  {
    id: "Q091", level: 3, chapter: 2, guideSlide: 8, source: "Question Bank #34", bankScenarioNum: 34,
    qEn: "In the Bank Analogy (Gold = Data, Safe = Database, Building = OS), what happens if the Bank Building (OS) is compromised?",
    qAr: "في تشبيه البنك (الذهب=البيانات، الخزنة=الداتابيز، المبنى=الـ OS)، إيه اللي يحصل لو المبنى نفسه (OS) اتخترق؟",
    options: [
      "The database remains 100% immune forever",
      "A compromised OS compromises the entire database environment and puts the data at direct risk",
      "Only the printer stops working",
      "The safe automatically moves to the cloud"
    ],
    answer: 1,
    hintAr: "لو الحرامي دخل جوه المبنى نفسه، الخزنة بقت قدامه!",
    explanationAr: "سيناريو 34 من بنك الأسئلة: اختراق نظام التشغيل (الطبقة الخارجية) يعرّض بيئة قواعد البيانات كلها والبيانات للاختراق المباشر!"
  },
  {
    id: "Q092", level: 3, chapter: 9, guideSlide: 35, source: "Question Bank #36", bankScenarioNum: 36,
    qEn: "A ransomware attacker breaks into the corporate network and wipes all Online Backups. Which backup strategy would have saved the company?",
    qAr: "مهاجم اخترق شبكة الشركة ومسح كل النسخ الاحتياطية المتصلة بالشبكة (Online Backups) — أنهي استراتيجية كانت هتنقذ الشركة؟",
    options: [
      "Keeping Offline Backups (disconnected from the network) in addition to online backups",
      "Disabling logging to save disk space",
      "Using Telnet instead of SSH",
      "Using Mirror Backup on the exact same infected server"
    ],
    answer: 0,
    hintAr: "نسخة مش متوصلة بالشبكة فالمهاجم مستحيل يوصلها عن بُعد!",
    explanationAr: "سيناريو 36 من بنك الأسئلة: النسخ الـ Offline آمنة أكتر لأن المهاجم ميقدرش يوصلها ويمسحها عن بُعد؛ عشان كده السلايد بتوصي نحتفظ بالاتنين (Online + Offline)!"
  },
  {
    id: "Q093", level: 3, chapter: 9, guideSlide: 34, source: "Question Bank #37", bankScenarioNum: 37,
    qEn: "You suspect an unauthorized intrusion occurred on your server at 3:00 AM. Which Maintenance component should you inspect first to investigate what happened?",
    qAr: "شاكك إن فيه اختراق غير مصرح حصل على السيرفر الساعة 3 الفجر — أنهي مكون من مهام الـ Maintenance تفحصه الأول عشان تعرف إيه اللي حصل؟",
    options: [
      "Logging (monitoring and analyzing logging information)",
      "BIOS boot order menu",
      "BitLocker recovery key",
      "Device Manager display settings"
    ],
    answer: 0,
    hintAr: "السجل اللي بيحتفظ بكل الأحداث المهمة على الكمبيوتر بتوقيتها!",
    explanationAr: "سيناريو 37 من بنك الأسئلة: مكون الـ Logging (Monitoring and analyzing logging information) هو المرجع الأساسي للتحقيق في أي اختراق ومعرفة مين دخل وإمتى وعمل إيه."
  },
  {
    id: "Q094", level: 3, chapter: 9, guideSlide: 35, source: "Question Bank #39", bankScenarioNum: 39,
    qEn: "A financial regulation requires your company to retain transaction records for 10 years for legal compliance. Which data management concept applies rather than a standard short-term backup?",
    qAr: "قانون مالي بيلزم الشركة تحتفظ بسجلات المعاملات لمدة 10 سنين لأسباب قانونية — أنهي مصطلح هو الصح هنا بدل الـ Backup العادي؟",
    options: ["Archive", "Snapshot", "RAM Cache", "Virtual Memory"],
    answer: 0,
    hintAr: "حفظ النسخ لفترة طويلة لأغراض قانونية (Legal aspects)!",
    explanationAr: "سيناريو 39 من بنك الأسئلة: الـ Archive هو الاحتفاظ بالنسخ لفترة زمنية طويلة لتلبية متطلبات قانونية (Legal aspects)، أما الـ Backup العادي فللاسترجاع السريع."
  },
  {
    id: "Q095", level: 3, chapter: 8, guideSlide: 31, source: "Question Bank #43", bankScenarioNum: 43,
    qEn: "You want to ensure user passwords automatically expire every 90 days during Authentication Configuration. What exact setting are you configuring?",
    qAr: "عايز تضمن إن كلمات سر المستخدمين تنتهي صلاحيتها تلقائياً كل 90 يوم أثناء ضبط الـ Authentication — إيه اسم الإعداد بالظبط؟",
    options: [
      "Password lifespan (Maximum Age & Expiry)",
      "Security ID (SID)",
      "Lockout Policy",
      "Consistent Naming Convention"
    ],
    answer: 0,
    hintAr: "المصطلح اللي جه في Slide 40 وبيعني 'عمر كلمة السر'!",
    explanationAr: "سيناريو 43 من بنك الأسئلة: الإعداد المسؤول عن انتهاء صلاحية كلمة السر كل 90 يوم هو Password lifespan (ويُعرف أيضاً بـ Maximum Age & Expiry)."
  },
  {
    id: "Q095B", level: 3, chapter: 8, guideSlide: 31, source: "Question Bank #44", bankScenarioNum: 44,
    qEn: "According to the Configure Authentication guidelines (Slide 40), how long should Administrator privileges ideally last?",
    qAr: "حسب قواعد ضبط التحقق والحسابات (Slide 40)، المفروض صلاحيات الـ Administrator تستمر لمدة قد إيه؟",
    options: [
      "Permanently for all normal employees",
      "Ideally only temporary (use Normal or Limited accounts for daily tasks)",
      "For at least 10 years for archiving",
      "Forever once granted at first logon"
    ],
    answer: 1,
    hintAr: "في Slide 40 مكتوبة بين قوسين جنب Admin!",
    explanationAr: "سيناريو 44 من بنك الأسئلة: صلاحيات الأدمن يجب أن تكون مؤقتة فقط قدر الإمكان (Ideally only temporary)، والعمل اليومي يكون بحساب Normal أو Limited."
  },

  // ==================== LEVEL 4 (25 Questions — CISO Boss & Exam Traps) ====================
  {
    id: "Q096", level: 4, chapter: 4, guideSlide: 18, source: "Question Bank #27", bankScenarioNum: 27,
    qEn: "A user belongs to the 'Finance' group which has ALLOW Read/Write on 'Budget.xlsx', but the user's individual account has an explicit DENY on that file. What is the effective access?",
    qAr: "مستخدم جوه جروب Finance معاه Allow قراءة وكتابة على ملف Budget.xlsx، لكن حسابه الشخصي عليه Explicit Deny على نفس الملف — إيه النتيجة الفعلية؟",
    options: [
      "Allowed, because group permissions override individual rules",
      "Read-only access as a compromise",
      "ACCESS DENIED — Deny indicates Revoke and explicit Deny ALWAYS takes precedence over Allow",
      "Windows asks the user to choose Allow or Deny"
    ],
    answer: 2,
    hintAr: "في تعارض الصلاحيات في ويندوز، دايماً الأقسى والأكثر أماناً هو اللي بيكسب!",
    explanationAr: "سيناريو 27 من بنك الأسئلة (تركة امتحان مشهورة!): في ويندوز الـ Deny تعني Revoke، و Explicit Deny دايماً ليه الأولوية المطلقة فوق Allow (Deny > Allow)!"
  },
  {
    id: "Q097", level: 4, chapter: 8, guideSlide: 30, source: "Question Bank #46", bankScenarioNum: 46,
    qEn: "During OS Hardening (Slide 36), you add an Anti-virus, a Host Firewall, and an Intrusion Detection System (IDS). Which exact Hardening stage does this fall under?",
    qAr: "أثناء تقوية النظام (Hardening)، ضِفت Anti-virus و Firewall و IDS — ده يندرج تحديداً تحت أنهي مرحلة من مراحل الـ Hardening الأربعة؟",
    options: [
      "Stage 1: Installing and Patching",
      "Stage 2: Configuring",
      "Stage 3: Install Additional Software",
      "Stage 4: Test Security"
    ],
    answer: 2,
    hintAr: "الـ 4 مراحل بالترتيب: (1) Installing & Patching ← (2) Configuring ← (3) ... ← (4) Test Security!",
    explanationAr: "سيناريو 46 من بنك الأسئلة: إضافة Antivirus و Firewall و IDS تندرج رسمياً تحت المرحلة الثالثة: Install Additional Software!"
  },
  {
    id: "Q098", level: 4, chapter: 8, guideSlide: 33, source: "Question Bank #47", bankScenarioNum: 47,
    qEn: "An organization deploys a strict Application Whitelist. If an attacker somehow manages to drop/install a malicious executable on the machine, what happens when they try to run it?",
    qAr: "شركة مفعّلة Whitelist صارمة — لو مهاجم نجح بطريقة ما يحط/يثبّت برنامج خبيث على الجهاز، إيه اللي يحصل لما يحاول يشغّله؟",
    options: [
      "It runs with Admin privileges immediately",
      "It is BLOCKED from executing because it is not on the trusted approved list",
      "The OS adds it to the whitelist automatically",
      "It converts into a BIOS update"
    ],
    answer: 1,
    hintAr: "ده السؤال الحرفي في Slide 41: 'If attackers manage to install a program what will happen?'",
    explanationAr: "سيناريو 47 + سؤال Slide 41: ميزة الـ Whitelist إن أي حاجة مش موجودة في القائمة الموثوقة ممنوعة من التشغيل افتراضياً (Blocked by default) حتى لو المهاجم نجح ينسخها على الجهاز!"
  },
  {
    id: "Q099", level: 4, chapter: 6, guideSlide: 24, source: "Question Bank #49", bankScenarioNum: 49,
    qEn: "Does Authorization deal only with Privileges, only with Rights, or both?",
    qAr: "هل عملية الـ Authorization بتتعامل مع الـ Privileges بس، ولا الـ Rights بس، ولا الاتنين؟",
    options: [
      "Only with Privileges",
      "Only with Rights",
      "Both Privileges and Rights (Rights = inherent basic entitlements; Privileges = special granted permissions)",
      "Neither — it only checks passwords"
    ],
    answer: 2,
    hintAr: "Slide 14 بتقول صراحة: Deals with privileges and rights!",
    explanationAr: "سيناريو 49 من بنك الأسئلة: الـ Authorization بتتعامل مع الاتنين معاً: الـ Rights (حقوق أساسية يمتلكها المستخدم بالأصل) والـ Privileges (صلاحيات خاصة تُمنح لأفعال محددة)."
  },
  {
    id: "Q100", level: 4, chapter: 8, guideSlide: 30, source: "Question Bank #50", bankScenarioNum: 50,
    qEn: "A user turned off Windows Automatic Updates completely because notifications were annoying. What is the main risk, and what is the ONLY valid caveat mentioned in the course about automatic updates?",
    qAr: "مستخدم قفل الـ Automatic Updates تماماً عشان الإشعارات بتزعجه — إيه الخطر، وإيه الاستثناء الوحيد المذكور في السلايدز بخصوص التحديث التلقائي؟",
    options: [
      "Risk: Missing critical security patches | Caveat: Enable automatic updates 'only if update time is not an issue' (otherwise schedule them, don't disable!)",
      "Risk: Faster boot time | Caveat: Only update once every 5 years",
      "Risk: Higher disk encryption | Caveat: Disable updates on all servers",
      "Risk: No risk at all if a firewall is installed"
    ],
    answer: 0,
    hintAr: "راجع Slide 37: 'Set up automatic updates (only if update time is not an issue)'!",
    explanationAr: "سيناريو 50 من بنك الأسئلة: إقفال التحديثات يسيب ثغرات معروفة (زي WannaCry) مفتوحة! الصح تفعيلها إلا لو وقت التحديث بيأثر على شغل حرج فوقتها نجدولها في وقت صيانة مناسب."
  },
  {
    id: "Q101", level: 4, chapter: 10, guideSlide: 38, source: "Question Bank #31", bankScenarioNum: 31,
    qEn: "In Virtualization (Slide 56), what does adding a Virtualization Layer transform the physical machine into?",
    qAr: "في الـ Virtualization (Slide 56)، إضافة طبقة المحاكاة الافتراضية (Virtualization Layer) بتحوّل الجهاز الفيزيائي لإيه؟",
    options: [
      "Into the desired virtual architecture (creating one or more virtual objects/machines)",
      "Into a relational database server",
      "Into a P2P file-sharing router",
      "Into a single hardware thread"
    ],
    answer: 0,
    hintAr: "آخر سطر في Slide 56 تحت Virtual Machine!",
    explanationAr: "سيناريو 31 من بنك الأسئلة: طبقة الـ Virtualization بتحوّل الجهاز الفيزيائي إلى المعمارية الافتراضية المطلوبة (Desired virtual architecture) وتنتج كائن افتراضي واحد أو أكتر."
  },
  {
    id: "Q102", level: 4, chapter: 9, guideSlide: 34, source: "Question Bank #38", bankScenarioNum: 38,
    qEn: "Which two core problems of OS Logging are explicitly highlighted on Slide 51, and how is the second problem solved?",
    qAr: "إيه المشكلتين الأساسيتين في الـ Logging المذكورين صراحة في Slide 51، وإزاي بنحل المشكلة التانية؟",
    options: [
      "(1) Storage space exhaustion & (2) Manual analysis is too hard — solved by using a structured format so a program (e.g., in Perl) can parse logs",
      "(1) Too fast CPU & (2) No monitor — solved by disabling logs",
      "(1) BitLocker conflict & (2) Printer jam — solved by regedit",
      "(1) Copyright piracy & (2) P2P — solved by EULA"
    ],
    answer: 0,
    hintAr: "مساحة التخزين + صعوبة القراءة اليدوية + لغة Perl!",
    explanationAr: "سيناريو 38 من بنك الأسئلة: مشكلتين الـ Logging هما (1) الحاجة لمساحة تخزين كافية (Enough space)، و(2) صعوبة التحليل اليدوي ← وحلها تنسيق منظم (Structured format) لتحليله ببرنامج زي Perl."
  },
  {
    id: "Q103", level: 4, chapter: 8, guideSlide: 31, source: "Part 2 — Slide 39",
    qEn: "Why does Slide 39 argue it is 'Better to NOT install unnecessary software at all' rather than merely uninstalling or disabling it later?",
    qAr: "ليه Slide 39 بتقول 'الأفضل ألا تنصّب البرنامج غير الضروري من الأساس' بدل ما تحذفه أو تعطّله بعدين؟ (سببين في السلايد!)",
    options: [
      "(1) Uninstallers sometimes fail to clean all dependencies AND (2) Disabled software may be re-enabled by an attacker upon control acquisition",
      "(1) Windows cannot uninstall any app AND (2) Disabling deletes the kernel",
      "(1) It violates GPL licenses AND (2) It breaks BitLocker",
      "(1) Uninstallers require Perl AND (2) Disabling disables the mouse"
    ],
    answer: 0,
    hintAr: "فكر في بقايا ملفات الحذف، وفي اللي ممكن يعمله مهاجم لو دخل جهازك ولقى برنامج 'متعطل بس'!",
    explanationAr: "تركة امتحان ممتازة من Slide 39: السببين هما: (1) Uninstallers أحياناً تسيب Dependencies باقية، و(2) البرامج المعطلة بس ممكن المهاجم يرجّع يفعّلها لو سيطر على الجهاز!"
  },
  {
    id: "Q104", level: 4, chapter: 10, guideSlide: 38, source: "Question Bank #33", bankScenarioNum: 33,
    qEn: "What architectural mechanism does Virtualization add to enable 'Controlled Sharing' among multiple resource managers (and can it virtualize a single resource like DRAM/Disks)?",
    qAr: "إيه الآلية المعمارية اللي بتضيفها الـ Virtualization عشان تمكّن المشاركة المحكومة (Controlled Sharing) بين عدة مديري موارد، وهل تنفع لمورد واحد؟",
    options: [
      "Adds another degree of freedom (level of indirection & isomorphism); YES — it can virtualize a single resource (DRAM, Disks) or an entire system",
      "Removes indirection completely; NO — only full physical machines can be virtualized",
      "Replaces the BIOS with Telnet; only works on printers",
      "Uses P2P file sharing; only works on Windows Registry"
    ],
    answer: 0,
    hintAr: "راجع Slide 56: Degree of Freedom + Level of Indirection + Single Resource (DRAM, Disks)!",
    explanationAr: "سيناريو 33 من بنك الأسئلة: الـ Virtualization بتضيف Degree of Freedom (و Level of Indirection وعلاقة Isomorphism) لتمكين Controlled Sharing لعدة مديري موارد — وتقدر تحاكي مورد واحد (DRAM, Disks) أو جهاز كامل!"
  },
  {
    id: "Q105", level: 4, chapter: 7, guideSlide: 26, source: "Part 2 — Slide 20",
    qEn: "In the 8-step NIST Risk Management Framework (RMF) Security Life-Cycle, which step is the Starting Point and which FIPS/SP standards govern it?",
    qAr: "في دورة NIST RMF ذات الـ 8 خطوات (Slide 20)، أنهي خطوة هي نقطة البداية وإيه أكواد FIPS/SP بتاعتها؟",
    options: [
      "Monitor Security Controls (SP 800-37)",
      "Categorize Information Systems (FIPS 199 / SP 800-60)",
      "Implement Security Controls (SP 800-70)",
      "Document Security Controls (SP 800-18 Rev. 1)"
    ],
    answer: 1,
    hintAr: "أول خطوة بتصنّف أنظمة المعلومات قبل ما تختار الضوابط!",
    explanationAr: "نقطة البداية في NIST RMF هي الخطوة 1: CATEGORIZE Information Systems (FIPS 199 / SP 800-60)، ثم Select (FIPS 200 / SP 800-53 Rev. 1)، وهكذا في حلقة مستمرة حتى Step 8: Monitor."
  },
  {
    id: "Q106", level: 4, chapter: 7, guideSlide: 26, source: "Part 2 — Slide 20",
    qEn: "In the NIST RMF Security Life-Cycle, which NIST standard is mapped to Step 5 (Implement), Step 6 (Assess), and Step 7 (Authorize) respectively?",
    qAr: "في دورة NIST RMF، إيه أكواد المعايير المرتبطة بالخطوات 5 (Implement) و 6 (Assess) و 7 (Authorize) بالترتيب؟",
    options: [
      "SP 800-70 → Draft SP 800-53A → SP 800-37",
      "FIPS 199 → FIPS 200 → SP 800-18",
      "SP 800-30 → SP 800-60 → SP 800-171",
      "AES → TLS → SSH"
    ],
    answer: 0,
    hintAr: "70 للتنفيذ، 53A للتقييم (Assess)، و 37 للاعتماد (Authorize)!",
    explanationAr: "حفظ ذكي للأكواد: Implement = SP 800-70 | Assess = Draft SP 800-53A (حرف A = Assess!) | Authorize = SP 800-37!"
  },
  {
    id: "Q107", level: 4, chapter: 7, guideSlide: 26, source: "Part 2 — Slide 20",
    qEn: "What critical security warning does NIST state about the OS Layered Model?",
    qAr: "إيه التحذير الأمني الحرج اللي ذكرته منهجية NIST بخصوص النموذج الطبقي للـ OS (Slide 20)؟",
    options: [
      "Only the top User Space layer needs security",
      "Each layer needs to be properly secured because any layer may be attacked from layers below it",
      "Lower layers can never affect upper layers",
      "Physical security replaces kernel security"
    ],
    answer: 1,
    hintAr: "لو الطبقة اللي تحتك مخترقة (زي الهاردوير أو الـ BIOS أو الكيرنل)، إيه يحصل للي فوقها؟",
    explanationAr: "نصاً من Slide 20: 'Consider the OS layered model, each layer needs to be properly secured, and it may be attacked from layers below!'"
  },
  {
    id: "Q108", level: 4, chapter: 8, guideSlide: 33, source: "Part 2 — Slide 47",
    qEn: "Which TWO specific misconfiguration examples are given in the course to show how a legitimate application becomes a Backdoor?",
    qAr: "إيه المثالين المحددين في Slide 47 اللي بيوضحوا إزاي تطبيق عادي يتحول لـ Backdoor بسبب سوء الإعداد؟",
    options: [
      "(1) A web server with default credentials enabled AND (2) A file-sharing app misconfigured for public read/write without authentication",
      "(1) Enabling BitLocker AND (2) Installing MBSA",
      "(1) Using SSH keys AND (2) Running Audit Mode on a whitelist",
      "(1) Setting password length to 14 AND (2) Enabling UAC"
    ],
    answer: 0,
    hintAr: "سيرفر ويب بباسورد افتراضي + تطبيق مشاركة ملفات مفتوح للعامة قراءة وكتابة!",
    explanationAr: "Slide 47 ذكرت المثالين دول بالاسم: سيرفر ويب بكلمات سر افتراضية (يدخل المهاجم بدون استغلال ثغرة!) وتطبيق مشاركة ملفات مفتوح Public read/write بدون Authentication."
  },
  {
    id: "Q109", level: 4, chapter: 8, guideSlide: 33, source: "Part 2 — Slide 44 & 45",
    qEn: "Before strictly enforcing a new Application Whitelist in production, why should you run it in 'Audit Mode' and perform 'Stress Testing'?",
    qAr: "قبل ما تفرض القائمة البيضاء (Whitelist) بصرامة، ليه بنشغلها الأول في Audit Mode وبعدين نعملها Stress Testing؟",
    options: [
      "Audit Mode identifies legitimate processes that need inclusion; Stress Testing pushes high-volume realistic scenarios to catch any overlooked process attackers could use as an entry point",
      "Audit Mode deletes all user files; Stress Testing turns off the firewall",
      "Audit Mode encrypts the BIOS; Stress Testing installs P2P apps",
      "Both modes are only for Windows Vista UAC"
    ],
    answer: 0,
    hintAr: "Audit Mode يراقب الشغل الحقيقي عشان ميعطلش برامج شغلك، والـ Stress Test يكشف أي ثغرة تحت ضغط!",
    explanationAr: "من Slides 44 & 45: خطوة 3 في الـ Whitelist هي Audit Mode لاكتشاف العمليات الشرعية المحتاجة إدراج، ثم Stress Testing بحمل عالي وسيناريوهات متنوعة لأن أي عملية منسيّة (Overlooked process) بتبقى نقطة دخول للمهاجمين!"
  },
  {
    id: "Q110", level: 4, chapter: 8, guideSlide: 32, source: "Part 2 — Slide 43",
    qEn: "How do IDS and IPS differ specifically in HOW they operate inside an operating system?",
    qAr: "إزاي بيختلف عمل IDS عن IPS تحديداً داخل نظام التشغيل (Slide 43)؟",
    options: [
      "IDS runs as a passive monitoring service using sensors/agents for anomaly or signature matches; IPS runs inline in the OS/network stack to drop, block, or modify packets before they reach the system",
      "IDS runs inline in the network stack; IPS uses passive sensors only",
      "Both only read Windows Registry hives",
      "Neither analyzes network packets"
    ],
    answer: 0,
    hintAr: "ركز على المصطلحات: Sensors/Agents + Anomaly/Signature للـ IDS، و Inline + Network Stack + Drop/Block/Modify للـ IPS!",
    explanationAr: "تفصيلة امتحان دقيقة جداً من Slide 43: الـ IDS = Passive monitoring (Sensors/Agents، يحلل Logs & Packets للـ Anomaly/Signature matches). الـ IPS = Inline جوه الـ OS أو Network Stack يعمل Drop/Block/Modify قبل وصول الترافيك."
  },
  {
    id: "Q111", level: 4, chapter: 8, guideSlide: 30, source: "Part 2 — Slide 37",
    qEn: "What are the main Pros and Cons of using Cryptographic Hard Drives (raised as a question on Slide 37)?",
    qAr: "إيه أهم المميزات والعيوب (Pros & Cons) لاستخدام الهاردات المشفرة (Cryptographic Hard Drives)؟",
    options: [
      "Pros: Protects data at rest if physically stolen | Cons: Performance overhead, key loss = permanent data loss, and recovery complexity",
      "Pros: Doubles internet speed | Cons: Disables keyboard input",
      "Pros: Eliminates need for backups | Cons: Cannot run Windows",
      "Pros: Free antivirus | Cons: Allows P2P sharing"
    ],
    answer: 0,
    hintAr: "فكر في الحماية عند السرقة مقابل الأداء وخطر ضياع مفتاح التشفير!",
    explanationAr: "الميزة الأساسية حماية البيانات لو الهارد اتسرق (Data at rest)، أما العيوب فتتمثل في حمل بسيط على الأداء، وخطر ضياع المفتاح اللي يعني فقدان البيانات للأبد، وصعوبة الاسترجاع."
  },
  {
    id: "Q112", level: 4, chapter: 6, guideSlide: 23, source: "Part 2 — Slide 12",
    qEn: "In a Stack Buffer Overflow attack diagram (Slide 12), what specific stack values get overwritten after the Target Buffer fills up, and what coding defense prevents it?",
    qAr: "في رسمة هجمة Buffer Overflow على الـ Stack (Slide 12)، إيه اللي بيتكتب فوقه بعد امتلاء الـ Buffer، وإيه الوقاية البرمجية؟",
    options: [
      "Adjacent Data, Saved Frame Pointer, and Return Address (redirecting to Shellcode) | Defense: Boundary Checking (e.g., safe-handle-input)",
      "BIOS password and SID | Defense: Disable UAC",
      "SAM table and Registry | Defense: Enable Telnet",
      "Only desktop wallpaper | Defense: Disk cleanup"
    ],
    answer: 0,
    hintAr: "شوف طبقات الـ Stack تحت الـ Target Buffer مباشرة + فحص الحدود!",
    explanationAr: "لما الـ 30 بايت تطفح فوق Buffer مساحته 10 بايت، بتضرب Adjacent Data ثم Saved Frame Pointer ثم Return Address فتوجّه المعالج لتنفيذ Shellcode — والوقاية البرمجية هي Boundary Checking (safe-handle-input)."
  },
  {
    id: "Q113", level: 4, chapter: 3, guideSlide: 15, source: "Part 1 — Slide 28",
    qEn: "During Vulnerability Prioritization (Slide 28), which flaw MUST be ranked higher for immediate patching?",
    qAr: "أثناء ترتيب أولويات الثغرات (Prioritize Vulnerabilities — Slide 28)، أنهي ثغرة تاخد أولوية قصوى للترقيع الفوري؟",
    options: [
      "A Remote Code Execution (RCE) vulnerability over a low-risk local information disclosure flaw",
      "A cosmetic UI typo over a Remote Code Execution flaw",
      "A local information disclosure flaw over an unauthenticated RCE flaw",
      "Both are ignored until the next hardware upgrade"
    ],
    answer: 0,
    hintAr: "ثغرة تخلي المهاجم يشغّل كود عن بُعد (RCE) أخطر بكتير من تسريب معلومة محلية!",
    explanationAr: "المثال النصّي في Slide 28: ترتيب ثغرة Remote Code Execution (RCE) بأولوية أعلى بكتير من Low-risk local information disclosure."
  },
  {
    id: "Q114", level: 4, chapter: 3, guideSlide: 15, source: "Part 1 — Slide 30",
    qEn: "An enterprise VPN refuses to connect an employee's laptop until it verifies active disk encryption and up-to-date malware definitions. Which Endpoint Protection task is this?",
    qAr: "شركة الـ VPN بتاعها رفض يوصّل لابتوب موظف غير لما يتأكد إن الهارد مشفر وتحديثات الفيروسات حديثة — ده مثال على إيه؟",
    options: [
      "Monitor Device Compliance",
      "User Account Deprovisioning",
      "Buffer Overflow Testing",
      "Software Copyright Auditing"
    ],
    answer: 0,
    hintAr: "التحقق من صحة أمان الجهاز قبل منحه صلاحية دخول شبكة الشركة (Slide 30)!",
    explanationAr: "ده المثال الحرفي في Slide 30 تحت Endpoint Protection: Monitor Device Compliance — التأكد من صحة الجهاز (Disk encryption + updated AV) قبل السماح بالـ Corporate VPN."
  },
  {
    id: "Q115", level: 4, chapter: 10, guideSlide: 36, source: "Part 2 — Slide 54",
    qEn: "Because the Windows Registry is 'hard to maintain' yet 'easy to access', what special protective mechanism does Slide 54 recommend?",
    qAr: "لأن الـ Windows Registry 'صعب الصيانة' لكنه 'سهل الوصول'، إيه الآلية الحمائية الخاصة اللي بتوصي بيها Slide 54؟",
    options: [
      "Deleting the Registry completely after boot",
      "Using an application that queues and monitors registry changes so they require explicit approval before proceeding",
      "Granting everyone full write access via chmod 777",
      "Storing the Registry on a P2P share"
    ],
    answer: 1,
    hintAr: "برنامج يوقف أي تعديل في 'طابور' ويطلب موافقة قبل التنفيذ!",
    explanationAr: "تفصيلة ذهبية في Slide 54: مفيد جداً استخدام برنامج يعمل Queue & Monitor لأي تعديلات على الـ Registry بحيث لازم تاخد موافقة (Approved before proceeding) قبل ما تتطبق!"
  },
  {
    id: "Q116", level: 4, chapter: 8, guideSlide: 33, source: "Part 2 — Slide 46",
    qEn: "When discussing limiting application privileges just like user privileges (Application Security — Slide 46), which three mobile platforms does the lecture remind us of?",
    qAr: "في Slide 46 لما اتكلمت عن تقليص صلاحيات التطبيقات زي المستخدمين، إيه الـ 3 أنظمة موبايل اللي المحاضرة فكّرتنا بيهم؟",
    options: [
      "Android, Blackberry, and iPhone",
      "Windows XP, DOS, and Solaris",
      "Ubuntu, CentOS, and RedHat",
      "ChromeOS, Symbian, and WebOS"
    ],
    answer: 0,
    hintAr: "أندرويد + آيفون + هاتف كان مشهور بالأمان العالي زمان!",
    explanationAr: "نصاً في Slide 46: 'Remember what we have said about security in Android, Blackberry, and iPhone' — نموذج عزل وتقليص صلاحيات كل تطبيق (Sandboxing/Permissions)."
  },
  {
    id: "Q117", level: 4, chapter: 2, guideSlide: 11, source: "Part 1 — Slide 19",
    qEn: "Validating that a user's bank account input field accepts ONLY numeric digits to stop SQL Injection is a direct example of:",
    qAr: "التحقق من إن خانة رقم الحساب البنكي تقبل أرقام فقط لمنع SQL Injection ده مثال مباشر على إيه؟",
    options: [
      "Secure Coding Practices (Layer 6)",
      "Physical Tamper-Evident Hardware (Layer 1)",
      "Network Segmentation (Layer 4)",
      "BIOS Hardening"
    ],
    answer: 0,
    hintAr: "المثال النصّي في الطبقة السادسة (Slide 19)!",
    explanationAr: "في الطبقة السادسة (App & Data Security — Slide 19): Secure Coding Practices معناها كتابة كود يمنع الثغرات قبل الإطلاق، والمثال الحرفي هو فحص إن رقم الحساب أرقام بس لمنع SQLi."
  },
  {
    id: "Q118", level: 4, chapter: 3, guideSlide: 14, source: "Part 1 — Slide 24",
    qEn: "In the 6 Administrative Tasks wheel diagram (Slide 24), what sits at the very center connecting all 6 pillars, and what does HIPS stand for in Pillar 6?",
    qAr: "في رسمة عجلة المهام الإدارية الستة (Slide 24)، إيه اللي موجود في المركز بالظبط، واختصار HIPS معناه إيه؟",
    options: [
      "Center: Governance & Improvement (Continuous Feedback Loop) | HIPS: Host Intrusion Prevention System",
      "Center: P2P Sharing | HIPS: Hardware Internet Protocol Service",
      "Center: BIOS | HIPS: High-Impact Patching System",
      "Center: Windows Registry | HIPS: Hypervisor Isolation Protection Suite"
    ],
    answer: 0,
    hintAr: "حلقة تحسين مستمرة في المركز + نظام منع التسلل على مستوى الجهاز (Host)!",
    explanationAr: "في مركز الـ 6 مهام الإدارية توجد Governance & Improvement (Continuous Feedback Loop)، وفي الركن السادس (Endpoint Protection) ذُكرت HIPS (Host Intrusion Prevention System) مع AV و SIEM و Firewalls."
  },
  {
    id: "Q119", level: 4, chapter: 7, guideSlide: 29, source: "Part 2 — Slide 27",
    qEn: "In the VMware ESXi Type-1 Hypervisor example (Slide 27), what happens if VM1 (Windows Server) crashes due to a software bug?",
    qAr: "في مثال VMware ESXi (Type-1 Hypervisor — Slide 27)، إيه اللي يحصل لو VM1 (Windows Server) عمل Crash بسبب عيب برمجي؟",
    options: [
      "VM2 (Ubuntu Database) and VM3 (CentOS App) keep running safely because the hypervisor isolates VMs and prevents one VM from crashing or interfering with another",
      "All VMs and the physical server permanently lose their data",
      "The Hypervisor uninstalls Ubuntu automatically",
      "VM2 inherits Windows Registry keys"
    ],
    answer: 0,
    hintAr: "أقوى ميزة في الـ Hypervisor هي العزل التام بين الـ VMs!",
    explanationAr: "من Slide 27: الـ Type-1 Hypervisor (زي VMware ESXi) بيدير الموارد ويعزل كل VM تماماً، فلو VM1 وقع، باقي الأنظمة (Ubuntu & CentOS) تفضل شغالة من غير أي تأثير!"
  },
  {
    id: "Q120", level: 4, chapter: 5, guideSlide: 22, source: "Part 2 — Slide 10",
    qEn: "Which security tradeoff accurately contrasts Proprietary/Closed Source OS (Windows/macOS) with Firmware & Embedded OS (IoT) on Slide 10?",
    qAr: "أنهي مقارنة دقيقة بين الأنظمة مغلقة المصدر (Proprietary) وبين الـ Firmware & Embedded OS (IoT) حسب Slide 10؟",
    options: [
      "Proprietary relies on EULA, vendor-dependent patches & security by obscurity (risks: piracy, reverse engineering); Firmware/IoT is often closed & obsolete (risks: IP theft, HW flaws — secured via Secure Boot & firmware updates)",
      "Proprietary is publicly auditable under GPL; Firmware/IoT never needs updates",
      "Both require P2P file sharing for compliance",
      "Firmware/IoT uses EULA and never faces IP theft"
    ],
    answer: 0,
    hintAr: "اربط Proprietary بـ EULA و Vendor patches، و IoT/Firmware بـ Obsolete و Secure Boot!",
    explanationAr: "ملخص مثالي لـ Slide 10: الأنظمة المغلقة (Proprietary) تحكمها EULA وتحديثاتها Vendor-dependent؛ أما الـ Firmware/IoT فغالباً Closed & obsolete ومخاطرها IP theft وثغرات هاردوير وتتحمي بـ Secure Boot و Firmware Updates!"
  }
];

// Merge all 120 questions globally
window.OS_SEC_QUESTIONS = [
  ...window.OS_SEC_QUESTIONS_PART1,
  ...window.OS_SEC_QUESTIONS_PART2
];
