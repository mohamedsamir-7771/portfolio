/* =========================================================
   MOHAMED SAMIR SAEED — DATA ANALYST PORTFOLIO
   Script: Theme Toggle, Bilingual Engine (EN/AR + RTL/LTR),
           Mobile Navigation, Scroll Spy, Reveal Animations,
           Project Modal, Copy Email & Honest Form Validation
   ========================================================= */

(function () {
  'use strict';

  const STORAGE_KEYS = {
    theme: 'mss_portfolio_theme',
    lang: 'mss_portfolio_lang'
  };

  /* ---------------------------------------------------------
     BILINGUAL TRANSLATION DICTIONARY (EN / AR)
     --------------------------------------------------------- */
  const TRANSLATIONS = {
    en: {
      meta: {
        title: 'Mohamed Samir Saeed — Data Analyst',
        description:
          'Portfolio of Mohamed Samir Saeed, Data Analyst based in Cairo, Egypt. Transforming raw data into clear insights, interactive Power BI dashboards, and actionable business decisions.'
      },
      a11y: {
        skip: 'Skip to main content',
        themeToLight: 'Switch to Light Mode',
        themeToDark: 'Switch to Dark Mode',
        langToggle: 'Switch language to Arabic',
        menuOpen: 'Open navigation menu',
        menuClose: 'Close navigation menu'
      },
      brand: {
        name: 'Mohamed Samir',
        role: 'Data Analyst'
      },
      nav: {
        aria: 'Primary Navigation',
        mobileAria: 'Mobile Navigation',
        home: 'Home',
        about: 'About',
        skills: 'Skills',
        workflow: 'Workflow',
        projects: 'Projects',
        experience: 'Experience',
        services: 'Services',
        contact: 'Contact'
      },
      hero: {
        badge: 'Open to Work · Cairo, Egypt',
        name: 'Mohamed Samir Saeed',
        title: 'Data Analyst',
        tagline: '"I turn raw data into clear insights and interactive dashboards."',
        intro:
          'Transforming raw data into meaningful insights, interactive dashboards, and actionable business recommendations. My focus is connecting technical analysis with real business impact so teams can understand performance, solve problems, and make informed decisions.',
        ctaProjects: 'View Projects',
        ctaContact: 'Contact Me',
        metaStackLabel: 'Core Stack',
        metaStackVal: 'SQL · Python · Power BI',
        metaEduLabel: 'Education',
        metaEduVal: 'Zagazig University · Class of 2027',
        metaModeLabel: 'Work Modes',
        metaModeVal: 'On-site · Remote · Hybrid',
        visualAria: 'Analytical Process Blueprint',
        visualTitle: 'ANALYTICAL DECISION MODEL',
        visualMode: 'SQL · PY · BI',
        layer1Title: 'Structured Query & Cleaning',
        layer1Tag: 'Data Prep',
        layer2Title: 'Exploratory Trend & Variance View',
        layer2Tag: 'Analysis',
        layer3Label: 'Primary Output',
        layer3Value: 'Insights → Decisions → Action',
        layer3Chip: 'Decision-First'
      },
      about: {
        eyebrow: '01 / PROFILE',
        title: 'About Me',
        subtitle: 'Bridging structured technical analysis with practical business understanding.',
        photoAria: 'Professional portrait placeholder for Mohamed Samir Saeed',
        photoBadge: 'Photo Placeholder',
        photoNote: 'Professional portrait to be added here. Replace with a high-resolution headshot.',
        cardName: 'Mohamed Samir Saeed',
        cardMeta: 'Cairo, Egypt · Data Analytics',
        p1: 'I am a passionate Data Analyst who enjoys exploring complex datasets, discovering valuable patterns, and simplifying information into clear, meaningful insights. Rather than stopping at building charts or dashboards, my goal is to produce analysis that helps businesses understand their performance, identify opportunities, solve problems, and make confident decisions.',
        p2: 'Currently a third-year student at the Faculty of Computers and Information, Zagazig University (expected graduation in 2027), I also completed Data Analysis training at the National Telecommunication Institute (NTI). I focus on the complete analytical lifecycle — from initial data exploration and cleaning to structured reporting and actionable recommendations.',
        p3: 'I work effectively both independently and within collaborative teams, remain composed under pressure, and continuously sharpen my technical and analytical foundations to deliver work grounded in clarity and precision.',
        quoteLabel: 'Professional Philosophy',
        quoteText: '"I don\'t just visualize data; I turn insights into actions that drive real change."',
        fact1Label: 'Academic Background',
        fact1Val: 'Computers & Information, Zagazig University',
        fact2Label: 'Academic Level',
        fact2Val: 'Third Year · Expected Graduation 2027',
        fact3Label: 'Training',
        fact3Val: 'Data Analysis — National Telecommunication Institute (NTI)',
        fact4Label: 'Working Style',
        fact4Val: 'Independent, Collaborative & Composed Under Pressure'
      },
      skills: {
        eyebrow: '02 / CAPABILITIES',
        title: 'Technical & Analytical Skills',
        subtitle: 'Three core analytical technologies paired with structured problem-solving and communication strengths.',
        sqlTitle: 'SQL',
        sqlSub: 'Querying & Relational Data',
        sql1: 'SELECT Statements',
        sql2: 'JOIN Operations',
        sql3: 'GROUP BY',
        sql4: 'Subqueries',
        sql5: 'Data Cleaning',
        pyTitle: 'Python',
        pySub: 'Data Manipulation & Analysis',
        py1: 'Python Basics',
        py2: 'Pandas',
        py3: 'NumPy',
        py4: 'Data Cleaning',
        py5: 'Data Analysis',
        biTitle: 'Power BI',
        biSub: 'Modeling, DAX & Dashboards',
        bi1: 'Dashboard Development',
        bi2: 'KPI Tracking',
        bi3: 'Data Modeling',
        bi4: 'Power Query',
        bi5: 'DAX Measures',
        bi6: 'Interactive Dashboards',
        bi7: 'Data Visualization',
        softTitle: 'Professional & Analytical Soft Skills',
        softDesc: 'Core cognitive and collaborative habits supporting accurate analysis and clear communication.',
        soft1: 'Analytical Thinking',
        soft2: 'Problem Solving',
        soft3: 'Critical Thinking',
        soft4: 'Attention to Detail',
        soft5: 'Communication',
        soft6: 'Teamwork',
        soft7: 'Time Management',
        soft8: 'Passion for Learning',
        soft9: 'Simplifying Complex Information'
      },
      workflow: {
        eyebrow: '03 / METHODOLOGY',
        title: 'Data Analysis Workflow',
        subtitle: 'A structured six-stage process ensuring every dataset moves reliably from raw tables to actionable business recommendations.',
        s1Phase: 'Understand',
        s1Title: 'Data Exploration',
        s1Desc: 'Examining tables, columns, and dataset structures to understand the available information.',
        s2Phase: 'Prepare',
        s2Title: 'Data Cleaning',
        s2Desc: 'Identifying and handling data quality issues to prepare reliable datasets.',
        s3Phase: 'Investigate',
        s3Title: 'Data Analysis',
        s3Desc: 'Exploring patterns, relationships, trends, and meaningful business insights.',
        s4Phase: 'Communicate',
        s4Title: 'Data Visualization',
        s4Desc: 'Transforming analytical findings into clear and interactive dashboards.',
        s5Phase: 'Document',
        s5Title: 'Reporting',
        s5Desc: 'Documenting findings and presenting results through structured reports.',
        s6Phase: 'Decide',
        s6Title: 'Actionable Recommendations',
        s6Desc: 'Turning insights into actionable recommendations that can support better decisions and real business improvements.',
        summaryBadge: 'End-to-End Perspective',
        summaryText: 'Visualization is one stage of the workflow — real analytical value happens when structured evidence guides clear business action.'
      },
      projects: {
        eyebrow: '04 / CASE STUDIES',
        title: 'Projects',
        subtitle: 'Confirmed work alongside clearly labeled templates reserved for upcoming data analysis case studies.',
        p1MediaAria: 'Dashboard screenshot placeholder for Sales Analysis',
        screenshotPlaceholder: 'Dashboard Screenshot Placeholder',
        p1ScreenshotNote: 'Add actual dashboard preview when finalized',
        p1Status: 'Confirmed Project',
        p1Type: 'Sales Data Analysis',
        p1Title: 'Sales Analysis',
        p1Desc: 'A practical data analysis project focused on exploring and analyzing sales data to understand business performance and extract useful insights.',
        labelDataset: 'Dataset',
        p1Dataset: 'Real-world dataset (exact scope & size to be documented)',
        labelProblem: 'Business Problem',
        p1Problem: '[Placeholder: Specific business objective to be added]',
        labelTools: 'Tools & Tech',
        p1Tools: '[Placeholder: Confirmed tools & technologies to be listed]',
        labelProcess: 'Analysis Process',
        p1Process: '[Placeholder: Analytical workflow & steps to be documented]',
        labelInsights: 'Key Insights',
        p1Insights: '[Placeholder: Verified analytical findings to be documented]',
        labelRecs: 'Recommendations',
        p1Recs: '[Placeholder: Actionable recommendations to be added]',
        btnDetails: 'Project Details',
        repoPending: 'GitHub Repo: Placeholder',
        futureVisual: 'Screenshot Placeholder',
        placeholderBadge: 'Placeholder Slot',
        futureType: 'Future Case Study',
        p2Title: '[Project Title Placeholder]',
        p2Desc: '[Project Description Placeholder — Reserved for a future data analysis project, including business context and analytical objectives.]',
        p3Title: '[Project Title Placeholder]',
        p3Desc: '[Project Description Placeholder — Reserved for an upcoming SQL, Python, or Power BI case study once completed and verified.]',
        p4Title: '[Project Title Placeholder]',
        p4Desc: '[Project Description Placeholder — Ready for additional analytical projects, interactive dashboards, and decision-focused reports.]',
        phTools: '[Tools Used Placeholder]',
        phFindings: '[Key Findings Placeholder]',
        btnTemplate: 'View Template',
        phRepo: '[GitHub Repository Placeholder]'
      },
      exp: {
        eyebrow: '05 / BACKGROUND',
        title: 'Training & Academic Education',
        subtitle: 'Verified practical training and academic progression in data analytics and computing.',
        ntiType: 'Practical Training',
        ntiStatus: 'Completed',
        ntiTitle: 'Data Analysis Training — NTI',
        ntiOrg: 'National Telecommunication Institute (NTI)',
        ntiDesc: 'Completed Data Analysis training focused on developing foundational analytical skills and practical knowledge.',
        ntiCert: 'Certificate: Not received yet',
        uniType: 'Academic Education',
        uniStatus: 'Expected Graduation: 2027',
        uniTitle: 'Faculty of Computers and Information',
        uniOrg: 'Zagazig University',
        uniDesc: 'Pursuing undergraduate studies in Computers and Information with a focused career orientation toward Data Analytics and decision-oriented problem solving.',
        uniLevel: 'Current Level: Third Year'
      },
      services: {
        eyebrow: '06 / WHAT I OFFER',
        title: 'Professional Services',
        subtitle: 'Focused data analytics capabilities aligned with data quality, insight discovery, and interactive reporting.',
        s1Title: 'Data Cleaning',
        s1Desc: 'Preparing datasets by identifying inconsistencies, handling missing values, and improving data quality.',
        s2Title: 'Data Analysis',
        s2Desc: 'Exploring datasets to identify patterns, trends, and meaningful insights.',
        s3Title: 'Interactive Dashboard Development',
        s3Desc: 'Building interactive Power BI dashboards that communicate important metrics and business performance.',
        s4Title: 'Reporting & Business Insights',
        s4Desc: 'Preparing structured reports and actionable recommendations to support informed business decisions.'
      },
      objective: {
        eyebrow: '07 / VISION & DIRECTION',
        title: 'Career Objective',
        statement:
          'My long-term ambition is to build a successful career in Data Analytics, continuously develop my technical and analytical capabilities, and earn an important position within a leading company. I aim to contribute to meaningful business decisions by transforming complex data into clear insights and practical solutions that create measurable value.',
        mantra:
          '"I don\'t just create dashboards or analyze numbers. I transform data into insights that help people understand, decide, and take action."'
      },
      avail: {
        eyebrow: '08 / READINESS',
        title: 'Languages & Availability',
        langTitle: 'Languages',
        arName: 'Arabic',
        arContext: 'Primary language for communication & reporting',
        arLevel: 'Native',
        enName: 'English',
        enContext: 'Technical documentation, analysis & dashboards',
        enLevel: 'Intermediate',
        workTitle: 'Work Availability',
        openBadge: 'Open to Work',
        modesLabel: 'Work Preferences',
        modeOnsite: 'On-site',
        modeRemote: 'Remote',
        modeHybrid: 'Hybrid',
        scopeLabel: 'Geographic Scope',
        scopeVal: 'Based in Cairo, Egypt — Open to local roles and international career opportunities.'
      },
      contact: {
        eyebrow: '09 / GET IN TOUCH',
        title: 'Contact',
        subtitle: 'Available for Data Analyst opportunities, collaborative projects, and professional inquiries.',
        directLabel: 'Direct Email',
        copyBtn: 'Copy',
        copiedMsg: 'Email copied to clipboard.',
        copyFailMsg: 'Unable to copy automatically. Please copy: mohamedsamirq163@gmail.com',
        locLabel: 'Location',
        locVal: 'Cairo, Egypt',
        availLabel: 'Availability',
        availVal: 'Open to Work (On-site / Remote / Hybrid / International)',
        socialTitle: 'Social Profiles',
        socialNote: 'Unavailable links are marked honestly below until final profile URLs are added.',
        socialLinkedin: 'Existing account — URL to be provided',
        socialGithub: 'Account not created yet',
        socialYoutube: 'URL not provided',
        socialFacebook: 'URL not provided',
        formName: 'Name',
        formNamePh: 'Your full name',
        formEmail: 'Email',
        formEmailPh: 'name@company.com',
        formSubject: 'Subject',
        formSubjectPh: 'Opportunity, project inquiry, or collaboration',
        formMessage: 'Message',
        formMessagePh: 'Write your message here...',
        formSubmit: 'Prepare Message',
        formNote:
          'Front-end only: validates your input locally and prepares an email draft — no backend server is configured to send automatically.',
        errName: 'Please enter your name (at least 2 characters).',
        errEmail: 'Please enter a valid email address.',
        errSubject: 'Please enter a subject (at least 3 characters).',
        errMessage: 'Please enter a message (at least 10 characters).',
        statusNotice:
          'Validation passed. Because this static portfolio has no connected backend email server yet, your message was not sent automatically. Use either option below to send or copy your draft:',
        openMailApp: 'Open in Email App',
        copyDraftBtn: 'Copy Message Draft',
        draftCopied: 'Message draft copied to clipboard.'
      },
      footer: {
        name: 'Mohamed Samir Saeed',
        role: 'Data Analyst · Cairo, Egypt',
        copy: '© 2026 Mohamed Samir Saeed. All rights reserved.',
        email: 'Email',
        socialPending: 'Social links pending URLs',
        backToTop: 'Back to Top ↑'
      },
      modal: {
        closeAria: 'Close project details',
        labels: {
          description: 'Project Description',
          problem: 'Business Problem',
          dataset: 'Dataset Information',
          tools: 'Tools & Technologies',
          process: 'Analysis Process',
          insights: 'Key Insights',
          recommendations: 'Recommendations',
          screenshot: 'Dashboard / Project Screenshot',
          github: 'GitHub Repository'
        },
        sales: {
          badge: 'Confirmed Project',
          badgeClass: 'badge-confirmed',
          title: 'Project 01 — Sales Analysis',
          description:
            'A practical data analysis project focused on exploring and analyzing sales data to understand business performance and extract useful insights. Type: Sales Data Analysis.',
          problem: '[Placeholder — Confirmed business problem statement to be documented once finalized.]',
          dataset: 'Real-world dataset (exact source, row count, and timeframe are not yet confirmed and will be added here).',
          tools: '[Placeholder — Confirmed analytical tools (e.g., SQL, Python, Power BI) to be specified once confirmed.]',
          process: '[Placeholder — Step-by-step cleaning, modeling, and exploratory analysis stages to be documented.]',
          insights: '[Placeholder — Confirmed analytical findings will be added here without fabricating figures or metrics.]',
          recommendations: '[Placeholder — Actionable business recommendations derived from verified results to be added.]',
          screenshot: '[Placeholder — Upload actual dashboard or chart screenshots here once ready.]',
          github: '[Placeholder — GitHub account not created yet; repository link will be added once published.]'
        },
        placeholder: {
          badge: 'Placeholder Slot — Not Yet Completed',
          badgeClass: 'badge-placeholder',
          titlePrefix: 'Upcoming Case Study Template',
          description: '[Project Description Placeholder — Replace with a concise summary of the completed project.]',
          problem: '[Business Problem Placeholder — Define the core business question addressed.]',
          dataset: '[Dataset Information Placeholder — Describe dataset domain and verified scope.]',
          tools: '[Tools Used Placeholder — List verified tools such as SQL, Python, or Power BI.]',
          process: '[Analysis Process Placeholder — Outline exploration, cleaning, modeling, and reporting steps.]',
          insights: '[Key Findings Placeholder — Document verified analytical findings only.]',
          recommendations: '[Recommendations Placeholder — Summarize practical, decision-oriented recommendations.]',
          screenshot: '[Screenshot Placeholder — Attach a dashboard or report preview image.]',
          github: '[GitHub Repository Placeholder — Add repository URL once created.]'
        }
      }
    },

    ar: {
      meta: {
        title: 'محمد سمير سعيد — محلل بيانات',
        description:
          'ملف الأعمال الاحترافي لمحمد سمير سعيد، محلل بيانات مقيم في القاهرة، مصر. تحويل البيانات الخام إلى رؤى واضحة ولوحات معلومات تفاعلية وتوصيات عملية تدعم اتخاذ القرار.'
      },
      a11y: {
        skip: 'الانتقال إلى المحتوى الرئيسي',
        themeToLight: 'التبديل إلى الوضع الفاتح',
        themeToDark: 'التبديل إلى الوضع الداكن',
        langToggle: 'التبديل إلى اللغة الإنجليزية',
        menuOpen: 'فتح قائمة التنقل',
        menuClose: 'إغلاق قائمة التنقل'
      },
      brand: {
        name: 'محمد سمير',
        role: 'محلل بيانات'
      },
      nav: {
        aria: 'التنقل الرئيسي',
        mobileAria: 'تنقل الهاتف',
        home: 'الرئيسية',
        about: 'نبذة عني',
        skills: 'المهارات',
        workflow: 'منهجية العمل',
        projects: 'المشاريع',
        experience: 'التدريب والتعليم',
        services: 'الخدمات',
        contact: 'تواصل معي'
      },
      hero: {
        badge: 'متاح للعمل · القاهرة، مصر',
        name: 'محمد سمير سعيد',
        title: 'محلل بيانات',
        tagline: '«أحوّل البيانات الخام إلى رؤى واضحة ولوحات معلومات تفاعلية.»',
        intro:
          'أعمل على تحويل البيانات الخام إلى رؤى ذات قيمة حقيقية ولوحات معلومات تفاعلية وتوصيات عملية قابلة للتنفيذ. يرتكز اهتمامي على ربط التحليل التقني بالأثر الفعلي للأعمال لمساعدة المؤسسات على فهم أدائها وحل مشكلاتها واتخاذ قرارات أدق.',
        ctaProjects: 'استعراض المشاريع',
        ctaContact: 'تواصل معي',
        metaStackLabel: 'الأدوات الأساسية',
        metaStackVal: 'SQL · Python · Power BI',
        metaEduLabel: 'التعليم الأكاديمي',
        metaEduVal: 'جامعة الزقازيق · دفعة 2027',
        metaModeLabel: 'أنماط العمل',
        metaModeVal: 'حضوري · عن بُعد · هجين',
        visualAria: 'نموذج البنية التحليلية للقرارات',
        visualTitle: 'نموذج التحليل واتخاذ القرار',
        visualMode: 'SQL · PY · BI',
        layer1Title: 'الاستعلام المنظم وتنظيف البيانات',
        layer1Tag: 'تجهيز البيانات',
        layer2Title: 'تحليل الاتجاهات والفروقات الاستكشافي',
        layer2Tag: 'التحليل',
        layer3Label: 'المخرج الأساسي',
        layer3Value: 'رؤى واضحة ← قرارات ← إجراء عملي',
        layer3Chip: 'تركيز على القرار'
      },
      about: {
        eyebrow: '01 / الملف الشخصي',
        title: 'نبذة عني',
        subtitle: 'ربط الدقة التحليلية والتقنية بفهم واضح لاحتياجات الأعمال.',
        photoAria: 'مساحة مخصصة للصورة الشخصية الاحترافية لمحمد سمير سعيد',
        photoBadge: 'مساحة الصورة الشخصية',
        photoNote: 'تُضاف هنا صورة شخصية احترافية عالية الدقة عند توفرها.',
        cardName: 'محمد سمير سعيد',
        cardMeta: 'القاهرة، مصر · تحليل البيانات',
        p1: 'أنا محلل بيانات شغوف باستكشاف مجموعات البيانات المعقدة، واكتشاف الأنماط والمعلومات القيّمة، وتبسيطها إلى رؤى واضحة ومؤثرة. لا يقتصر هدفي على تصميم الرسوم البيانية أو لوحات المعلومات فحسب، بل أسعى إلى تقديم تحليل عملي يساعد الشركات على فهم أدائها، واكتشاف الفرص، ومعالجة التحديات، واتخاذ قرارات مبنية على بيانات دقيقة.',
        p2: 'أدرس حالياً في الفرقة الثالثة بكلية الحاسبات والمعلومات، جامعة الزقازيق (التخرج المتوقع: 2027)، كما أتممت تدريباً متخصصاً في تحليل البيانات بالمعهد القومي للاتصالات (NTI). أركز على دورة تحليل البيانات الكاملة بدءاً من الاستكشاف والتنظيف وصولاً إلى إعداد التقارير وتقديم توصيات قابلة للتطبيق.',
        p3: 'أتمتع بالمرونة في العمل بشكل مستقل أو ضمن فرق عمل تعاونية، مع القدرة على الحفاظ على الجودة والتركيز تحت ضغط العمل، والتطوير المستمر لمهاراتي التحليلية والتقنية.',
        quoteLabel: 'الفلسفة المهنية',
        quoteText: '«لا أكتفي بتمثيل البيانات بصرياً؛ بل أحوّل الرؤى التحليلية إلى إجراءات تصنع تغييراً حقيقياً.»',
        fact1Label: 'الخلفية الأكاديمية',
        fact1Val: 'كلية الحاسبات والمعلومات، جامعة الزقازيق',
        fact2Label: 'المستوى الدراسي',
        fact2Val: 'الفرقة الثالثة · التخرج المتوقع 2027',
        fact3Label: 'التدريب المهني',
        fact3Val: 'تحليل البيانات — المعهد القومي للاتصالات (NTI)',
        fact4Label: 'أسلوب العمل',
        fact4Val: 'عمل مستقل وتعاوني مع كفاءة تحت الضغط'
      },
      skills: {
        eyebrow: '02 / القدرات والمهارات',
        title: 'المهارات التقنية والتحليلية',
        subtitle: 'ثلاث أدوات تقنية أساسية مدعومة بمهارات التفكير التحليلي والتواصل الفعّال.',
        sqlTitle: 'SQL',
        sqlSub: 'استعلام وإدارة البيانات العلائقية',
        sql1: 'جمل SELECT',
        sql2: 'عمليات JOIN',
        sql3: 'التجميع باستخدام GROUP BY',
        sql4: 'الاستعلامات الفرعية (Subqueries)',
        sql5: 'تنظيف البيانات',
        pyTitle: 'Python',
        pySub: 'معالجة وتحليل البيانات',
        py1: 'أساسيات Python',
        py2: 'مكتبة Pandas',
        py3: 'مكتبة NumPy',
        py4: 'تنظيف البيانات',
        py5: 'تحليل البيانات',
        biTitle: 'Power BI',
        biSub: 'نمذجة البيانات وDAX ولوحات المعلومات',
        bi1: 'تطوير لوحات المعلومات',
        bi2: 'تتبع مؤشرات الأداء (KPIs)',
        bi3: 'نمذجة البيانات (Data Modeling)',
        bi4: 'أداة Power Query',
        bi5: 'مقاييس DAX',
        bi6: 'لوحات معلومات تفاعلية',
        bi7: 'تصور البيانات (Data Visualization)',
        softTitle: 'المهارات الشخصية والتحليلية',
        softDesc: 'قدرات ذهنية وتنظيمية تدعم دقة التحليل ووضوح العرض والتعاون المهني.',
        soft1: 'التفكير التحليلي',
        soft2: 'حل المشكلات',
        soft3: 'التفكير النقدي',
        soft4: 'الاهتمام بالتفاصيل',
        soft5: 'التواصل الفعّال',
        soft6: 'العمل الجماعي',
        soft7: 'إدارة الوقت',
        soft8: 'الشغف بالتعلم المستمر',
        soft9: 'تبسيط المعلومات المعقدة'
      },
      workflow: {
        eyebrow: '03 / منهجية التحليل',
        title: 'سير عمل تحليل البيانات',
        subtitle: 'منهجية مترابطة من ست مراحل تنقل البيانات من حالتها الأولية إلى توصيات تدعم القرار التجاري.',
        s1Phase: 'الفهم',
        s1Title: 'استكشاف البيانات',
        s1Desc: 'فحص الجداول والأعمدة وبنية البيانات لفهم طبيعة المعلومات المتاحة وسياقها.',
        s2Phase: 'التجهيز',
        s2Title: 'تنظيف البيانات',
        s2Desc: 'رصد مشكلات جودة البيانات ومعالجتها لإعداد مجموعة بيانات موثوقة ودقيقة.',
        s3Phase: 'التحقيق',
        s3Title: 'تحليل البيانات',
        s3Desc: 'استكشاف الأنماط والعلاقات والاتجاهات واستخلاص رؤى الأعمال ذات القيمة.',
        s4Phase: 'العرض',
        s4Title: 'تصور البيانات',
        s4Desc: 'تحويل النتائج التحليلية إلى لوحات معلومات واضحة وتفاعلية.',
        s5Phase: 'التوثيق',
        s5Title: 'إعداد التقارير',
        s5Desc: 'توثيق النتائج وتقديمها عبر تقارير منظمة وسهلة القراءة لصناع القرار.',
        s6Phase: 'القرار',
        s6Title: 'التوصيات العملية',
        s6Desc: 'تحويل الرؤى إلى توصيات قابلة للتنفيذ تدعم قرارات أفضل وتحقق تطوراً ملموساً.',
        summaryBadge: 'رؤية شاملة',
        summaryText: 'التمثيل البصري مرحلة ضمن رحلة متكاملة — وتتحقق القيمة الحقيقية للتحليل عندما يقود الدليل الدقيق إلى إجراء عملي واضح.'
      },
      projects: {
        eyebrow: '04 / دراسات الحالة',
        title: 'المشاريع',
        subtitle: 'المشروع المؤكد حالياً إلى جانب قوالب مخصصة بوضوح لمشاريع تحليل البيانات القادمة.',
        p1MediaAria: 'مساحة مخصصة للقطة شاشة لوحة معلومات تحليل المبيعات',
        screenshotPlaceholder: 'مساحة صورة لوحة المعلومات',
        p1ScreenshotNote: 'تُضاف لقطة شاشة التقرير الفعلي عند اكتمال التوثيق',
        p1Status: 'مشروع مؤكد',
        p1Type: 'تحليل بيانات المبيعات',
        p1Title: 'تحليل المبيعات (Sales Analysis)',
        p1Desc: 'مشروع تحليل بيانات عملي يركز على استكشاف وتحليل بيانات المبيعات لفهم أداء الأعمال واستخلاص رؤى مفيدة.',
        labelDataset: 'مجموعة البيانات',
        p1Dataset: 'بيانات واقعية (سيتم توثيق الحجم والنطاق الدقيق لاحقاً)',
        labelProblem: 'مشكلة العمل',
        p1Problem: '[عنصر نائب: سيتم إضافة توصيف مشكلة العمل والأهداف المحددة]',
        labelTools: 'الأدوات والتقنيات',
        p1Tools: '[عنصر نائب: سيتم إدراج الأدوات والتقنيات المؤكدة المستخدمة]',
        labelProcess: 'خطوات التحليل',
        p1Process: '[عنصر نائب: سيتم توثيق مراحل ومنهجية التحليل بالتفصيل]',
        labelInsights: 'أهم الرؤى',
        p1Insights: '[عنصر نائب: سيتم توثيق النتائج التحليلية الفعلية دون أرقام مختلقة]',
        labelRecs: 'التوصيات',
        p1Recs: '[عنصر نائب: سيتم إضافة التوصيات العملية الداعمة للقرار]',
        btnDetails: 'تفاصيل المشروع',
        repoPending: 'مستودع GitHub: قيد الإعداد',
        futureVisual: 'مساحة صورة المشروع',
        placeholderBadge: 'قالب مستقبلي',
        futureType: 'دراسة حالة قادمة',
        p2Title: '[عنوان المشروع — عنصر نائب]',
        p2Desc: '[وصف المشروع — عنصر نائب مخصص لمشروع تحليل بيانات مستقبلي يتضمن سياق العمل وأهداف التحليل.]',
        p3Title: '[عنوان المشروع — عنصر نائب]',
        p3Desc: '[وصف المشروع — عنصر نائب مخصص لدراسة حالة قادمة باستخدام SQL أو Python أو Power BI بعد اكتمالها.]',
        p4Title: '[عنوان المشروع — عنصر نائب]',
        p4Desc: '[وصف المشروع — عنصر نائب جاهز لإضافة مشاريع تحليلية ولوحات معلومات وتقارير أعمال جديدة.]',
        phTools: '[الأدوات المستخدمة — عنصر نائب]',
        phFindings: '[النتائج الرئيسية — عنصر نائب]',
        btnTemplate: 'عرض القالب',
        phRepo: '[رابط GitHub — عنصر نائب]'
      },
      exp: {
        eyebrow: '05 / الخلفية العلمية والتدريبية',
        title: 'التدريب العملي والتعليم الأكاديمي',
        subtitle: 'المسار التدريبي والأكاديمي المعتمد في مجال تحليل البيانات وعلوم الحاسبات.',
        ntiType: 'التدريب العملي',
        ntiStatus: 'مكتمل',
        ntiTitle: 'تدريب تحليل البيانات — NTI',
        ntiOrg: 'المعهد القومي للاتصالات (NTI)',
        ntiDesc: 'إتمام تدريب متخصص في تحليل البيانات يركز على بناء المهارات التحليلية الأساسية والتطبيق العملي.',
        ntiCert: 'الشهادة: لم يتم استلامها بعد',
        uniType: 'التعليم الأكاديمي',
        uniStatus: 'التخرج المتوقع: 2027',
        uniTitle: 'كلية الحاسبات والمعلومات',
        uniOrg: 'جامعة الزقازيق',
        uniDesc: 'دراسة جامعية في الحاسبات والمعلومات مع تركيز مهني نحو تحليل البيانات وحل المشكلات الداعم لاتخاذ القرار.',
        uniLevel: 'المستوى الحالي: الفرقة الثالثة'
      },
      services: {
        eyebrow: '06 / الخدمات المتاحة',
        title: 'الخدمات المهنية',
        subtitle: 'خدمات تحليلية عملية تركز على جودة البيانات، واكتشاف الرؤى، وبناء لوحات المعلومات التفاعلية.',
        s1Title: 'تنظيف البيانات',
        s1Desc: 'تجهيز مجموعات البيانات من خلال اكتشاف التناقضات، ومعالجة القيم المفقودة، ورفع جودة البيانات.',
        s2Title: 'تحليل البيانات',
        s2Desc: 'استكشاف البيانات لتحديد الأنماط والاتجاهات واستخلاص الرؤى ذات القيمة للأعمال.',
        s3Title: 'تطوير لوحات المعلومات التفاعلية',
        s3Desc: 'بناء لوحات معلومات تفاعلية عبر Power BI تعرض مؤشرات الأداء الرئيسية ونتائج الأعمال بوضوح.',
        s4Title: 'التقارير ورؤى الأعمال',
        s4Desc: 'إعداد تقارير منظمة وتوصيات عملية تدعم اتخاذ قرارات مبنية على الأدلة والبيانات.'
      },
      objective: {
        eyebrow: '07 / الطموح والمسار',
        title: 'الهدف المهني',
        statement:
          'يتمثل طموحي على المدى الطويل في بناء مسيرة مهنية ناجحة في مجال تحليل البيانات، وتطوير قدراتي التقنية والتحليلية باستمرار، والوصول إلى موقع مؤثر داخل شركة رائدة. أسعى إلى الإسهام في صناعة قرارات الأعمال الجوهرية من خلال تحويل البيانات المعقدة إلى رؤى واضحة وحلول عملية تحقق قيمة ملموسة.',
        mantra:
          '«لا يقتصر عملي على إنشاء لوحات المعلومات أو تحليل الأرقام؛ بل أحوّل البيانات إلى رؤى تساعد على الفهم واتخاذ القرار وصناعة الأثر.»'
      },
      avail: {
        eyebrow: '08 / الجاهزية المهنية',
        title: 'اللغات والتفرغ للعمل',
        langTitle: 'اللغات',
        arName: 'العربية',
        arContext: 'اللغة الأساسية للتواصل وإعداد التقارير',
        arLevel: 'اللغة الأم',
        enName: 'الإنجليزية',
        enContext: 'المصطلحات التقنية والتحليل وبناء لوحات المعلومات',
        enLevel: 'متوسط',
        workTitle: 'التفرغ وأنماط العمل',
        openBadge: 'متاح للعمل',
        modesLabel: 'تفضيلات العمل',
        modeOnsite: 'حضوري (On-site)',
        modeRemote: 'عن بُعد (Remote)',
        modeHybrid: 'هجين (Hybrid)',
        scopeLabel: 'النطاق الجغرافي',
        scopeVal: 'مقيم في القاهرة، مصر — منفتح على الفرص المحلية والفرص المهنية الدولية.'
      },
      contact: {
        eyebrow: '09 / التواصل',
        title: 'تواصل معي',
        subtitle: 'متاح لفرص العمل في تحليل البيانات، والمشاريع التحليلية، والتعاون المهني.',
        directLabel: 'البريد الإلكتروني المباشر',
        copyBtn: 'نسخ',
        copiedMsg: 'تم نسخ البريد الإلكتروني بنجاح.',
        copyFailMsg: 'تعذر النسخ التلقائي. يرجى نسخ البريد: mohamedsamirq163@gmail.com',
        locLabel: 'الموقع',
        locVal: 'القاهرة، مصر',
        availLabel: 'حالة التفرغ',
        availVal: 'متاح للعمل (حضوري / عن بُعد / هجين / فرص دولية)',
        socialTitle: 'الحسابات والروابط الاجتماعية',
        socialNote: 'تُعرض حالة الحسابات غير المتوفرة بوضوح وشفافية لحين إضافة الروابط الفعلية.',
        socialLinkedin: 'حساب قائم — سيتم إضافة الرابط الفعلي لاحقاً',
        socialGithub: 'لم يتم إنشاء الحساب بعد',
        socialYoutube: 'لم يتم توفير الرابط بعد',
        socialFacebook: 'لم يتم توفير الرابط بعد',
        formName: 'الاسم',
        formNamePh: 'الاسم الكامل',
        formEmail: 'البريد الإلكتروني',
        formEmailPh: 'name@company.com',
        formSubject: 'الموضوع',
        formSubjectPh: 'فرصة عمل، استفسار، أو تعاون مهني',
        formMessage: 'الرسالة',
        formMessagePh: 'اكتب رسالتك هنا...',
        formSubmit: 'تجهيز الرسالة',
        formNote:
          'نموذج واجهة أمامية فقط: يتحقق من صحة البيانات محلياً ويجهز مسودة بريد إلكتروني — لا يوجد خادم خلفي مرتبط للإرسال التلقائي.',
        errName: 'يرجى إدخال الاسم (حرفان على الأقل).',
        errEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
        errSubject: 'يرجى إدخال موضوع الرسالة (3 أحرف على الأقل).',
        errMessage: 'يرجى كتابة رسالة واضحة (10 أحرف على الأقل).',
        statusNotice:
          'تم التحقق من صحة المدخلات بنجاح. نظراً لعدم ربط خادم إرسال خلفي بهذا الموقع الثابت، لم يتم إرسال الرسالة تلقائياً. يمكنك استخدام أحد الخيارين أدناه:',
        openMailApp: 'فتح في تطبيق البريد',
        copyDraftBtn: 'نسخ نص الرسالة',
        draftCopied: 'تم نسخ مسودة الرسالة بنجاح.'
      },
      footer: {
        name: 'محمد سمير سعيد',
        role: 'محلل بيانات · القاهرة، مصر',
        copy: '© 2026 محمد سمير سعيد. جميع الحقوق محفوظة.',
        email: 'البريد الإلكتروني',
        socialPending: 'الروابط الاجتماعية قيد الإضافة',
        backToTop: 'العودة إلى الأعلى ↑'
      },
      modal: {
        closeAria: 'إغلاق تفاصيل المشروع',
        labels: {
          description: 'وصف المشروع',
          problem: 'مشكلة العمل',
          dataset: 'معلومات البيانات',
          tools: 'الأدوات والتقنيات',
          process: 'خطوات التحليل',
          insights: 'أهم الرؤى',
          recommendations: 'التوصيات',
          screenshot: 'لقطة شاشة المشروع / لوحة المعلومات',
          github: 'مستودع GitHub'
        },
        sales: {
          badge: 'مشروع مؤكد',
          badgeClass: 'badge-confirmed',
          title: 'مشروع 01 — تحليل المبيعات (Sales Analysis)',
          description:
            'مشروع تحليل بيانات عملي يركز على استكشاف وتحليل بيانات المبيعات لفهم أداء الأعمال واستخلاص رؤى مفيدة. النوع: تحليل بيانات المبيعات.',
          problem: '[عنصر نائب — سيتم توثيق مشكلة العمل المحددة عند استكمال تفاصيل المشروع.]',
          dataset: 'مجموعة بيانات واقعية (المصدر الدقيق وعدد السجلات والفترة الزمنية غير مؤكدة بعد وستُضاف لاحقاً).',
          tools: '[عنصر نائب — سيتم إدراج الأدوات والتقنيات المؤكدة (مثل SQL أو Python أو Power BI) عند توثيقها.]',
          process: '[عنصر نائب — سيتم توثيق خطوات التنظيف والنمذجة والتحليل الاستكشافي بالتفصيل.]',
          insights: '[عنصر نائب — ستُضاف النتائج المؤكدة هنا فقط دون أي أرقام أو نتائج غير موثقة.]',
          recommendations: '[عنصر نائب — ستُضاف التوصيات العملية المستندة إلى النتائج الفعلية.]',
          screenshot: '[عنصر نائب — أضف صورة لوحة المعلومات أو الرسوم البيانية عند توفرها.]',
          github: '[عنصر نائب — لم يتم إنشاء حساب GitHub بعد؛ سيُضاف رابط المستودع عند النشر.]'
        },
        placeholder: {
          badge: 'قالب مستقبلي — لم يكتمل بعد',
          badgeClass: 'badge-placeholder',
          titlePrefix: 'قالب دراسة حالة قادمة',
          description: '[عنصر نائب لوصف المشروع — استبدله بملخص واضح للمشروع بعد اكتماله.]',
          problem: '[عنصر نائب لمشكلة العمل — حدد السؤال التجاري الذي يعالجه التحليل.]',
          dataset: '[عنصر نائب لبيانات المشروع — صف مصدر البيانات ونطاقها الموثق.]',
          tools: '[عنصر نائب للأدوات المستخدمة — اذكر الأدوات الفعلية مثل SQL أو Python أو Power BI.]',
          process: '[عنصر نائب لخطوات التحليل — لخّص مراحل الاستكشاف والتنظيف والنمذجة والعرض.]',
          insights: '[عنصر نائب للنتائج الرئيسية — وثّق الاكتشافات الفعلية المؤكدة فقط.]',
          recommendations: '[عنصر نائب للتوصيات — اعرض التوصيات العملية القابلة للتنفيذ.]',
          screenshot: '[عنصر نائب لصورة لوحة المعلومات — أرفق صورة التقرير التفاعلي.]',
          github: '[عنصر نائب لمستودع GitHub — أضف رابط المستودع بعد إنشائه.]'
        }
      }
    }
  };

  /* ---------------------------------------------------------
     STATE & ELEMENT REFERENCES
     --------------------------------------------------------- */
  let currentLang = 'en';
  let currentTheme = 'dark';
  let activeProjectKey = null;
  let lastModalTrigger = null;

  const root = document.documentElement;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const metaDesc = document.querySelector('meta[name="description"]');

  const themeToggleBtn = document.getElementById('theme-toggle');
  const langToggleBtn = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-label');
  const mobileToggleBtn = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyFeedback = document.getElementById('copy-feedback');

  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  const modalBackdrop = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalBadge = document.getElementById('modal-badge');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');

  /* ---------------------------------------------------------
     SAFE STORAGE HELPERS
     --------------------------------------------------------- */
  function readStorage(key, fallback) {
    try {
      const value = window.localStorage.getItem(key);
      return value || fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      // Ignore storage access errors in restricted contexts
    }
  }

  function getNestedValue(obj, path) {
    return path.split('.').reduce(function (acc, part) {
      return acc && typeof acc === 'object' ? acc[part] : undefined;
    }, obj);
  }

  /* ---------------------------------------------------------
     THEME MANAGEMENT (DEFAULT: DARK)
     --------------------------------------------------------- */
  function applyTheme(theme) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    root.setAttribute('data-theme', currentTheme);
    writeStorage(STORAGE_KEYS.theme, currentTheme);

    if (themeMeta) {
      themeMeta.setAttribute('content', currentTheme === 'light' ? '#f8fafc' : '#071122');
    }

    if (themeToggleBtn) {
      const dict = TRANSLATIONS[currentLang].a11y;
      const isLight = currentTheme === 'light';
      themeToggleBtn.setAttribute('aria-pressed', String(isLight));
      themeToggleBtn.setAttribute('aria-label', isLight ? dict.themeToDark : dict.themeToLight);
    }
  }

  /* ---------------------------------------------------------
     BILINGUAL ENGINE (EN / AR + LTR / RTL)
     --------------------------------------------------------- */
  function applyLanguage(lang) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    const dict = TRANSLATIONS[currentLang];

    root.setAttribute('lang', currentLang);
    root.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
    writeStorage(STORAGE_KEYS.lang, currentLang);

    document.title = dict.meta.title;
    if (metaDesc) {
      metaDesc.setAttribute('content', dict.meta.description);
    }

    // Update text content bindings
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      const value = getNestedValue(dict, key);
      if (typeof value === 'string') {
        el.textContent = value;
      }
    });

    // Update placeholder bindings
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-placeholder');
      const value = getNestedValue(dict, key);
      if (typeof value === 'string') {
        el.setAttribute('placeholder', value);
      }
    });

    // Update aria-label bindings
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-aria');
      const value = getNestedValue(dict, key);
      if (typeof value === 'string') {
        el.setAttribute('aria-label', value);
      }
    });

    // Update toggle controls
    if (langLabel) {
      langLabel.textContent = currentLang === 'ar' ? 'EN' : 'AR';
    }
    if (langToggleBtn) {
      langToggleBtn.setAttribute('aria-label', dict.a11y.langToggle);
    }
    if (modalCloseBtn) {
      modalCloseBtn.setAttribute('aria-label', dict.modal.closeAria);
    }
    if (mobileToggleBtn) {
      const isExpanded = mobileToggleBtn.getAttribute('aria-expanded') === 'true';
      mobileToggleBtn.setAttribute('aria-label', isExpanded ? dict.a11y.menuClose : dict.a11y.menuOpen);
    }

    // Re-sync theme aria-label in new language
    applyTheme(currentTheme);

    // Clear transient feedback or error messages on language switch
    if (copyFeedback) {
      copyFeedback.textContent = '';
    }
    clearFormErrors();
    if (formStatus && !formStatus.hidden) {
      formStatus.hidden = true;
      formStatus.textContent = '';
    }

    // Re-render modal content if currently open
    if (activeProjectKey && modalBackdrop && !modalBackdrop.hidden) {
      renderProjectModal(activeProjectKey);
    }
  }

  /* ---------------------------------------------------------
     MOBILE MENU DRAWER
     --------------------------------------------------------- */
  function setMobileMenu(open) {
    if (!mobileToggleBtn || !mobileDrawer) return;
    const dict = TRANSLATIONS[currentLang].a11y;
    mobileToggleBtn.setAttribute('aria-expanded', String(open));
    mobileToggleBtn.setAttribute('aria-label', open ? dict.menuClose : dict.menuOpen);
    mobileDrawer.hidden = !open;
  }

  /* ---------------------------------------------------------
     ACTIVE NAV INDICATOR (SCROLL SPY)
     --------------------------------------------------------- */
  function initScrollSpy() {
    const sections = Array.from(document.querySelectorAll('main > section[id]'));
    const navLinks = Array.from(document.querySelectorAll('.nav-link, .mobile-nav-link'));
    if (!sections.length || !navLinks.length) return;

    function setActiveLink(sectionId) {
      navLinks.forEach(function (link) {
        const isMatch = link.getAttribute('data-section') === sectionId;
        link.classList.toggle('active', isMatch);
        if (isMatch) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    // Mapping for objective & availability sections so closest nav stays intuitive
    const sectionAliases = {
      objective: 'services',
      availability: 'contact'
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute('id');
              setActiveLink(sectionAliases[id] || id);
            }
          });
        },
        {
          rootMargin: '-32% 0px -55% 0px',
          threshold: 0
        }
      );

      sections.forEach(function (sec) {
        observer.observe(sec);
      });
    }

    // Ensure Contact highlights cleanly at page bottom
    window.addEventListener(
      'scroll',
      function () {
        const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
        if (nearBottom) {
          setActiveLink('contact');
        }
      },
      { passive: true }
    );
  }

  /* ---------------------------------------------------------
     SCROLL REVEAL ANIMATIONS
     --------------------------------------------------------- */
  function initRevealAnimations() {
    const revealEls = Array.from(document.querySelectorAll('.reveal'));
    if (!revealEls.length) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -24px 0px'
      }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------------------------------------------------------
     PROJECT DETAILS MODAL
     --------------------------------------------------------- */
  function renderProjectModal(projectKey) {
    if (!modalBackdrop || !modalBadge || !modalTitle || !modalBody) return;
    const modalDict = TRANSLATIONS[currentLang].modal;
    const labels = modalDict.labels;

    let data;
    if (projectKey === 'sales') {
      data = modalDict.sales;
    } else {
      const slotNumber = projectKey.replace('placeholder-', '0');
      data = {
        badge: modalDict.placeholder.badge,
        badgeClass: modalDict.placeholder.badgeClass,
        title: modalDict.placeholder.titlePrefix + ' (' + slotNumber + ')',
        description: modalDict.placeholder.description,
        problem: modalDict.placeholder.problem,
        dataset: modalDict.placeholder.dataset,
        tools: modalDict.placeholder.tools,
        process: modalDict.placeholder.process,
        insights: modalDict.placeholder.insights,
        recommendations: modalDict.placeholder.recommendations,
        screenshot: modalDict.placeholder.screenshot,
        github: modalDict.placeholder.github
      };
    }

    modalBadge.className = 'project-badge ' + data.badgeClass;
    modalBadge.textContent = data.badge;
    modalTitle.textContent = data.title;

    modalBody.textContent = '';

    const sections = [
      { label: labels.description, value: data.description },
      { label: labels.problem, value: data.problem },
      { label: labels.dataset, value: data.dataset },
      { label: labels.tools, value: data.tools },
      { label: labels.process, value: data.process },
      { label: labels.insights, value: data.insights },
      { label: labels.recommendations, value: data.recommendations },
      { label: labels.screenshot, value: data.screenshot },
      { label: labels.github, value: data.github }
    ];

    sections.forEach(function (item) {
      const box = document.createElement('div');
      box.className = 'modal-section';

      const heading = document.createElement('h4');
      heading.textContent = item.label;

      const body = document.createElement('p');
      body.textContent = item.value;

      box.appendChild(heading);
      box.appendChild(body);
      modalBody.appendChild(box);
    });
  }

  function openProjectModal(projectKey, triggerEl) {
    activeProjectKey = projectKey;
    lastModalTrigger = triggerEl || null;
    renderProjectModal(projectKey);
    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) {
      modalCloseBtn.focus();
    }
  }

  function closeProjectModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
    activeProjectKey = null;
    if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
      lastModalTrigger.focus();
    }
  }

  /* ---------------------------------------------------------
     CLIPBOARD UTILITY
     --------------------------------------------------------- */
  function copyText(text, onSuccess, onError) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(onSuccess, function () {
        fallbackCopy(text, onSuccess, onError);
      });
      return;
    }
    fallbackCopy(text, onSuccess, onError);
  }

  function fallbackCopy(text, onSuccess, onError) {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (copied) {
        onSuccess();
      } else {
        onError();
      }
    } catch (_) {
      onError();
    }
  }

  /* ---------------------------------------------------------
     CONTACT FORM VALIDATION & HONEST DRAFT BUILDER
     --------------------------------------------------------- */
  function clearFormErrors() {
    if (!contactForm) return;
    ['name', 'email', 'subject', 'message'].forEach(function (field) {
      const input = document.getElementById('contact-' + field);
      const err = document.getElementById('error-' + field);
      if (input) input.removeAttribute('aria-invalid');
      if (err) err.textContent = '';
    });
  }

  function validateContactForm() {
    const dict = TRANSLATIONS[currentLang].contact;
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');

    const values = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      subject: subjectInput.value.trim(),
      message: messageInput.value.trim()
    };

    clearFormErrors();

    let isValid = true;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (values.name.length < 2) {
      nameInput.setAttribute('aria-invalid', 'true');
      document.getElementById('error-name').textContent = dict.errName;
      isValid = false;
    }

    if (!emailPattern.test(values.email)) {
      emailInput.setAttribute('aria-invalid', 'true');
      document.getElementById('error-email').textContent = dict.errEmail;
      isValid = false;
    }

    if (values.subject.length < 3) {
      subjectInput.setAttribute('aria-invalid', 'true');
      document.getElementById('error-subject').textContent = dict.errSubject;
      isValid = false;
    }

    if (values.message.length < 10) {
      messageInput.setAttribute('aria-invalid', 'true');
      document.getElementById('error-message').textContent = dict.errMessage;
      isValid = false;
    }

    return { isValid: isValid, values: values };
  }

  function showHonestDraftOptions(values) {
    if (!formStatus) return;
    const dict = TRANSLATIONS[currentLang].contact;
    const targetEmail = 'mohamedsamirq163@gmail.com';
    const bodyText =
      'Name: ' +
      values.name +
      '\nEmail: ' +
      values.email +
      '\n\nMessage:\n' +
      values.message;

    const mailtoHref =
      'mailto:' +
      targetEmail +
      '?subject=' +
      encodeURIComponent(values.subject) +
      '&body=' +
      encodeURIComponent(bodyText);

    formStatus.textContent = '';

    const notice = document.createElement('p');
    notice.textContent = dict.statusNotice;

    const actions = document.createElement('div');
    actions.className = 'form-status-actions';

    const mailLink = document.createElement('a');
    mailLink.href = mailtoHref;
    mailLink.className = 'btn btn-primary btn-sm';
    mailLink.textContent = dict.openMailApp;

    const copyDraftBtn = document.createElement('button');
    copyDraftBtn.type = 'button';
    copyDraftBtn.className = 'btn btn-secondary btn-sm';
    copyDraftBtn.textContent = dict.copyDraftBtn;

    const copyDraftFeedback = document.createElement('span');
    copyDraftFeedback.className = 'copy-feedback';

    copyDraftBtn.addEventListener('click', function () {
      const fullDraft = 'To: ' + targetEmail + '\nSubject: ' + values.subject + '\n\n' + bodyText;
      copyText(
        fullDraft,
        function () {
          copyDraftFeedback.textContent = dict.draftCopied;
        },
        function () {
          copyDraftFeedback.textContent = targetEmail;
        }
      );
    });

    actions.appendChild(mailLink);
    actions.appendChild(copyDraftBtn);
    formStatus.appendChild(notice);
    formStatus.appendChild(actions);
    formStatus.appendChild(copyDraftFeedback);
    formStatus.hidden = false;
  }

  /* ---------------------------------------------------------
     EVENT LISTENERS & INITIALIZATION
     --------------------------------------------------------- */
  function init() {
    // Initialize saved preferences (default: dark theme, English)
    const savedTheme = readStorage(STORAGE_KEYS.theme, 'dark');
    const savedLang = readStorage(STORAGE_KEYS.lang, 'en');
    applyTheme(savedTheme);
    applyLanguage(savedLang);

    // Theme toggle
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', function () {
        applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
      });
    }

    // Language toggle
    if (langToggleBtn) {
      langToggleBtn.addEventListener('click', function () {
        applyLanguage(currentLang === 'en' ? 'ar' : 'en');
      });
    }

    // Mobile drawer controls
    if (mobileToggleBtn && mobileDrawer) {
      mobileToggleBtn.addEventListener('click', function () {
        const isOpen = mobileToggleBtn.getAttribute('aria-expanded') === 'true';
        setMobileMenu(!isOpen);
      });

      mobileDrawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          setMobileMenu(false);
        });
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth >= 1024) {
          setMobileMenu(false);
        }
      });
    }

    // Project Details modal triggers
    document.querySelectorAll('.open-project-modal').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const key = btn.getAttribute('data-project');
        if (key) {
          openProjectModal(key, btn);
        }
      });
    });

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeProjectModal);
    }

    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', function (event) {
        if (event.target === modalBackdrop) {
          closeProjectModal();
        }
      });
    }

    // Global Escape key handler for modal and mobile drawer
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        if (modalBackdrop && !modalBackdrop.hidden) {
          closeProjectModal();
        } else if (mobileToggleBtn && mobileToggleBtn.getAttribute('aria-expanded') === 'true') {
          setMobileMenu(false);
          mobileToggleBtn.focus();
        }
      }
    });

    // Copy email action
    if (copyEmailBtn && copyFeedback) {
      copyEmailBtn.addEventListener('click', function () {
        const email = copyEmailBtn.getAttribute('data-email') || 'mohamedsamirq163@gmail.com';
        const dict = TRANSLATIONS[currentLang].contact;
        copyText(
          email,
          function () {
            copyFeedback.textContent = dict.copiedMsg;
          },
          function () {
            copyFeedback.textContent = dict.copyFailMsg;
          }
        );
      });
    }

    // Contact form validation + honest preview
    if (contactForm) {
      contactForm.addEventListener('submit', function (event) {
        event.preventDefault();
        if (formStatus) {
          formStatus.hidden = true;
        }
        const result = validateContactForm();
        if (result.isValid) {
          showHonestDraftOptions(result.values);
        } else {
          const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
          if (firstInvalid) firstInvalid.focus();
        }
      });
    }

    initScrollSpy();
    initRevealAnimations();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
