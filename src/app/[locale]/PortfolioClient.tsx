"use client";

import { useState } from "react";

const content = {
  en: {
    nav: ["About", "Projects", "Services", "Skills", "Achievements", "Resume", "Contact"],
    talk: "LET'S TALK",
    availability: "PERSONAL PORTFOLIO / 2026",
    hello: "HELLO, WORLD. I'M",
    role: "AI Engineer",
    field: "Machine Learning",
    heroDescription:
      "I explore the intersection of artificial intelligence, machine learning and software engineering to build intelligent solutions and turn ambitious ideas into reality.",
    discover: "DISCOVER MORE",
    getInTouch: "GET IN TOUCH",
    focus: "MY FOCUS",
    technology: "AI & TECHNOLOGY",
    neural: "NEURAL SYSTEM",
    system: "SYSTEM STATUS",
    active: "ACTIVE",
    scroll: "SCROLL TO EXPLORE",
    heroMetrics: [
      { value: "03", label: "ENGINEERING PROJECTS" },
      { value: "01", label: "COMPLETED PROJECT" },
      { value: "+5.36%", label: "RANKING IMPROVEMENT" },
    ],
    heroSpecialties: ["AI SYSTEMS", "MACHINE LEARNING", "SOFTWARE ENGINEERING"],
    aboutLabel: "01 / ABOUT ME",
    who: "WHO I AM",
    beyond: "BEYOND THE CODE",
    engineering: "Engineering",
    intelligence: "Intelligence.",
    about1:
      "I'm Mohammadreza Mirshekar, a Computer Engineering graduate from Islamic Azad University, Zahedan Branch, focused on Python programming, Machine Learning and Artificial Intelligence. I began my focused journey in AI in 2024 through a hands-on, project-based program at the Zahedan Science and Technology Park. Since then, I have continued learning, researching and building practical software projects.",
    about2:
      "Alongside my technical work, I enjoy teaching and sharing knowledge. I have one year of Python teaching experience, including private tutoring and delivering a complete beginner-level Python course at FanCode, the Zahedan Science and Technology Park, where learners completed a final project. I also hold Python and Machine Learning certificates from Iran University of Science and Technology. I currently work remotely as a freelancer, helping learners and clients with Python education, Python development and Machine Learning projects. My long-term goals are to build an independent technology business and pursue international opportunities with leading technology companies.",
    expertise: "EXPLORE MY EXPERTISE",
    aboutHighlights: [
      { label: "CORE FOCUS", value: "Python · Machine Learning · AI", number: "01" },
      { label: "WORKING STYLE", value: "Research · Build · Teach", number: "02" },
      { label: "WORK MODE", value: "Freelance · Remote", number: "03" },
    ],
    aboutDetailsLabel: "EDUCATION & EXPERIENCE",
    aboutDetails: [
      { label: "EDUCATION", value: "B.Sc. in Computer Engineering · Islamic Azad University, Zahedan Branch", number: "01" },
      { label: "CERTIFICATES", value: "Python Programming & Machine Learning · Iran University of Science and Technology", number: "02" },
      { label: "AI TRAINING", value: "Project-based Artificial Intelligence program · Zahedan Science and Technology Park · 2024", number: "03" },
      { label: "TEACHING", value: "Private Python tutoring and beginner Python course delivery at FanCode, including a final project", number: "04" },
    ],
    projectLabel: "SELECTED ENGINEERING WORK",
    projectTitle: "Projects &",
    projectHighlight: "Experiments.",
    projectStatus: "PROJECT STATUS",
    technologiesLabel: "TECHNOLOGIES",
    inDevelopment: "IN DEVELOPMENT",
    completed: "COMPLETED",
    projects: [
      {
        number: "01",
        title: "OPENMIND AI",
        category: "AUTONOMOUS AI AGENTS",
        status: "IN DEVELOPMENT",
        detail:
          "An AI agent platform built around intelligent task analysis, conversational memory and controlled action execution. Designed with safety checks and approval workflows.",
        technologies: [
          "Python",
          "AI Agents",
          "Conversation Memory",
          "API",
          "Safety Workflows",
        ],
      },
      {
        number: "02",
        title: "GOLDMIND AI",
        category: "FINANCIAL MACHINE LEARNING",
        status: "IN DEVELOPMENT",
        detail:
          "An intelligent gold market analysis system using machine learning, multi-timeframe analysis and risk management. MT5 and Nobitex integrations are under development; live trading remains disabled.",
        technologies: [
          "Python",
          "Machine Learning",
          "MetaTrader 5",
          "Nobitex API",
          "Risk Management",
        ],
      },
      {
        number: "03",
        title: "SEARCHRANKING AI",
        category: "INFORMATION RETRIEVAL",
        status: "COMPLETED",
        detail:
          "A learning-to-rank project using LightGBM LambdaMART on the MQ2008 dataset, improving NDCG@10 from 0.7700 to 0.8113 compared with the baseline.",
        technologies: [
          "Python",
          "LightGBM",
          "LambdaMART",
          "MQ2008",
          "Learning to Rank",
        ],
        featuredResult: true,
      },
    ],
    resultValue: "+5.36%",
    resultDescription: "NDCG@10 improvement",
    principles: [
      {
        title: "INTELLIGENCE",
        detail: "Building smarter AI-driven systems",
      },
      {
        title: "INNOVATION",
        detail: "Exploring ideas through experimentation",
      },
      {
        title: "ENGINEERING",
        detail: "Turning concepts into working software",
      },
    ],
    servicesLabel: "03 / SERVICES",
    servicesTitle: "How I Can",
    servicesHighlight: "Help You.",
    servicesIntro:
      "Practical programming, machine learning and AI services tailored to your goals — from learning and guidance to custom project development.",
    serviceAction: "DISCUSS THIS SERVICE",
    services: [
      {
        number: "01",
        symbol: "PY",
        category: "LEARN",
        title: "Private Python Tutoring",
        description:
          "One-to-one, project-oriented Python lessons, from programming fundamentals to practical problem solving and building useful applications.",
        tags: ["Python Fundamentals", "OOP", "Practical Projects"],
      },
      {
        number: "02",
        symbol: "DEV",
        category: "DEVELOP",
        title: "Python Project Development",
        description:
          "Custom Python scripts and applications for automation, data processing, API integration and workflow improvement.",
        tags: ["Automation", "API Integration", "Data Processing"],
      },
      {
        number: "03",
        symbol: "ML",
        category: "LEARN",
        title: "Machine Learning Tutoring",
        description:
          "Structured, hands-on learning in machine learning concepts, data preparation, model training, evaluation and practical workflows.",
        tags: ["Scikit-learn", "Model Evaluation", "Feature Engineering"],
      },
      {
        number: "04",
        symbol: "AI",
        category: "DEVELOP",
        title: "Machine Learning Projects",
        description:
          "Development of data-driven solutions, predictive models and classification, regression or ranking systems for real-world problems.",
        tags: ["Predictive Models", "Classification", "Learning to Rank"],
      },
      {
        number: "05",
        symbol: "DL",
        category: "BUILD",
        title: "Deep Learning & AI Solutions",
        description:
          "Exploration and development of intelligent solutions using neural networks, deep learning techniques and applied AI workflows.",
        tags: ["Neural Networks", "Deep Learning", "Applied AI"],
      },
      {
        number: "06",
        symbol: "AG",
        category: "AUTOMATE",
        title: "AI Agents & Automation",
        description:
          "Design of AI-powered assistants and connected workflows that combine language models, APIs, memory and controlled tool execution.",
        tags: ["AI Agents", "API Workflows", "Task Automation"],
      },
    ],
    achievementsLabel: "04 / SELECTED RESULTS",
    achievementsTitle: "Results That",
    achievementsHighlight: "Speak.",
    achievementsIntro: "A concise view of measurable outcomes from completed work and the engineering projects in progress.",
    achievements: [
      { number: "01", value: "0.7700 → 0.8113", label: "NDCG@10 SCORE", detail: "SearchRanking AI · MQ2008 benchmark" },
      { number: "02", value: "+5.36%", label: "RANKING IMPROVEMENT", detail: "Measured against the baseline model" },
      { number: "03", value: "03", label: "ENGINEERING PROJECTS", detail: "AI agents · Financial ML · Learning to Rank" },
      { number: "04", value: "01 / 03", label: "COMPLETED PROJECTS", detail: "SearchRanking AI" },
    ],
    skillsLabel: "05 / EXPERTISE",
    stack: "MY TECHNOLOGY STACK",
    technologies: "Technologies I",
    workWith: "Work With.",
    skillsIntro: "A focused toolkit for building intelligent products, from model development to production-minded software.",
    skillGroups: [
      { number: "01", symbol: "ML", title: "AI & MACHINE LEARNING", description: "Learning systems, predictive models and applied intelligence.", items: ["Python", "Machine Learning", "Artificial Intelligence"] },
      { number: "02", symbol: "DL", title: "DEEP LEARNING & DATA", description: "Working with data, model concepts and analytical workflows.", items: ["Deep Learning", "Data Science", "SQL"] },
      { number: "03", symbol: "AI", title: "AI AGENTS & AUTOMATION", description: "Building assistants and connected, tool-using workflows.", items: ["AI Agents", "Conversation Memory", "API Integration"] },
      { number: "04", symbol: "DEV", title: "SOFTWARE ENGINEERING", description: "Creating modern interfaces and maintainable applications.", items: ["TypeScript", "React", "Next.js"] },
    ],
    resumeLabel: "06 / PROFESSIONAL PROFILE",
    resumeTitle: "The Engineer Behind",
    resumeHighlight: "The Projects.",
    resumeIntro: "A concise professional snapshot of my current focus, engineering approach and selected work.",
    resumeItems: [
      { number: "01", title: "AI & MACHINE LEARNING", detail: "Applied machine learning, intelligent systems and model-driven problem solving." },
      { number: "02", title: "AI AGENTS & AUTOMATION", detail: "Agent workflows, conversational memory, API integrations and controlled execution." },
      { number: "03", title: "SOFTWARE ENGINEERING", detail: "Python-based systems and modern web technologies with an emphasis on maintainability." },
    ],
    resumeNote: "A downloadable CV can be added here when the final PDF is ready.",
    requestResume: "REQUEST MY CV",
    contactLabel: "07 / CONTACT",
    connect: "LET'S CONNECT",
    idea: "HAVE AN IDEA?",
    build: "Let's Build",
    something: "Something Intelligent.",
    contactDescription:
      "Interested in artificial intelligence, machine learning or innovative technology? Let's connect and create something meaningful.",
    footer: "BACK TO TOP",
  },

  fa: {
    nav: ["درباره من", "پروژه‌ها", "خدمات", "مهارت‌ها", "دستاوردها", "رزومه", "ارتباط"],
    talk: "گفتگو کنیم",
    availability: "وب‌سایت شخصی / ۲۰۲۶",
    hello: "سلام، من هستم",
    role: "مهندس هوش مصنوعی",
    field: "یادگیری ماشین",
    heroDescription:
      "در نقطه تلاقی هوش مصنوعی، یادگیری ماشین و مهندسی نرم‌افزار فعالیت می‌کنم تا راهکارهای هوشمند بسازم و ایده‌های بزرگ را به واقعیت تبدیل کنم.",
    discover: "بیشتر بدانید",
    getInTouch: "ارتباط با من",
    focus: "حوزه فعالیت",
    technology: "هوش مصنوعی و فناوری",
    neural: "سیستم عصبی",
    system: "وضعیت سیستم",
    active: "فعال",
    scroll: "برای مشاهده اسکرول کنید",
    heroMetrics: [
      { value: "۰۳", label: "پروژه مهندسی" },
      { value: "۰۱", label: "پروژه تکمیل‌شده" },
      { value: "۵٫۳۶٪+", label: "بهبود رتبه‌بندی" },
    ],
    heroSpecialties: ["سیستم‌های هوشمند", "یادگیری ماشین", "مهندسی نرم‌افزار"],
    aboutLabel: "۰۱ / درباره من",
    who: "من چه کسی هستم؟",
    beyond: "فراتر از کدنویسی",
    engineering: "مهندسی",
    intelligence: "هوشمندی.",
    about1:
      "من محمدرضا میرشکار هستم؛ دانش‌آموخته مهندسی کامپیوتر از دانشگاه آزاد اسلامی واحد زاهدان و فعال در حوزه برنامه‌نویسی پایتون، یادگیری ماشین و هوش مصنوعی. مسیر تخصصی من در هوش مصنوعی از سال ۱۴۰۳ و با شرکت در یک دوره جامع و پروژه‌محور در پارک علم و فناوری زاهدان آغاز شد. از آن زمان تاکنون، یادگیری مستمر، پژوهش و اجرای پروژه‌های عملی را در مسیر حرفه‌ای خود دنبال کرده‌ام.",
    about2:
      "در کنار فعالیت‌های فنی، به آموزش و انتقال دانش علاقه‌مندم. یک سال تجربه تدریس پایتون دارم که شامل تدریس خصوصی و برگزاری دوره کامل پایتون مقدماتی در مجموعه فن‌کد پارک علم و فناوری زاهدان، همراه با اجرای پروژه نهایی توسط فراگیران است. همچنین گواهینامه‌های پایتون و یادگیری ماشین را از دانشگاه علم و صنعت ایران دریافت کرده‌ام. در حال حاضر به‌صورت فریلنسری و ریموت فعالیت می‌کنم و در زمینه آموزش پایتون، توسعه پروژه‌های پایتون و پیاده‌سازی پروژه‌های یادگیری ماشین خدمات ارائه می‌دهم. هدف بلندمدتم راه‌اندازی کسب‌وکار مستقل در حوزه فناوری و دستیابی به فرصت‌های همکاری بین‌المللی با شرکت‌های پیشرو فناوری است.",
    expertise: "مهارت‌های تخصصی من",
    aboutHighlights: [
      { label: "تمرکز اصلی", value: "پایتون · یادگیری ماشین · هوش مصنوعی", number: "۰۱" },
      { label: "روش فعالیت", value: "پژوهش · توسعه · آموزش", number: "۰۲" },
      { label: "نحوه همکاری", value: "فریلنسری · ریموت", number: "۰۳" },
    ],
    aboutDetailsLabel: "تحصیلات و تجربه حرفه‌ای",
    aboutDetails: [
      { label: "تحصیلات دانشگاهی", value: "کارشناسی مهندسی کامپیوتر · دانشگاه آزاد اسلامی واحد زاهدان", number: "۰۱" },
      { label: "گواهینامه‌ها", value: "برنامه‌نویسی پایتون و یادگیری ماشین · دانشگاه علم و صنعت ایران", number: "۰۲" },
      { label: "آموزش هوش مصنوعی", value: "دوره پروژه‌محور هوش مصنوعی · پارک علم و فناوری زاهدان · ۱۴۰۳", number: "۰۳" },
      { label: "تجربه تدریس", value: "تدریس خصوصی پایتون و برگزاری دوره کامل پایتون مقدماتی در فن‌کد، همراه با پروژه نهایی", number: "۰۴" },
    ],
    projectLabel: "منتخب پروژه‌های مهندسی",
    projectTitle: "پروژه‌ها و",
    projectHighlight: "آزمایش‌ها.",
    projectStatus: "وضعیت پروژه",
    technologiesLabel: "فناوری‌های استفاده‌شده",
    inDevelopment: "در حال توسعه",
    completed: "تکمیل‌شده",
    projects: [
      {
        number: "۰۱",
        title: "OPENMIND AI",
        category: "عامل‌های هوشمند خودمختار",
        status: "در حال توسعه",
        detail:
          "یک پلتفرم مبتنی بر عامل‌های هوش مصنوعی با قابلیت تحلیل درخواست‌ها، حافظه مکالمه و اجرای کنترل‌شده اقدامات. این سیستم با سازوکارهای ایمنی و گردش‌کار تأیید اقدامات طراحی شده است.",
        technologies: [
          "Python",
          "AI Agents",
          "Conversation Memory",
          "API",
          "Safety Workflows",
        ],
      },
      {
        number: "۰۲",
        title: "GOLDMIND AI",
        category: "یادگیری ماشین در بازارهای مالی",
        status: "در حال توسعه",
        detail:
          "سیستم هوشمند تحلیل بازار طلا با استفاده از یادگیری ماشین، تحلیل چندبازه‌ای و مدیریت ریسک. یکپارچه‌سازی با MT5 و Nobitex در حال توسعه است و اجرای معاملات واقعی همچنان غیرفعال است.",
        technologies: [
          "Python",
          "Machine Learning",
          "MetaTrader 5",
          "Nobitex API",
          "Risk Management",
        ],
      },
      {
        number: "۰۳",
        title: "SEARCHRANKING AI",
        category: "بازیابی و رتبه‌بندی اطلاعات",
        status: "تکمیل‌شده",
        detail:
          "پروژه رتبه‌بندی نتایج جستجو با الگوریتم LightGBM LambdaMART روی دیتاست MQ2008 که معیار NDCG@10 را نسبت به خط مبنا از ۰٫۷۷۰۰ به ۰٫۸۱۱۳ بهبود داده است.",
        technologies: [
          "Python",
          "LightGBM",
          "LambdaMART",
          "MQ2008",
          "Learning to Rank",
        ],
        featuredResult: true,
      },
    ],
    resultValue: "۵٫۳۶٪+",
    resultDescription: "بهبود معیار NDCG@10",
    principles: [
      {
        title: "هوشمندی",
        detail: "ساخت سیستم‌های هوشمند مبتنی بر هوش مصنوعی",
      },
      {
        title: "نوآوری",
        detail: "کشف ایده‌ها از طریق آزمایش و تجربه",
      },
      {
        title: "مهندسی",
        detail: "تبدیل مفاهیم به نرم‌افزارهای کاربردی",
      },
    ],
    servicesLabel: "۰۳ / خدمات تخصصی",
    servicesTitle: "چطور می‌توانم",
    servicesHighlight: "کمکتان کنم؟",
    servicesIntro:
      "خدمات کاربردی در برنامه‌نویسی، یادگیری ماشین و هوش مصنوعی؛ از آموزش و راهنمایی تا طراحی و توسعه پروژه‌های اختصاصی.",
    serviceAction: "درخواست همکاری",
    services: [
      {
        number: "۰۱",
        symbol: "PY",
        category: "آموزش",
        title: "تدریس خصوصی پایتون",
        description:
          "آموزش خصوصی و پروژه‌محور پایتون از مبانی برنامه‌نویسی تا حل مسائل کاربردی و ساخت برنامه‌های مفید.",
        tags: ["مبانی پایتون", "برنامه‌نویسی شی‌گرا", "پروژه‌های عملی"],
      },
      {
        number: "۰۲",
        symbol: "DEV",
        category: "توسعه",
        title: "انجام پروژه‌های پایتون",
        description:
          "طراحی و توسعه اسکریپت‌ها و ابزارهای اختصاصی پایتون برای اتوماسیون، پردازش داده، اتصال API و بهبود فرایندها.",
        tags: ["اتوماسیون", "اتصال API", "پردازش داده"],
      },
      {
        number: "۰۳",
        symbol: "ML",
        category: "آموزش",
        title: "آموزش یادگیری ماشین",
        description:
          "آموزش ساختارمند و عملی مفاهیم یادگیری ماشین، آماده‌سازی داده، آموزش مدل، ارزیابی و پیاده‌سازی گردش‌کارهای کاربردی.",
        tags: ["Scikit-learn", "ارزیابی مدل", "مهندسی ویژگی"],
      },
      {
        number: "۰۴",
        symbol: "AI",
        category: "توسعه",
        title: "انجام پروژه‌های یادگیری ماشین",
        description:
          "توسعه راهکارهای داده‌محور، مدل‌های پیش‌بینی و سیستم‌های طبقه‌بندی، رگرسیون یا رتبه‌بندی برای مسائل واقعی.",
        tags: ["مدل‌های پیش‌بینی", "طبقه‌بندی", "رتبه‌بندی یادگیری"],
      },
      {
        number: "۰۵",
        symbol: "DL",
        category: "طراحی و توسعه",
        title: "پروژه‌های یادگیری عمیق و هوش مصنوعی",
        description:
          "بررسی و توسعه راهکارهای هوشمند با استفاده از شبکه‌های عصبی، روش‌های یادگیری عمیق و گردش‌کارهای کاربردی هوش مصنوعی.",
        tags: ["شبکه‌های عصبی", "یادگیری عمیق", "هوش مصنوعی کاربردی"],
      },
      {
        number: "۰۶",
        symbol: "AG",
        category: "هوشمندسازی",
        title: "طراحی عامل‌های هوشمند و اتوماسیون",
        description:
          "طراحی دستیارهای مبتنی بر هوش مصنوعی و گردش‌کارهای متصل به مدل‌های زبانی، API، حافظه و اجرای کنترل‌شده ابزارها.",
        tags: ["AI Agents", "گردش‌کار API", "اتوماسیون وظایف"],
      },
    ],
    achievementsLabel: "۰۴ / نتایج منتخب",
    achievementsTitle: "نتایجی که",
    achievementsHighlight: "حرف می‌زنند.",
    achievementsIntro: "نگاهی کوتاه به نتایج قابل‌اندازه‌گیری پروژه تکمیل‌شده و فعالیت‌های مهندسی در حال توسعه.",
    achievements: [
      { number: "۰۱", value: "۰٫۷۷۰۰ ← ۰٫۸۱۱۳", label: "معیار NDCG@10", detail: "پروژه SearchRanking AI · دیتاست MQ2008" },
      { number: "۰۲", value: "۵٫۳۶٪+", label: "بهبود رتبه‌بندی", detail: "در مقایسه با مدل مبنا" },
      { number: "۰۳", value: "۰۳", label: "پروژه مهندسی", detail: "عامل‌های هوشمند · یادگیری ماشین مالی · رتبه‌بندی" },
      { number: "۰۴", value: "۰۱ از ۰۳", label: "پروژه تکمیل‌شده", detail: "SearchRanking AI" },
    ],
    skillsLabel: "۰۵ / تخصص",
    stack: "فناوری‌های مورد استفاده",
    technologies: "فناوری‌هایی که",
    workWith: "با آن‌ها کار می‌کنم.",
    skillsIntro: "مجموعه‌ای از فناوری‌ها و مهارت‌ها برای ساخت محصولات هوشمند؛ از توسعه مدل تا پیاده‌سازی نرم‌افزار.",
    skillGroups: [
      { number: "۰۱", symbol: "ML", title: "هوش مصنوعی و یادگیری ماشین", description: "مدل‌های یادگیری، پیش‌بینی و راهکارهای هوشمند کاربردی.", items: ["Python", "Machine Learning", "Artificial Intelligence"] },
      { number: "۰۲", symbol: "DL", title: "یادگیری عمیق و داده", description: "کار با داده، مفاهیم مدل‌سازی و فرایندهای تحلیلی.", items: ["Deep Learning", "Data Science", "SQL"] },
      { number: "۰۳", symbol: "AI", title: "عامل‌های هوشمند و اتوماسیون", description: "توسعه دستیارها و گردش‌کارهای متصل به ابزارها.", items: ["AI Agents", "Conversation Memory", "API Integration"] },
      { number: "۰۴", symbol: "DEV", title: "مهندسی نرم‌افزار", description: "ساخت رابط‌های مدرن و اپلیکیشن‌های قابل نگهداری.", items: ["TypeScript", "React", "Next.js"] },
    ],
    resumeLabel: "۰۶ / نمایه حرفه‌ای",
    resumeTitle: "مهندسی پشت",
    resumeHighlight: "پروژه‌ها.",
    resumeIntro: "مروری کوتاه بر حوزه تمرکز، رویکرد مهندسی و پروژه‌های منتخب من.",
    resumeItems: [
      { number: "۰۱", title: "هوش مصنوعی و یادگیری ماشین", detail: "یادگیری ماشین کاربردی، سیستم‌های هوشمند و حل مسئله مبتنی بر مدل." },
      { number: "۰۲", title: "عامل‌های هوشمند و اتوماسیون", detail: "گردش‌کار عامل‌ها، حافظه مکالمه، اتصال API و اجرای کنترل‌شده اقدامات." },
      { number: "۰۳", title: "مهندسی نرم‌افزار", detail: "سیستم‌های مبتنی بر پایتون و فناوری‌های مدرن وب با تمرکز بر نگهداشت‌پذیری." },
    ],
    resumeNote: "پس از آماده شدن نسخه نهایی PDF رزومه، فایل قابل دانلود در این بخش قرار می‌گیرد.",
    requestResume: "درخواست دریافت رزومه",
    contactLabel: "۰۷ / ارتباط",
    connect: "در ارتباط باشیم",
    idea: "ایده‌ای در ذهن دارید؟",
    build: "بیایید بسازیم",
    something: "چیزی هوشمندانه.",
    contactDescription:
      "به هوش مصنوعی، یادگیری ماشین یا فناوری‌های نوآورانه علاقه‌مند هستید؟ بیایید در ارتباط باشیم و ایده‌های ارزشمند خلق کنیم.",
    footer: "بازگشت به بالا",
  },
};

