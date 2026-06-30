export type Language = "en" | "th";

export const translations = {
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      badge: "Available for new opportunities",
      title1: "Frontend Developer",
      title2: "& Software Developer",
      subtitle:
        "Building scalable web and mobile applications with modern technologies. Specializing in React, React Native, Next.js, and TypeScript.",
      viewProjects: "View Projects",
      downloadResume: "Download Resume",
    },
    about: {
      label: "About Me",
      heading1: "Crafting digital experiences",
      heading2: "with precision and passion.",
      p1: "I'm a 25-year-old Frontend Developer with a Bachelor of Engineering in Digital Engineering from SIIT, Thammasat University. With 3 years of professional experience, I specialize in building modern web and mobile applications.",
      p2: "My passion lies in Frontend Developering and product development — creating elegant solutions to complex problems. I thrive in collaborative environments where I can contribute to both technical architecture and user experience.",
      p3: "I believe great software is built at the intersection of solid engineering principles and a deep understanding of user needs.",
      stats: {
        experience: "Experience",
        experienceValue: "3+ Years",
        degree: "Degree",
        degreeValue: "Digital E.",
        university: "University",
        universityValue: "SIIT, TU",
        focus: "Focus",
        focusValue: "Frontend",
      },
    },
    experience: {
      label: "Experience",
      heading1: "Professional journey",
      heading2: "and key contributions.",
      items: [
        {
          role: "Frontend Developer",
          company: "Infuse Company Limited",
          period: "May 2023 – May 2026",
          highlights: [
            "Built and shipped Farmfeed — agricultural management platform with React Native mobile app, web dashboard, and admin system serving real-world farming operations",
            "Developed Farmfeed IoT and Farmfeed Durian — real-time sensor dashboard and mobile farm cycle app using React Native, React, and TypeScript",
            "Worked closely with business analysts and stakeholders to define requirements and deliver solutions on schedule",
            "Participated in system analysis and software architecture discussions",
          ],
        },
        {
          role: "Freelance Frontend Developer",
          company: "Self-employed",
          period: "2024 – Present",
          highlights: [
            "Built CMS systems for content management and administration workflows using Next.js and TypeScript",
            "Developed landing pages with modern, conversion-focused UI using React and TailwindCSS",
          ],
        },
        {
          role: "IT Intern",
          company: "Scan Inter Public Company Limited",
          period: "June 2022 – July 2022",
          highlights: [
            "Built internal automation tools using Microsoft Power Apps and Power Automate, streamlining business processes and reducing manual workflows for internal teams",
          ],
        },
      ],
    },
    skills: {
      label: "Skills",
      heading1: "Technologies & tools",
      heading2: "I work with daily.",
    },
    projects: {
      label: "Projects",
      heading1: "Featured work",
      heading2: "and production systems.",
      items: {
        farmfeed:
          "Agricultural management platform helping farmers manage operations and workflows efficiently across web and mobile.",
        durian:
          "Dedicated mobile app for tracking durian farm cycles, harvest planning, and field operations.",
        iot: "IoT monitoring platform displaying real-time sensor data and operational metrics for farm automation.",
        traffic:
          "Smart city traffic management platform for monitoring and controlling urban traffic systems.",
      },
      features: {
        "Mobile Application": "Mobile Application",
        "Web Application": "Web Application",
        Dashboard: "Dashboard",
        "Admin System": "Admin System",
        "Farm Management": "Farm Management",
        "Growth Tracking": "Growth Tracking",
        "Harvest Planning": "Harvest Planning",
        "Real-time Monitoring": "Real-time Monitoring",
        "Device Management": "Device Management",
        "Traffic Dashboard": "Traffic Dashboard",
        "Control Board": "Control Board",
        "Signal Monitoring": "Signal Monitoring",
        "Logging System": "Logging System",
      } as Record<string, string>,
    },
    achievements: {
      label: "Achievements",
      heading1: "Impact & numbers",
      heading2: "that tell the story.",
      stats: {
        experience: "Years Experience",
        systems: "Production Systems",
        platforms: "Platforms (Web + Mobile)",
        projects: "IoT & CMS Projects",
      },
    },
    contact: {
      label: "Contact",
      heading1: "Let's work together",
      heading2: "on your next project.",
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "your@email.com",
      message: "Message",
      messagePlaceholder: "Tell me about your project...",
      send: "Send Message",
      sending: "Sending...",
      successToast: "Message sent! I'll get back to you soon.",
      errorToast: "Couldn't send your message. Please try again.",
      intro:
        "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out through any of these channels.",
    },
    footer: {
      rights: "Petchpram Sangbumrung © 2026",
    },
  },
  th: {
    nav: {
      about: "เกี่ยวกับ",
      experience: "ประสบการณ์",
      skills: "ทักษะ",
      projects: "ผลงาน",
      contact: "ติดต่อ",
    },
    hero: {
      badge: "พร้อมรับโอกาสใหม่",
      title1: "Frontend Developer",
      title2: "& Software Developer",
      subtitle:
        "สร้างเว็บและแอปพลิเคชันมือถือที่ขยายขนาดได้ด้วยเทคโนโลยีสมัยใหม่ เชี่ยวชาญ React, React Native, Next.js และ TypeScript",
      viewProjects: "ดูผลงาน",
      downloadResume: "ดาวน์โหลดเรซูเม่",
    },
    about: {
      label: "เกี่ยวกับฉัน",
      heading1: "สร้างสรรค์ประสบการณ์ดิจิทัล",
      heading2: "ด้วยความใส่ใจและความหลงใหล",
      p1: "ผมเป็น Frontend Developer อายุ 25 ปี จบการศึกษาวิศวกรรมศาสตรบัณฑิต สาขาวิศวกรรมดิจิทัล จาก SIIT มหาวิทยาลัยธรรมศาสตร์ ด้วยประสบการณ์ทำงาน 3 ปี ผมเชี่ยวชาญการสร้างเว็บและแอปพลิเคชันมือถือสมัยใหม่",
      p2: "ความหลงใหลของผมอยู่ที่งานวิศวกรรมซอฟต์แวร์และการพัฒนาผลิตภัณฑ์ — สร้างโซลูชันที่สวยงามเพื่อแก้ปัญหาที่ซับซ้อน ผมทำงานได้ดีในสภาพแวดล้อมที่ร่วมมือกัน ทั้งด้านสถาปัตยกรรมเชิงเทคนิคและประสบการณ์ผู้ใช้",
      p3: "ผมเชื่อว่าซอฟต์แวร์ที่ยอดเยี่ยมเกิดจากจุดบรรจบของหลักวิศวกรรมที่แข็งแกร่งและความเข้าใจอย่างลึกซึ้งในความต้องการของผู้ใช้",
      stats: {
        experience: "ประสบการณ์",
        experienceValue: "3+ ปี",
        degree: "วุฒิการศึกษา",
        degreeValue: "วิศวกรรมดิจิทัล",
        university: "มหาวิทยาลัย",
        universityValue: "SIIT, มธ.",
        focus: "ความเชี่ยวชาญ",
        focusValue: "Frontend",
      },
    },
    experience: {
      label: "ประสบการณ์",
      heading1: "เส้นทางการทำงาน",
      heading2: "และผลงานสำคัญ",
      items: [
        {
          role: "Frontend Developer",
          company: "บริษัท Infuse จำกัด",
          period: "พ.ค. 2023 – พ.ค. 2026",
          highlights: [
            "พัฒนาและส่งมอบ Farmfeed — แพลตฟอร์มจัดการการเกษตร พร้อมแอปมือถือ React Native, แดชบอร์ดเว็บ และระบบแอดมิน ที่ใช้งานจริงในงานเกษตร",
            "พัฒนา Farmfeed IoT และ Farmfeed Durian — แดชบอร์ดเซ็นเซอร์แบบเรียลไทม์ และแอปจัดการรอบการเพาะปลูก ด้วย React Native, React และ TypeScript",
            "ทำงานใกล้ชิดกับ Business Analyst และผู้มีส่วนได้ส่วนเสีย เพื่อกำหนดความต้องการและส่งมอบงานตามกำหนดเวลา",
            "มีส่วนร่วมในการวิเคราะห์ระบบและการออกแบบสถาปัตยกรรมซอฟต์แวร์",
          ],
        },
        {
          role: "Freelance Frontend Developer",
          company: "อาชีพอิสระ",
          period: "2024 – ปัจจุบัน",
          highlights: [
            "สร้างระบบ CMS สำหรับจัดการเนื้อหาและงานแอดมิน ด้วย Next.js และ TypeScript",
            "พัฒนาแลนดิ้งเพจด้วยดีไซน์ทันสมัยที่เน้นการเปลี่ยนผู้เข้าชมเป็นลูกค้า ด้วย React และ TailwindCSS",
          ],
        },
        {
          role: "นักศึกษาฝึกงาน IT",
          company: "บริษัท สแกน อินเตอร์ จำกัด (มหาชน)",
          period: "มิ.ย. 2022 – ก.ค. 2022",
          highlights: [
            "สร้างเครื่องมืออัตโนมัติภายในองค์กรด้วย Microsoft Power Apps และ Power Automate ช่วยลดขั้นตอนการทำงานด้วยมือของทีมภายใน",
          ],
        },
      ],
    },
    skills: {
      label: "ทักษะ",
      heading1: "เทคโนโลยีและเครื่องมือ",
      heading2: "ที่ใช้งานเป็นประจำ",
    },
    projects: {
      label: "ผลงาน",
      heading1: "ผลงานเด่น",
      heading2: "และระบบที่ใช้งานจริง",
      items: {
        farmfeed:
          "แพลตฟอร์มจัดการการเกษตรที่ช่วยให้เกษตรกรจัดการการดำเนินงานและขั้นตอนต่างๆ ได้อย่างมีประสิทธิภาพ ทั้งบนเว็บและมือถือ",
        durian:
          "แอปมือถือเฉพาะทางสำหรับติดตามรอบการปลูกทุเรียน การวางแผนเก็บเกี่ยว และการจัดการแปลง",
        iot: "แพลตฟอร์มมอนิเตอร์ IoT แสดงข้อมูลเซ็นเซอร์แบบเรียลไทม์และเมตริกการทำงานสำหรับระบบเกษตรอัตโนมัติ",
        traffic:
          "แพลตฟอร์มจัดการจราจรเมืองอัจฉริยะ สำหรับติดตามและควบคุมระบบจราจรในเมือง",
      },
      features: {
        "Mobile Application": "แอปพลิเคชันมือถือ",
        "Web Application": "เว็บแอปพลิเคชัน",
        Dashboard: "แดชบอร์ด",
        "Admin System": "ระบบแอดมิน",
        "Farm Management": "จัดการฟาร์ม",
        "Growth Tracking": "ติดตามการเจริญเติบโต",
        "Harvest Planning": "วางแผนเก็บเกี่ยว",
        "Real-time Monitoring": "มอนิเตอร์เรียลไทม์",
        "Device Management": "จัดการอุปกรณ์",
        "Traffic Dashboard": "แดชบอร์ดจราจร",
        "Control Board": "บอร์ดควบคุม",
        "Signal Monitoring": "มอนิเตอร์สัญญาณไฟ",
        "Logging System": "ระบบบันทึกข้อมูล",
      } as Record<string, string>,
    },
    achievements: {
      label: "ความสำเร็จ",
      heading1: "ผลกระทบและตัวเลข",
      heading2: "ที่บอกเล่าเรื่องราว",
      stats: {
        experience: "ปีประสบการณ์",
        systems: "ระบบที่ใช้งานจริง",
        platforms: "แพลตฟอร์ม (เว็บ + มือถือ)",
        projects: "โปรเจกต์ IoT และ CMS",
      },
    },
    contact: {
      label: "ติดต่อ",
      heading1: "มาร่วมงานกัน",
      heading2: "ในโปรเจกต์ถัดไปของคุณ",
      name: "ชื่อ",
      namePlaceholder: "ชื่อของคุณ",
      email: "อีเมล",
      emailPlaceholder: "your@email.com",
      message: "ข้อความ",
      messagePlaceholder: "เล่าเกี่ยวกับโปรเจกต์ของคุณ...",
      send: "ส่งข้อความ",
      sending: "กำลังส่ง...",
      successToast: "ส่งข้อความแล้ว! เดี๋ยวผมติดต่อกลับนะครับ",
      errorToast: "ส่งข้อความไม่สำเร็จ กรุณาลองใหม่อีกครั้ง",
      intro:
        "ผมยินดีพูดคุยเกี่ยวกับโปรเจกต์ใหม่ ไอเดียสร้างสรรค์ หรือโอกาสที่จะได้เป็นส่วนหนึ่งของวิสัยทัศน์ของคุณ ติดต่อผมได้ทุกช่องทางเหล่านี้",
    },
    footer: {
      rights: "Petchpram Sangbumrung © 2026",
    },
  },
};

export type TranslationKeys = typeof translations.en;