export default function PortfolioClient({
  initialLanguage,
}: {
  initialLanguage: "en" | "fa";
}) {
  const language = initialLanguage;
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const t = content[language];
  const isPersian = language === "fa";

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const changeLanguage = () => {
    const nextLanguage = isPersian ? "en" : "fa";
    window.location.href = `/${nextLanguage}`;
  };

  const principles = [
    { number: "01", ...t.principles[0] },
    { number: "02", ...t.principles[1] },
    { number: "03", ...t.principles[2] },
  ];

  return (
    <main
      lang={language}
      dir={isPersian ? "rtl" : "ltr"}
      className={isPersian ? "persian-page" : "english-page"}
    >
      {/* NAVIGATION */}

      <nav className="navbar" aria-label={isPersian ? "منوی اصلی" : "Main navigation"}>
        <a
          href="#home"
          className="brand"
          onClick={closeMenu}
          aria-label="Mohammadreza Mirshekar home"
        >
          MR<span>.</span>
        </a>

        <div
          id="mobile-navigation"
          className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}
        >
          <a href="#about" onClick={closeMenu}>
            {t.nav[0]}
          </a>

          <a href="#projects" onClick={closeMenu}>
            {t.nav[1]}
          </a>

          <a href="#services" onClick={closeMenu}>
            {t.nav[2]}
          </a>

          <a href="#skills" onClick={closeMenu}>
            {t.nav[3]}
          </a>

          <a href="#achievements" onClick={closeMenu}>
            {t.nav[4]}
          </a>

          <a href="#resume" onClick={closeMenu}>
            {t.nav[5]}
          </a>

          <a href="#contact" onClick={closeMenu}>
            {t.nav[6]}
          </a>
        </div>

        <div className="nav-actions">
          <button
            type="button"
            onClick={changeLanguage}
            className="language-toggle"
            aria-label={
              isPersian
                ? "Switch to English"
                : "تغییر زبان به فارسی"
            }
          >
            {isPersian ? "EN" : "FA"}
          </button>

          <a
            href="#contact"
            className="nav-cta"
            onClick={closeMenu}
          >
            {t.talk}
            <span>↗</span>
          </a>
        </div>

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? "menu-toggle-open" : ""}`}
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={
            menuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* HERO */}

      <section className="hero" id="home">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />

        <div className="hero-content">
          <div className="availability">
            <span className="status-dot" />
            {t.availability}
          </div>

          <p className="hero-kicker">
            {isPersian ? "ساخت راهکارهای هوشمند برای مسائل واقعی" : "ENGINEERING INTELLIGENCE FOR REAL-WORLD PROBLEMS"}
          </p>

          <p className="eyebrow">{t.hello}</p>

          <h1>
            Mohammadreza
            <br />
            <span>Mirshekar</span>
          </h1>

          <h2>
            {t.role}
            <span className="separator">/</span>
            {t.field}
          </h2>

          <p className="hero-description">
            {t.heroDescription}
          </p>

          <div className="hero-actions">
            <a href="#about" className="primary-button">
              {t.discover}
              <span>↗</span>
            </a>

            <a href="#contact" className="secondary-button">
              {t.getInTouch}
            </a>
          </div>

          <div className="hero-social">
            <span>{t.focus}</span>
            <span className="social-divider" />
            <span>{t.technology}</span>
          </div>

          <div className="hero-specialties" aria-label="Areas of expertise">
            {t.heroSpecialties.map((specialty) => (
              <span className="hero-specialty" key={specialty}>
                <span className="hero-specialty-mark" />
                {specialty}
              </span>
            ))}
          </div>

          <div className="hero-metrics" aria-label="Selected project results">
            {t.heroMetrics.map((metric) => (
              <div className="hero-metric" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* AI VISUAL */}

        <div className="hero-visual" aria-hidden="true">
          <div className="visual-caption caption-top">
            <span>{t.neural}</span>
            <span>01 / 03</span>
          </div>

          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />

          <div className="orbit-particle particle-one" />
          <div className="orbit-particle particle-two" />
          <div className="orbit-particle particle-three" />

          <div className="core">
            <div className="core-inner">
              <strong>MR</strong>
              <small>AI</small>
            </div>
          </div>

          <div className="visual-caption caption-bottom">
            <span>{t.system}</span>
            <span className="system-active">{t.active}</span>
          </div>
        </div>

        <div className="hero-bottom">
          <span>{t.scroll}</span>
          <span className="scroll-line" />
          <span>01 — 03</span>
        </div>
      </section>

      {/* ABOUT */}

      <section className="about section" id="about">
        <div className="section-label">
          <span>{t.aboutLabel}</span>
          <span>{t.who}</span>
        </div>

        <div className="about-grid">
          <div>
            <p className="eyebrow">{t.beyond}</p>

            <h2 className="section-title">
              {t.engineering}
              <br />
              <span>{t.intelligence}</span>
            </h2>
          </div>

          <div className="about-text">
            <p>{t.about1}</p>
            <p>{t.about2}</p>

            <a href="#skills" className="text-link">
              {t.expertise}
              <span>↗</span>
            </a>
          </div>
        </div>

        <div className="about-highlights">
          {t.aboutHighlights.map((item) => (
            <article className="about-highlight" key={item.number}>
              <div className="about-highlight-top">
                <span>{item.number}</span>
                <span className="about-highlight-line" />
              </div>
              <p>{item.label}</p>
              <h3>{item.value}</h3>
            </article>
          ))}
        </div>

        <div className="about-details-heading">
          <p className="eyebrow">{t.aboutDetailsLabel}</p>
        </div>

        <div className="about-highlights">
          {t.aboutDetails.map((item) => (
            <article className="about-highlight" key={`detail-${item.number}`}>
              <div className="about-highlight-top">
                <span>{item.number}</span>
                <span className="about-highlight-line" />
              </div>
              <p>{item.label}</p>
              <h3>{item.value}</h3>
            </article>
          ))}
        </div>

        {/* PROJECTS */}

        <div className="projects-heading" id="projects">
          <p className="eyebrow">{t.projectLabel}</p>

          <h2 className="section-title">
            {t.projectTitle}
            <span> {t.projectHighlight}</span>
          </h2>
        </div>

        <div className="principles-grid projects-grid">
          {t.projects.map((project) => (
            <article
              className={`principle-card project-card ${
                project.featuredResult ? "project-card-featured" : ""
              }`}
              key={project.number}
            >
              <div className="project-topline">
                <span className="project-number">
                  {project.number}
                </span>

                <span
                  className={`project-status ${
                    project.status === t.completed
                      ? "project-status-completed"
                      : "project-status-development"
                  }`}
                >
                  <span className="project-status-dot" />
                  {project.status}
                </span>
              </div>

              <p className="project-category">
                {project.category}
              </p>

              <h3>{project.title}</h3>

              <p className="project-detail">
                {project.detail}
              </p>

              {project.featuredResult && (
                <div className="project-result">
                  <strong>{t.resultValue}</strong>
                  <span>{t.resultDescription}</span>
                </div>
              )}

              <div className="project-technologies">
                <span className="project-tech-label">
                  {t.technologiesLabel}
                </span>

                <div className="project-tech-list">
                  {project.technologies.map((technology) => (
                    <span
                      className="project-tech"
                      key={technology}
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* PRINCIPLES */}

        <div className="principles-grid">
          {principles.map((item) => (
            <div className="principle-card" key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}

      <section className="services section" id="services">
        <div className="section-label">
          <span>{t.servicesLabel}</span>
          <span>{isPersian ? "آموزش، توسعه و همکاری" : "LEARNING, DEVELOPMENT & COLLABORATION"}</span>
        </div>

        <div className="achievements-heading services-heading">
          <h2 className="section-title">
            {t.servicesTitle}
            <span> {t.servicesHighlight}</span>
          </h2>
          <p>{t.servicesIntro}</p>
        </div>

        <div className="skill-groups-grid services-grid">
          {t.services.map((service, index) => (
            <article className="skill-group-card service-card" key={service.number}>
              <div className="skill-group-top">
                <span className="skill-group-number">
                  {service.number} / 06 · {service.category}
                </span>
                <span className="skill-group-symbol">{service.symbol}</span>
              </div>

              <h3>{service.title}</h3>
              <p className="skill-group-description">{service.description}</p>

              <div className="skill-group-tags">
                {service.tags.map((tag) => (
                  <span className="skill-group-tag" key={tag}>{tag}</span>
                ))}
              </div>

              <a
                className="text-link service-link"
                href="#inquiry"
                onClick={() => setSelectedService(String(index))}
              >
                {t.serviceAction}
                <span>↗</span>
              </a>
              <span className="skill-group-accent" aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      {/* ACHIEVEMENTS */}

      <section className="achievements section" id="achievements">
        <div className="section-label">
          <span>{t.achievementsLabel}</span>
          <span>{isPersian ? "خروجی‌های قابل‌اندازه‌گیری" : "MEASURABLE OUTCOMES"}</span>
        </div>

        <div className="achievements-heading">
          <h2 className="section-title">
            {t.achievementsTitle}
            <span> {t.achievementsHighlight}</span>
          </h2>
          <p>{t.achievementsIntro}</p>
        </div>

        <div className="achievements-grid">
          {t.achievements.map((item) => (
            <article className="achievement-card" key={item.number}>
              <div className="achievement-card-top">
                <span>{item.number}</span>
                <span className="achievement-mark" aria-hidden="true">↗</span>
              </div>
              <strong className="achievement-value">{item.value}</strong>
              <h3>{item.label}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* SKILLS */}

      <section className="skills section" id="skills">
        <div className="section-label">
          <span>{t.skillsLabel}</span>
          <span>{t.stack}</span>
        </div>

        <h2 className="section-title">
          {t.technologies}
          <span> {t.workWith}</span>
        </h2>

        <p className="skills-intro">{t.skillsIntro}</p>

        <div className="skill-groups-grid">
          {t.skillGroups.map((group) => (
            <article className="skill-group-card" key={group.number}>
              <div className="skill-group-top">
                <span className="skill-group-number">{group.number} / 04</span>
                <span className="skill-group-symbol">{group.symbol}</span>
              </div>

              <h3>{group.title}</h3>
              <p className="skill-group-description">{group.description}</p>

              <div className="skill-group-tags">
                {group.items.map((item) => (
                  <span className="skill-group-tag" key={item}>{item}</span>
                ))}
              </div>
              <span className="skill-group-accent" aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      {/* RESUME / PROFESSIONAL PROFILE */}

      <section className="resume section" id="resume">
        <div className="section-label">
          <span>{t.resumeLabel}</span>
          <span>{isPersian ? "نمای کلی تخصص" : "PROFESSIONAL SNAPSHOT"}</span>
        </div>

        <div className="resume-heading">
          <h2 className="section-title">
            {t.resumeTitle}
            <span> {t.resumeHighlight}</span>
          </h2>
          <p>{t.resumeIntro}</p>
        </div>

        <div className="resume-grid">
          {t.resumeItems.map((item) => (
            <article className="resume-card" key={item.number}>
              <span className="resume-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>

        <div className="resume-bottom">
          <p>{t.resumeNote}</p>
          <a className="secondary-button" href="mailto:mamad.mirshekar3567@gmail.com?subject=CV%20Request">
            {t.requestResume}<span>↗</span>
          </a>
        </div>
      </section>

      {/* CONTACT */}

      <section className="contact section" id="contact">
        <div className="section-label">
          <span>{t.contactLabel}</span>
          <span>{t.connect}</span>
        </div>

        <p className="eyebrow">{t.idea}</p>

        <h2 className="contact-title">
          {t.build}
          <br />
          <span>{t.something}</span>
        </h2>

        <p className="contact-description">
          {t.contactDescription}
        </p>

        <div className="inquiry-panel" id="inquiry">
          <div className="inquiry-heading">
            <span className="inquiry-kicker">
              {isPersian ? "شروع یک همکاری" : "START A CONVERSATION"}
            </span>
            <h3>{isPersian ? "درباره ایده‌ات صحبت کنیم" : "Tell Me About Your Project"}</h3>
            <p>
              {isPersian
                ? "فرم زیر را تکمیل کن تا جزئیات درخواستت را بررسی کنم و برای ادامه با تو در ارتباط باشم."
                : "Share a few details about what you need. I’ll review your inquiry and get back to you."}
            </p>
          </div>

          <form
            className="inquiry-form"
            action="https://formspree.io/f/xzegyrzd"
            method="POST"
          >
            <input
              type="hidden"
              name="_subject"
              value={isPersian ? "درخواست همکاری از وب‌سایت" : "New portfolio inquiry"}
            />
            <div className="inquiry-honeypot" aria-hidden="true">
              <label htmlFor="inquiry-website">Leave this field empty</label>
              <input id="inquiry-website" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="inquiry-fields">
              <label className="inquiry-field">
                <span>{isPersian ? "نام و نام خانوادگی" : "Your Name"}</span>
                <input
                  type="text"
                  name="name"
                  placeholder={isPersian ? "نام شما" : "Full name"}
                  autoComplete="name"
                  required
                />
              </label>

              <label className="inquiry-field">
                <span>{isPersian ? "ایمیل" : "Email Address"}</span>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </label>

              <label className="inquiry-field">
                <span>{isPersian ? "نوع درخواست" : "What Do You Need?"}</span>
                <select
                  name="service"
                  value={selectedService}
                  onChange={(event) => setSelectedService(event.target.value)}
                  required
                >
                  <option value="" disabled>
                    {isPersian ? "یک خدمت را انتخاب کنید" : "Select a service"}
                  </option>
                  {t.services.map((service, index) => (
                    <option key={index} value={String(index)}>{service.title}</option>
                  ))}
                  <option value="other">{isPersian ? "سایر موارد" : "Something else"}</option>
                </select>
              </label>

              <label className="inquiry-field">
                <span>{isPersian ? "بودجه تقریبی (اختیاری)" : "Estimated Budget (Optional)"}</span>
                <select name="budget" defaultValue="">
                  <option value="">{isPersian ? "ترجیح می‌دهم بعداً صحبت کنیم" : "Prefer to discuss"}</option>
                  <option value="under-100">{isPersian ? "کمتر از ۱۰۰ دلار" : "Under $100"}</option>
                  <option value="100-500">$100 – $500</option>
                  <option value="500-1000">$500 – $1,000</option>
                  <option value="1000-plus">{isPersian ? "بیشتر از ۱۰۰۰ دلار" : "$1,000+"}</option>
                </select>
              </label>

              <label className="inquiry-field inquiry-field-full">
                <span>{isPersian ? "توضیحات درخواست" : "Project Details"}</span>
                <textarea
                  name="message"
                  rows={5}
                  placeholder={isPersian ? "کمی درباره هدف، نیازها و زمان‌بندی موردنظرتان توضیح دهید..." : "Tell me about your goals, requirements and expected timeline..."}
                  required
                />
              </label>
            </div>

            <button className="primary-button inquiry-submit" type="submit">
              {isPersian ? "ارسال درخواست" : "Send Inquiry"}
              <span>↗</span>
            </button>
            <p className="inquiry-privacy">
              {isPersian
                ? "اطلاعات شما فقط برای بررسی و پاسخ به همین درخواست استفاده می‌شود."
                : "Your details will only be used to review and respond to this inquiry."}
            </p>
          </form>
        </div>

        <a href="mailto:mamad.mirshekar3567@gmail.com" className="contact-direct-email">
          {isPersian ? "یا مستقیماً ایمیل بزنید" : "Or contact me directly by email"}
        </a>

        <div className="contact-socials" aria-label="Social media links">
          <a className="contact-social-link" href="https://www.instagram.com/mamareza.ai/" target="_blank" rel="noopener noreferrer">
            <span className="contact-social-label">INSTAGRAM 01</span>
            <strong>@mamareza.ai</strong>
            <span className="contact-social-arrow">↗</span>
          </a>
          <a className="contact-social-link" href="https://www.instagram.com/mhmmdrza.ml/" target="_blank" rel="noopener noreferrer">
            <span className="contact-social-label">INSTAGRAM 02</span>
            <strong>@mhmmdrza.ml</strong>
            <span className="contact-social-arrow">↗</span>
          </a>
          <a className="contact-social-link" href="https://t.me/mhmmdrza_ml" target="_blank" rel="noopener noreferrer">
            <span className="contact-social-label">TELEGRAM</span>
            <strong>@mhmmdrza_ml</strong>
            <span className="contact-social-arrow">↗</span>
          </a>
          <a className="contact-social-link" href="https://github.com/mohammadrezamirshekar" target="_blank" rel="noopener noreferrer">
            <span className="contact-social-label">GITHUB</span>
            <strong>mohammadrezamirshekar</strong>
            <span className="contact-social-arrow">↗</span>
          </a>
          <a className="contact-social-link" href="https://www.linkedin.com/in/mohammadreza-mirshekar-7a4068324/" target="_blank" rel="noopener noreferrer">
            <span className="contact-social-label">LINKEDIN</span>
            <strong>Mohammadreza Mirshekar</strong>
            <span className="contact-social-arrow">↗</span>
          </a>
          <a className="contact-social-link contact-email-link" href="mailto:mamad.mirshekar3567@gmail.com">
            <span className="contact-social-label">EMAIL</span>
            <strong>mamad.mirshekar3567@gmail.com</strong>
            <span className="contact-social-arrow">↗</span>
          </a>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <a href="#home" className="brand">
          MR<span>.</span>
        </a>

        <p>© 2026 Mohammadreza Mirshekar</p>

        <a href="#home" className="back-top">
          {t.footer} ↑
        </a>
      </footer>
    </main>
  );
}
