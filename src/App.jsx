import { useEffect, useRef, useState } from 'react'
import './App.css'

const CONTACT_EMAIL = 'yomchala1@gmail.com'
const BASE_URL = import.meta.env.BASE_URL
const SUPPORTED_LANGUAGES = ['en', 'om', 'am']

const getInitialLanguage = () => {
  try {
    const saved = localStorage.getItem('yc-language')
    return SUPPORTED_LANGUAGES.includes(saved) ? saved : 'en'
  } catch {
    return 'en'
  }
}

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem('yc-theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // ignore storage errors
  }
  return 'dark'
}

/* Inline SVG Icons */
const Icon = ({ children, size = 18, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    {children}
  </svg>
)

const SunIcon = () => (
  <Icon size={17}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </Icon>
)

const MoonIcon = () => (
  <Icon size={16}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </Icon>
)

const ChevronDownIcon = () => (
  <Icon size={15} className="lang-chevron">
    <path d="m6 9 6 6 6-6" />
  </Icon>
)

const MenuIcon = () => (
  <Icon size={19}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Icon>
)

const CloseIcon = () => (
  <Icon size={19}>
    <path d="M18 6 6 18M6 6l12 12" />
  </Icon>
)

const CodeIcon = () => (
  <Icon size={20}>
    <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
  </Icon>
)

const PaletteIcon = () => (
  <Icon size={20}>
    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
    <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
    <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
  </Icon>
)

const DatabaseIcon = () => (
  <Icon size={20}>
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5v14a9 9 0 0 0 18 0V5" />
    <path d="M3 12a9 9 0 0 0 18 0" />
  </Icon>
)

const NetworkIcon = () => (
  <Icon size={19}>
    <rect x="9" y="2" width="6" height="6" rx="1.5" />
    <rect x="2" y="16" width="6" height="6" rx="1.5" />
    <rect x="16" y="16" width="6" height="6" rx="1.5" />
    <path d="M12 8v4M5 16v-2a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2" />
  </Icon>
)

const AwardIcon = () => (
  <Icon size={20}>
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </Icon>
)

const GlobeIcon = () => (
  <Icon size={20}>
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </Icon>
)

const LayersIcon = () => (
  <Icon size={20}>
    <path d="m12 2 9 5-9 5-9-5 9-5z" />
    <path d="m3 12 9 5 9-5" />
    <path d="m3 17 9 5 9-5" />
  </Icon>
)

const GradCapIcon = () => (
  <Icon size={22}>
    <path d="M22 10 12 5 2 10l10 5 10-5z" />
    <path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
  </Icon>
)

const MailIcon = () => (
  <Icon size={16}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </Icon>
)

const CopyIcon = () => (
  <Icon size={16}>
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </Icon>
)

const CheckIcon = () => (
  <Icon size={15}>
    <path d="m20 6-11 11-5-5" />
  </Icon>
)

const ExpandIcon = () => (
  <Icon size={14}>
    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
  </Icon>
)

const PhoneIcon = () => (
  <Icon size={15}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
  </Icon>
)

const MapPinIcon = () => (
  <Icon size={15}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </Icon>
)

const ArrowUpIcon = () => (
  <Icon size={18}>
    <path d="m18 15-6-6-6 6" />
  </Icon>
)

const ChatIcon = () => (
  <Icon size={19}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </Icon>
)

const SendIcon = () => (
  <Icon size={16}>
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </Icon>
)

const GithubIcon = () => (
  <Icon size={16}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </Icon>
)

const LinkedinIcon = () => (
  <Icon size={16}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </Icon>
)

const TelegramIcon = () => (
  <Icon size={16}>
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </Icon>
)

const FacebookIcon = () => (
  <Icon size={16}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </Icon>
)

/* Project Preview Images */
const ProjectPreview = ({ project, caption }) => {
  if (project.category === 'fullstack') {
    return (
      <div className="project-preview preview-buli">
        <img
          className="preview-emblem"
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
        />
        <span className="preview-buli-caption">{caption}</span>
      </div>
    )
  }

  if (project.key === 'portfolio') {
    return (
      <div className="project-preview preview-portfolio">
        <div className="preview-portfolio-card">
          <div className="preview-mini-avatar">
            <img src={project.image} alt="Yomif Chala" loading="lazy" decoding="async" />
          </div>
          <div className="preview-mini-meta">
            <strong>
              Yomif<span>.</span>
            </strong>
            <span>React · Vite · EN / OM / AM</span>
          </div>
        </div>
      </div>
    )
  }

  if (project.category === 'web') {
    return (
      <div className="project-preview preview-apple-site">
        <div className="apple-mock-window">
          <div className="apple-mock-nav" aria-hidden="true">
            <span className="apple-dot" />
            <span>Mac</span>
            <span>iPad</span>
            <span>iPhone</span>
            <span>Watch</span>
            <span>TV</span>
          </div>
          <div className="apple-mock-hero">
            <div className="apple-mock-copy" aria-hidden="true">
              <small>16-inch model</small>
              <strong>MacBook Pro</strong>
            </div>
            <img
              className="apple-mock-mac"
              src={project.image}
              alt="Apple Website Clone — MacBook Pro"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="apple-mock-grid">
            <div className="apple-mock-tile dark">
              <span aria-hidden="true">iPhone 11 Pro</span>
              <img
                src={`${BASE_URL}project-apple-iphone.jpg`}
                alt="iPhone 11 Pro preview"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="apple-mock-tile light">
              <span aria-hidden="true">Watch Series 5</span>
              <img
                src={`${BASE_URL}project-apple-watch.jpg`}
                alt="Watch Series 5 preview"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="project-preview preview-photo">
      <img
        className="preview-img-cover"
        src={project.image}
        alt={project.title}
        loading="lazy"
        decoding="async"
      />
    </div>
  )
}

const translations = {
  en: {
    pageTitle: 'Yomif Chala — Information Systems Student & Full-Stack Developer',
    skipToContent: 'Skip to main content',
    home: 'Home',
    about: 'About',
    services: 'Services',
    skills: 'Skills',
    projects: 'Projects',
    certificates: 'Certificates',
    education: 'Education',
    contact: 'Contact',
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
    greeting: "Hello, I'm",
    role: 'Information Systems Student | Aspiring Full-Stack Developer',
    intro:
      'I build modern websites and practical digital solutions. Explore my skills, services, projects, certificates and learning journey.',
    view: 'View My Projects',
    hire: 'Contact Me',
    availability: 'Open to learning and internship opportunities',
    badgeStudent: 'IS Student',
    aboutTitle: 'About Me',
    aboutText:
      'I am an Information Systems student passionate about web development, databases, networking and graphic design. I enjoy learning new technologies and turning ideas into useful digital projects.',
    chipWeb: 'Web Development',
    chipDb: 'Databases',
    chipNet: 'Networking',
    chipDesign: 'Graphic Design',
    factProjects: 'Projects',
    factCertificates: 'Certificates',
    factLanguages: 'Languages (EN · OM · AM)',
    servicesTitle: 'What I Offer',
    servicesText: 'Practical digital services combining software development, data and visual design.',
    serviceWebTitle: 'Web Development',
    serviceWebText:
      'Responsive, accessible websites and web interfaces built with HTML, CSS, JavaScript and React.',
    serviceDesignTitle: 'Graphic Design & Branding',
    serviceDesignText:
      'Clean logos, posters, social media visuals and brand materials designed with Photoshop and Illustrator.',
    serviceDataTitle: 'Databases & Networking',
    serviceDataText:
      'Structured MySQL database setup, data fundamentals and Cisco Packet Tracer network topology labs.',
    skillsTitle: 'My Skills',
    skillsText: 'Tools and technologies I use across development, data, networking and design.',
    skillGroupWeb: 'Web Development',
    skillGroupData: 'Database & Data',
    skillGroupNetwork: 'Networking',
    skillGroupDesign: 'Design & Tools',
    projectsTitle: 'Featured Projects',
    projectsText: 'Selected projects I have built and learned from.',
    filterAll: 'All',
    filterFullstack: 'Full-Stack',
    filterWeb: 'Web Dev',
    filterNetworking: 'Networking',
    filterDesign: 'Design',
    featuredBadge: 'Featured',
    viewCode: 'GitHub',
    certificatesTitle: 'My Certificates',
    certificatesText: 'Certificates and courses I have completed.',
    viewCertificate: 'View Certificate',
    inspectCertificate: 'Inspect',
    closeModal: 'Close',
    educationTitle: 'Education',
    degree: "Bachelor's Degree in Information Systems, Haramaya University",
    status: 'Fourth-Year Student',
    interests: 'Relevant interests: Web Development, Databases, Networking, Graphic Design',
    contactTitle: "Let's Connect",
    contactText: 'Have an opportunity or want to collaborate? Send me a message.',
    email: 'Email Me',
    copyEmail: 'Copy Email',
    emailCopied: 'Email Copied!',
    copyFailed: 'Could not copy automatically — please use yomchala1@gmail.com',
    location: 'Finfinnee, Oromia, Ethiopia',
    backToTop: 'Back to top',
    footer: 'Always learning, always improving.',
    chatOpen: 'Ask AI',
    chatTitle: 'Yomif AI Assistant',
    chatSubtitle: 'Ask about projects, skills or contact',
    chatWelcome:
      "Hi! I'm Yomif's portfolio assistant. Ask me anything about his projects, skills, certificates, education or how to contact him.",
    chatPlaceholder: 'Ask a question...',
    chatSend: 'Send message',
    chatClose: 'Close chat',
    chatChipProjects: 'Projects',
    chatChipSkills: 'Skills',
    chatChipEducation: 'Education',
    chatChipContact: 'Contact',
    chooseLanguage: 'Choose language',
    toggleNav: 'Toggle navigation',
    chatThinking: 'Thinking',
    buliCaption: 'MGMBPTC · Student & Staff Portal',
    projectBuliTitle: 'Buli Polytechnic College Portal',
    projectBuliDesc:
      'A full-stack institutional web platform for Major General Mulu Geta Buli Polytechnic College with Student, Staff and Admin portals, teacher grade management, online admissions, a searchable staff directory, 9 MySQL tables and English, Amharic and Afaan Oromo localization.',
    projectPortfolioTitle: 'Personal Portfolio',
    projectPortfolioDesc:
      'A responsive multilingual portfolio supporting English, Afaan Oromo and Amharic with dark/light mode, project filters and an interactive certificate viewer.',
    projectAppleTitle: 'Apple Website Clone',
    projectAppleDesc:
      'A front-end recreation of Apple product showcase pages including MacBook Pro, iPhone 11, Watch Series 5, AirPods, iPad, Apple Card and Apple TV+.',
    projectNetTitle: 'Networking Lab',
    projectNetDesc:
      'Hands-on networking practice covering network topology design, IP addressing and configuration scenarios in Cisco Packet Tracer.',
    projectDesignTitle: 'Graphic Design',
    projectDesignDesc:
      'Creative visual work including logos, posters, branding assets and social media graphics crafted for clarity and impact.',
    certWebTitle: 'Web Development',
    certDesignTitle: 'Graphic Design',
    certAiTitle: 'AI Fundamentals',
    certDataTitle: 'Data Analysis Fundamentals',
    issuerHaramaya: 'Haramaya University',
  },
  om: {
    pageTitle: 'Yomif Chala — Barataa Information Systems & Full-Stack Developer',
    skipToContent: 'Gara qabiyyee ijoo darbi',
    home: 'Mana',
    about: "Waa'ee",
    services: 'Tajaajila',
    skills: 'Dandeettii',
    projects: 'Pirojektoota',
    certificates: 'Ragaalee',
    education: 'Barnoota',
    contact: 'Quunnamtii',
    switchToLight: 'Gara bifa ifaatti jijjiiri',
    switchToDark: 'Gara bifa dukkanaatti jijjiiri',
    greeting: 'Akkam, ani',
    role: "Barataa Information Systems | Full-Stack Developer ta'uuf hojjechaa jira",
    intro:
      'Weebsaayitiiwwan ammayyaa fi furmaata dijitaalaa nan hojjedha. Dandeettii, tajaajila, pirojektoota, ragaalee fi adeemsa barnoota koo ilaalaa.',
    view: 'Pirojektoota Koo Ilaali',
    hire: 'Na Quunnami',
    availability: 'Carraa barnootaa fi shaakala hojiitiif (internship) qophiidha',
    badgeStudent: 'Barataa IS',
    aboutTitle: "Waa'ee Koo",
    aboutText:
      "Ani barataa Information Systems yoo ta'u, web development, database, networking fi graphic design nan jaalladha. Dandeettii haaraa barachuu fi pirojektoota faayidaa qaban ijaaruu irratti nan xiyyeeffadha.",
    chipWeb: 'Web Development',
    chipDb: 'Databases',
    chipNet: 'Networking',
    chipDesign: 'Graphic Design',
    factProjects: 'Pirojektoota',
    factCertificates: 'Ragaalee',
    factLanguages: 'Afaanota (EN · OM · AM)',
    servicesTitle: 'Tajaajiloota Ani Kennu',
    servicesText: 'Tajaajiloota dijitaalaa web development, daataa fi graphic design walitti qaban.',
    serviceWebTitle: 'Web Development',
    serviceWebText:
      'Weebsaayitiiwwan ammayyaa fi bilbila irratti sirriitti hojjetan HTML, CSS, JavaScript fi React fayyadamuun ijaaruu.',
    serviceDesignTitle: 'Graphic Design & Branding',
    serviceDesignText:
      'Logo, poostera, suuraa miidiyaa hawaasaa fi branding qulqullina qabu Photoshop fi Illustrator-iin qopheessuu.',
    serviceDataTitle: 'Databases & Networking',
    serviceDataText:
      "Qophii daataabeezii MySQL, bu'uura xiinxala daataa fi shaakala network topology Cisco Packet Tracer-iin.",
    skillsTitle: 'Dandeettii Koo',
    skillsText: 'Meeshaalee fi teeknooloojiiwwan development, daataa, networking fi design keessatti itti fayyadamu.',
    skillGroupWeb: 'Web Development',
    skillGroupData: 'Database & Data',
    skillGroupNetwork: 'Networking',
    skillGroupDesign: 'Dizaayinii fi Meeshaalee',
    projectsTitle: 'Pirojektoota Koo',
    projectsText: 'Pirojektoota ani ijaareefi irraa barachaa jiru.',
    filterAll: 'Hunda',
    filterFullstack: 'Full-Stack',
    filterWeb: 'Web Dev',
    filterNetworking: 'Networking',
    filterDesign: 'Design',
    featuredBadge: 'Filatamaa',
    viewCode: 'GitHub',
    certificatesTitle: 'Ragaalee Koo',
    certificatesText: 'Koorsiiwwan fi ragaalee ani xumure.',
    viewCertificate: 'Ragaa Ilaali',
    inspectCertificate: 'Guddisi',
    closeModal: 'Cufi',
    educationTitle: 'Barnoota',
    degree: 'Digrii Information Systems, Yuunivarsiitii Haramaayaa',
    status: 'Barataa Waggaa Afraffaa',
    interests: 'Xiyyeeffannoo barnootaa: Web Development, Databases, Networking, Graphic Design',
    contactTitle: 'Wal Quunnamna',
    contactText: 'Carraa hojii qabdaa ykn na waliin hojjechuu barbaaddaa? Na qunnami.',
    email: 'Email Naaf Ergi',
    copyEmail: 'Email Garagalchi',
    emailCopied: 'Garagalfameera!',
    copyFailed: "Ofumaan garagalchuun hin danda'amne — yomchala1@gmail.com fayyadami",
    location: 'Finfinnee, Oromiyaa, Itoophiyaa',
    backToTop: "Gara gubbaatti deebi'i",
    footer: "Yeroo hunda barachaa fi fooyya'aan jira.",
    chatOpen: 'AI Gaafadhu',
    chatTitle: 'Gargaaraa AI Yomif',
    chatSubtitle: 'Pirojektoota, dandeettii ykn quunnamtii gaafadhu',
    chatWelcome:
      "Akkam! Ani gargaaraa poortifooliyoo Yomif-ti. Waa'ee pirojektoota, dandeettii, ragaalee, barnoota ykn akkaataa itti quunnamtu na gaafadhu.",
    chatPlaceholder: 'Gaaffii barreessi...',
    chatSend: 'Ergi',
    chatClose: 'Cufi',
    chatChipProjects: 'Pirojektoota',
    chatChipSkills: 'Dandeettii',
    chatChipEducation: 'Barnoota',
    chatChipContact: 'Quunnamtii',
    chooseLanguage: 'Afaan filadhu',
    toggleNav: 'Baafata bani ykn cufi',
    chatThinking: 'Yaadaa jira',
    buliCaption: 'MGMBPTC · Poortaalii Barattootaa fi Hojjettootaa',
    projectBuliTitle: 'Poortaalii Koolleejjii Pooliteekniikii Bulii',
    projectBuliDesc:
      'Weebsaayitii full-stack Koolleejjii Pooliteekniikii Mejer Jeneraal Mulugeetaa Bulii: poortaalii barattootaa, hojjettootaa fi bulchiinsaa, bulchiinsa qabxii barsiisotaa, galmee online, daataabeezii MySQL gabatee 9 qabuu fi afaan Ingilizii, Amaariffa fi Afaan Oromoo deeggaru.',
    projectPortfolioTitle: 'Poortifooliyoo Dhuunfaa',
    projectPortfolioDesc:
      'Poortifooliyoo afaan sadii (Ingilizii, Afaan Oromoo fi Amaariffa), bifa dukkanaa/ifaa, calaltuu pirojektootaa fi daawwataa ragaalee qabu.',
    projectAppleTitle: 'Apple Website Clone',
    projectAppleDesc:
      'Garaagarummaa front-end fuula oomishaalee Apple kan akka MacBook Pro, iPhone 11, Watch Series 5, AirPods, iPad, Apple Card fi Apple TV+ agarsiisu.',
    projectNetTitle: 'Shaakala Networking (Lab)',
    projectNetDesc:
      'Shaakala network topology design, IP addressing fi qindaa’ina network Cisco Packet Tracer-iin hojjetame.',
    projectDesignTitle: 'Graphic Design',
    projectDesignDesc:
      'Hojiiwwan kalaqaa kan akka logo, poostera, branding fi suuraa miidiyaa hawaasaa qulqullina qaban.',
    certWebTitle: 'Web Development',
    certDesignTitle: 'Graphic Design',
    certAiTitle: 'Bu’uura AI (AI Fundamentals)',
    certDataTitle: 'Bu’uura Xiinxala Daataa',
    issuerHaramaya: 'Yuunivarsiitii Haramaayaa',
  },
  am: {
    pageTitle: 'ዮሚፍ ጫላ — የInformation Systems ተማሪ እና Full-Stack Developer',
    skipToContent: 'ወደ ዋናው ይዘት ይዝለሉ',
    home: 'ቤት',
    about: 'ስለ እኔ',
    services: 'አገልግሎቶች',
    skills: 'ክህሎቶች',
    projects: 'ፕሮጀክቶች',
    certificates: 'ሰርተፊኬቶች',
    education: 'ትምህርት',
    contact: 'አግኙኝ',
    switchToLight: 'ወደ ብርሃን ገጽታ ቀይር',
    switchToDark: 'ወደ ጨለማ ገጽታ ቀይር',
    greeting: 'ሰላም፣ እኔ',
    role: 'የInformation Systems ተማሪ | Full-Stack Developer',
    intro:
      'ዘመናዊ ድረ-ገጾችን እና ተግባራዊ ዲጂታል መፍትሄዎችን እገነባለሁ። ክህሎቶቼን፣ አገልግሎቶቼን፣ ፕሮጀክቶቼን እና ሰርተፊኬቶቼን ይመልከቱ።',
    view: 'ፕሮጀክቶቼን ይመልከቱ',
    hire: 'ያግኙኝ',
    availability: 'ለመማር እና ለስራ ልምምድ (Internship) ዕድሎች ክፍት ነኝ',
    badgeStudent: 'የIS ተማሪ',
    aboutTitle: 'ስለ እኔ',
    aboutText:
      'የInformation Systems ተማሪ ስሆን በድር ልማት፣ ዳታቤዝ፣ ኔትወርኪንግ እና ግራፊክ ዲዛይን ላይ ከፍተኛ ፍላጎት አለኝ። አዳዲስ ቴክኖሎጂዎችን መማር እና ጠቃሚ ፕሮጀክቶችን መገንባት እወዳለሁ።',
    chipWeb: 'Web Development',
    chipDb: 'Databases',
    chipNet: 'Networking',
    chipDesign: 'Graphic Design',
    factProjects: 'ፕሮጀክቶች',
    factCertificates: 'ሰርተፊኬቶች',
    factLanguages: 'ቋንቋዎች (EN · OM · AM)',
    servicesTitle: 'የምሰጣቸው አገልግሎቶች',
    servicesText: 'የድር ልማትን፣ ዳታን እና ግራፊክ ዲዛይንን ያጣመሩ ተግባራዊ ዲጂታል አገልግሎቶች።',
    serviceWebTitle: 'የድር ልማት (Web Dev)',
    serviceWebText:
      'በHTML፣ CSS፣ JavaScript እና React የተገነቡ ዘመናዊ እና በሁሉም ስክሪን በጥሩ ሁኔታ የሚታዩ ድረ-ገጾች።',
    serviceDesignTitle: 'ግራፊክ ዲዛይን እና ብራንዲንግ',
    serviceDesignText:
      'በPhotoshop እና Illustrator የተዘጋጁ ሎጎዎች፣ ፖስተሮች እና የማህበራዊ ሚዲያ ዲዛይኖች።',
    serviceDataTitle: 'ዳታቤዝ እና ኔትወርኪንግ',
    serviceDataText:
      'የMySQL ዳታቤዝ አወቃቀር፣ መሰረታዊ የዳታ ትንተና እና የCisco Packet Tracer ኔትወርክ ልምምዶች።',
    skillsTitle: 'ክህሎቶቼ',
    skillsText: 'በድር ልማት፣ ዳታ፣ ኔትወርኪንግ እና ዲዛይን የምጠቀምባቸው መሳሪያዎች እና ቴክኖሎጂዎች።',
    skillGroupWeb: 'Web Development',
    skillGroupData: 'Database & Data',
    skillGroupNetwork: 'Networking',
    skillGroupDesign: 'Design & Tools',
    projectsTitle: 'ፕሮጀክቶቼ',
    projectsText: 'የገነባኋቸው እና እየተማርኩባቸው ያሉ ፕሮጀክቶች።',
    filterAll: 'ሁሉም',
    filterFullstack: 'Full-Stack',
    filterWeb: 'Web Dev',
    filterNetworking: 'Networking',
    filterDesign: 'Design',
    featuredBadge: 'ተመራጭ',
    viewCode: 'GitHub',
    certificatesTitle: 'ሰርተፊኬቶቼ',
    certificatesText: 'ያጠናቀቅኋቸው ኮርሶች እና ሰርተፊኬቶች።',
    viewCertificate: 'ሰርተፊኬት ይመልከቱ',
    inspectCertificate: 'አጉላ',
    closeModal: 'ዝጋ',
    educationTitle: 'ትምህርት',
    degree: 'በሐረማያ ዩኒቨርሲቲ የInformation Systems ዲግሪ',
    status: 'የአራተኛ ዓመት ተማሪ',
    interests: 'የፍላጎት መስኮች፦ Web Development፣ Databases፣ Networking እና Graphic Design',
    contactTitle: 'እንገናኝ',
    contactText: 'የሥራ ዕድል ወይም የትብብር ሐሳብ ካለዎት መልዕክት ይላኩልኝ።',
    email: 'ኢሜይል ይላኩልኝ',
    copyEmail: 'ኢሜይል ቅዳ',
    emailCopied: 'ተቀድቷል!',
    copyFailed: 'በራስ-ሰር መቅዳት አልተቻለም — yomchala1@gmail.com ይጠቀሙ',
    location: 'ፊንፊኔ፣ ኦሮሚያ፣ ኢትዮጵያ',
    backToTop: 'ወደ ላይ ተመለስ',
    footer: 'ሁልጊዜ እየተማርኩ እና እየተሻሻልኩ ነው።',
    chatOpen: 'AI ጠይቅ',
    chatTitle: 'የዮሚፍ AI ረዳት',
    chatSubtitle: 'ስለ ፕሮጀክቶች፣ ክህሎቶች ወይም አድራሻ ይጠይቁ',
    chatWelcome:
      'ሰላም! እኔ የዮሚፍ ፖርትፎሊዮ ረዳት ነኝ። ስለ ፕሮጀክቶቹ፣ ክህሎቶቹ፣ ሰርተፊኬቶቹ፣ ትምህርቱ ወይም እንዴት እንደሚያገኙት ይጠይቁኝ።',
    chatPlaceholder: 'ጥያቄዎን ይጻፉ...',
    chatSend: 'ላክ',
    chatClose: 'ዝጋ',
    chatChipProjects: 'ፕሮጀክቶች',
    chatChipSkills: 'ክህሎቶች',
    chatChipEducation: 'ትምህርት',
    chatChipContact: 'አግኙኝ',
    chooseLanguage: 'ቋንቋ ይምረጡ',
    toggleNav: 'ማውጫውን ክፈት/ዝጋ',
    chatThinking: 'በማሰብ ላይ',
    buliCaption: 'MGMBPTC · የተማሪዎች እና ሰራተኞች ፖርታል',
    projectBuliTitle: 'የቡሊ ፖሊቴክኒክ ኮሌጅ ፖርታል',
    projectBuliDesc:
      'ለሜጄር ጀነራል ሙሉጌታ ቡሊ ፖሊቴክኒክ ኮሌጅ የተገነባ ሙሉ full-stack ድረ-ገጽ። የተማሪዎች፣ የሰራተኞች እና የአስተዳደር ፖርታል፣ የውጤት አስተዳደር፣ የኦንላይን ምዝገባ፣ 9 የMySQL ሰንጠረዦች እና የእንግሊዝኛ፣ አማርኛ እና አፋን ኦሮሞ ድጋፍ አለው።',
    projectPortfolioTitle: 'የግል ፖርትፎሊዮ',
    projectPortfolioDesc:
      'እንግሊዝኛ፣ አፋን ኦሮሞ እና አማርኛን የሚደግፍ፣ የጨለማ/ብርሃን ገጽታ፣ የፕሮጀክት ማጣሪያ እና የሰርተፊኬት መመልከቻ ያለው ዘመናዊ ፖርትፎሊዮ።',
    projectAppleTitle: 'Apple Website Clone',
    projectAppleDesc:
      'MacBook Pro፣ iPhone 11፣ Watch Series 5፣ AirPods፣ iPad፣ Apple Card እና Apple TV+ የሚያሳዩ የApple ገጾች የfront-end ዳግም ስራ።',
    projectNetTitle: 'የኔትወርኪንግ ልምምድ (Lab)',
    projectNetDesc:
      'በCisco Packet Tracer የተሰሩ የኔትወርክ ቶፖሎጂ ዲዛይን፣ IP አድራሻ እና የማዋቀር ልምምዶች።',
    projectDesignTitle: 'ግራፊክ ዲዛይን',
    projectDesignDesc:
      'ግልጽ እና ማራኪ ሎጎዎች፣ ፖስተሮች፣ የብራንዲንግ ስራዎች እና የማህበራዊ ሚዲያ ዲዛይኖች።',
    certWebTitle: 'የድር ልማት (Web Development)',
    certDesignTitle: 'ግራፊክ ዲዛይን (Graphic Design)',
    certAiTitle: 'የAI መሰረታዊያን (AI Fundamentals)',
    certDataTitle: 'የዳታ ትንተና መሰረታዊያን',
    issuerHaramaya: 'ሐረማያ ዩኒቨርሲቲ',
  },
}

const services = [
  { key: 'web', icon: CodeIcon, titleKey: 'serviceWebTitle', textKey: 'serviceWebText' },
  { key: 'design', icon: PaletteIcon, titleKey: 'serviceDesignTitle', textKey: 'serviceDesignText' },
  { key: 'data', icon: DatabaseIcon, titleKey: 'serviceDataTitle', textKey: 'serviceDataText' },
]

const skillGroups = [
  { key: 'skillGroupWeb', icon: CodeIcon, items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js', 'PHP'] },
  { key: 'skillGroupData', icon: DatabaseIcon, items: ['MySQL', 'Data Analysis', 'AI Fundamentals'] },
  { key: 'skillGroupNetwork', icon: NetworkIcon, items: ['Cisco Packet Tracer', 'Network Topology'] },
  { key: 'skillGroupDesign', icon: PaletteIcon, items: ['Photoshop', 'Illustrator', 'Git', 'GitHub'] },
]

const projects = [
  {
    key: 'buli',
    category: 'fullstack',
    featured: true,
    titleKey: 'projectBuliTitle',
    descKey: 'projectBuliDesc',
    tech: ['PHP', 'MySQL', 'JavaScript', 'CSS3'],
    image: `${BASE_URL}project-buli-logo.jpg`,
    github: 'https://github.com/yomchala1/Buli-College-Web',
  },
  {
    key: 'portfolio',
    category: 'web',
    titleKey: 'projectPortfolioTitle',
    descKey: 'projectPortfolioDesc',
    tech: ['React', 'CSS3', 'Vite'],
    image: `${BASE_URL}yom.png`,
    github: 'https://github.com/yomchala1/yomifchala-portifolio',
  },
  {
    key: 'apple',
    category: 'web',
    titleKey: 'projectAppleTitle',
    descKey: 'projectAppleDesc',
    tech: ['HTML5', 'CSS3'],
    image: `${BASE_URL}project-apple.jpg`,
    github: 'https://github.com/yomchala1/website',
  },
  {
    key: 'networking',
    category: 'networking',
    titleKey: 'projectNetTitle',
    descKey: 'projectNetDesc',
    tech: ['Cisco', 'Packet Tracer'],
    image: `${BASE_URL}project-networking.jpg`,
  },
  {
    key: 'design',
    category: 'design',
    titleKey: 'projectDesignTitle',
    descKey: 'projectDesignDesc',
    tech: ['Photoshop', 'Illustrator'],
    image: `${BASE_URL}project-design.jpg`,
  },
]

const certificates = [
  {
    id: 1,
    titleKey: 'certWebTitle',
    issuerKey: 'issuerHaramaya',
    year: '2025',
    image: `${BASE_URL}Certificates/full-stack.jpg`,
  },
  {
    id: 2,
    titleKey: 'certDesignTitle',
    issuer: 'Amen Creative',
    year: '2025',
    image: `${BASE_URL}Certificates/graphic-design.jpg`,
  },
  {
    id: 3,
    titleKey: 'certAiTitle',
    issuer: 'UDACITY',
    year: '2025',
    image: `${BASE_URL}Certificates/ai-fundamentals.jpg`,
  },
  {
    id: 4,
    titleKey: 'certDataTitle',
    issuer: 'UDACITY',
    year: '2025',
    image: `${BASE_URL}Certificates/da-fundamentals.jpg`,
  },
]

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'certificates', 'contact']

const getLocalChatReply = (query, lang) => {
  const q = query.toLowerCase()

  if (/(email|mail|phone|call|contact|telegram|linkedin|facebook|hire|reach|quunnam|bilbil|አግኝ|ኢሜይል|ስልክ)/.test(q)) {
    if (lang === 'om') {
      return 'Yomif-in email (yomchala1@gmail.com), bilbila (+251 92 139 4946), Telegram (@Yomi53) ykn LinkedIn (/in/yomchala1) irratti quunnamuu dandeessa.'
    }
    if (lang === 'am') {
      return 'ዮሚፍን በኢሜይል (yomchala1@gmail.com)፣ በስልክ (+251 92 139 4946)፣ በTelegram (@Yomi53) ወይም በLinkedIn (/in/yomchala1) ማግኘት ይችላሉ።'
    }
    return 'You can reach Yomif via email at yomchala1@gmail.com, phone at +251 92 139 4946, Telegram (@Yomi53) or LinkedIn (/in/yomchala1).'
  }

  if (/(project|buli|apple|portfolio|github|repo|code|pirojekt|ፕሮጀክት|ስራ)/.test(q)) {
    if (lang === 'om') {
      return 'Pirojektoota ijoo: Buli Polytechnic College Portal (PHP, MySQL, JS), Personal Portfolio (React, Vite), Apple Website Clone (HTML/CSS), Networking Lab (Cisco) fi Graphic Design (Photoshop/Illustrator).'
    }
    if (lang === 'am') {
      return 'ዋና ዋና ፕሮጀክቶቹ፦ Buli Polytechnic College Portal (PHP, MySQL, JS)፣ Personal Portfolio (React, Vite)፣ Apple Website Clone (HTML/CSS)፣ Networking Lab (Cisco) እና Graphic Design ናቸው።'
    }
    return 'Featured projects include Buli Polytechnic College Portal (PHP, MySQL, JavaScript), this Personal Portfolio (React, Vite), Apple Website Clone (HTML5, CSS3), Networking Lab (Cisco Packet Tracer) and Graphic Design.'
  }

  if (/(skill|tech|stack|php|react|mysql|node|javascript|html|css|photoshop|illustrator|network|dandeettii|ክህሎት)/.test(q)) {
    if (lang === 'om') {
      return 'Dandeettii: Web Development (HTML5, CSS3, JavaScript, React, Node.js, PHP), Database & Data (MySQL, Data Analysis, AI Fundamentals), Networking (Cisco Packet Tracer) fi Design & Meeshaalee (Photoshop, Illustrator, Git, GitHub).'
    }
    if (lang === 'am') {
      return 'ክህሎቶች፦ Web Development (HTML5, CSS3, JavaScript, React, Node.js, PHP)፣ Database & Data (MySQL, Data Analysis, AI Fundamentals)፣ Networking (Cisco Packet Tracer) እና Design & Tools (Photoshop, Illustrator, Git, GitHub)።'
    }
    return 'Skills cover Web Development (HTML5, CSS3, JavaScript, React, Node.js, PHP), Database & Data (MySQL, Data Analysis, AI Fundamentals), Networking (Cisco Packet Tracer) and Design & Tools (Photoshop, Illustrator, Git, GitHub).'
  }

  if (/(certif|course|udacity|amen|ragaa|ሰርተፊኬት|ኮርስ)/.test(q)) {
    if (lang === 'om') {
      return 'Ragaalee bara 2025: Web Development (Yuunivarsiitii Haramaayaa), Graphic Design (Amen Creative), AI Fundamentals (UDACITY) fi Data Analysis Fundamentals (UDACITY).'
    }
    if (lang === 'am') {
      return 'የ2025 ሰርተፊኬቶች፦ Web Development (ሐረማያ ዩኒቨርሲቲ)፣ Graphic Design (Amen Creative)፣ AI Fundamentals (UDACITY) እና Data Analysis Fundamentals (UDACITY)።'
    }
    return 'Yomif holds 4 certificates from 2025: Web Development (Haramaya University), Graphic Design (Amen Creative), AI Fundamentals (UDACITY) and Data Analysis Fundamentals (UDACITY).'
  }

  if (/(educat|university|haramaya|degree|study|student|year|barnoot|ትምህርት|ዩኒቨርሲቲ|ተማሪ)/.test(q)) {
    if (lang === 'om') {
      return 'Yomif Yuunivarsiitii Haramaayaatti barataa Information Systems waggaa afraffaa yoo ta\'u, Finfinnee, Oromiyaa, Itoophiyaa irra jira.'
    }
    if (lang === 'am') {
      return 'ዮሚፍ በሐረማያ ዩኒቨርሲቲ የInformation Systems አራተኛ ዓመት ተማሪ ሲሆን የሚኖረው ፊንፊኔ፣ ኦሮሚያ፣ ኢትዮጵያ ነው።'
    }
    return 'Yomif is a fourth-year Information Systems student at Haramaya University, based in Finfinnee, Oromia, Ethiopia.'
  }

  if (lang === 'om') {
    return "Ani waa'ee pirojektoota, dandeettii, ragaalee, barnoota fi quunnamtii Yomif gargaaruu nan danda'a. Maaloo gaaffii tokko na gaafadhu ykn qabduuwwan gabaaboo fayyadami!"
  }
  if (lang === 'am') {
    return 'ስለ ዮሚፍ ፕሮጀክቶች፣ ክህሎቶች፣ ሰርተፊኬቶች፣ ትምህርት እና አድራሻ ልረዳዎ እችላለሁ። ጥያቄዎን ይጻፉ ወይም ፈጣን አዝራሮቹን ይጠቀሙ!'
  }
  return "I can help with Yomif's projects, skills, certificates, education, services and contact details. Try asking about any of those or click a quick button above!"
}

const LANGUAGE_OPTIONS = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'om', short: 'OM', label: 'Afaan Oromo' },
  { code: 'am', short: 'አማ', label: 'አማርኛ' },
]

function App() {
  const [language, setLanguage] = useState(getInitialLanguage)
  const [langMenuOpen, setLangMenuOpen] = useState(false)
  const [theme, setTheme] = useState(getInitialTheme)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCert, setActiveCert] = useState(null)
  const [copyStatus, setCopyStatus] = useState('idle') // 'idle' | 'copied' | 'error'
  const [projectFilter, setProjectFilter] = useState('all')
  const [activeSection, setActiveSection] = useState('home')
  const [showBackTop, setShowBackTop] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [chatOpen, setChatOpen] = useState(false)
  const [chatInput, setChatInput] = useState('')
  const [chatLoading, setChatLoading] = useState(false)
  const [chatMessages, setChatMessages] = useState([])

  const lastFocusedRef = useRef(null)
  const modalCloseBtnRef = useRef(null)
  const langDropdownRef = useRef(null)
  const langTriggerRef = useRef(null)
  const chatEndRef = useRef(null)
  const chatToggleRef = useRef(null)

  const t = translations[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.pageTitle
    try {
      localStorage.setItem('yc-language', language)
    } catch {
      // ignore storage errors
    }
  }, [language, t.pageTitle])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0a0a0c' : '#f1f4f8')
    }
    try {
      localStorage.setItem('yc-theme', theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  useEffect(() => {
    if (!langMenuOpen) return undefined

    const handleClickOutside = (event) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target)) {
        setLangMenuOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLangMenuOpen(false)
        langTriggerRef.current?.focus()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [langMenuOpen])

  useEffect(() => {
    if (!menuOpen) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  useEffect(() => {
    if (!chatOpen) return undefined
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setChatOpen(false)
        chatToggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [chatOpen, chatMessages, chatLoading])

  useEffect(() => {
    if (!chatOpen) return undefined
    if (!window.matchMedia('(max-width: 900px)').matches) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [chatOpen])

  useEffect(() => {
    if (!activeCert) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    modalCloseBtnRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveCert(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      lastFocusedRef.current?.focus?.()
    }
  }, [activeCert])

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setShowBackTop(scrollTop > 420)
      setIsScrolled(scrollTop > 24)
      setScrollProgress(docHeight > 0 ? Math.min(1, scrollTop / docHeight) : 0)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'))
      return undefined
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            revealObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el))

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0 }
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) sectionObserver.observe(el)
    })

    return () => {
      revealObserver.disconnect()
      sectionObserver.disconnect()
    }
  }, [])

  const sendChatMessage = async (rawText) => {
    const text = rawText.trim()
    if (!text || chatLoading) return

    const userMsg = { role: 'user', text }
    const nextHistory = [...chatMessages, userMsg]
    setChatMessages(nextHistory)
    setChatInput('')
    setChatLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.slice(-6),
          language,
        }),
      })

      if (!response.ok) {
        throw new Error('api unavailable')
      }

      const data = await response.json()
      const reply = typeof data?.reply === 'string' && data.reply.trim()
        ? data.reply.trim()
        : getLocalChatReply(text, language)

      setChatMessages((prev) => [...prev, { role: 'assistant', text: reply }])
    } catch {
      const fallback = getLocalChatReply(text, language)
      setChatMessages((prev) => [...prev, { role: 'assistant', text: fallback }])
    } finally {
      setChatLoading(false)
    }
  }

  const handleChatSubmit = (event) => {
    event.preventDefault()
    sendChatMessage(chatInput)
  }

  const openCertificate = (certificate, event) => {
    lastFocusedRef.current = event.currentTarget
    setActiveCert(certificate)
  }

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONTACT_EMAIL)
      } else {
        const input = document.createElement('textarea')
        input.value = CONTACT_EMAIL
        input.style.position = 'fixed'
        input.style.opacity = '0'
        document.body.appendChild(input)
        input.focus()
        input.select()
        const ok = document.execCommand('copy')
        document.body.removeChild(input)
        if (!ok) throw new Error('copy failed')
      }
      setCopyStatus('copied')
      window.setTimeout(() => setCopyStatus('idle'), 2400)
    } catch {
      setCopyStatus('error')
      window.setTimeout(() => setCopyStatus('idle'), 3600)
    }
  }

  const navItems = [
    ['about', t.about],
    ['skills', t.skills],
    ['projects', t.projects],
    ['certificates', t.certificates],
    ['contact', t.contact],
  ]

  const filterOptions = [
    { key: 'all', label: t.filterAll },
    { key: 'fullstack', label: t.filterFullstack },
    { key: 'web', label: t.filterWeb },
    { key: 'networking', label: t.filterNetworking },
    { key: 'design', label: t.filterDesign },
  ]

  const categoryLabels = {
    fullstack: t.filterFullstack,
    web: t.filterWeb,
    networking: t.filterNetworking,
    design: t.filterDesign,
  }

  const filteredProjects =
    projectFilter === 'all'
      ? projects
      : projects.filter((project) => project.category === projectFilter)

  return (
    <div className="app">
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <a className="skip-link" href="#main-content">
        {t.skipToContent}
      </a>

      <div className={isScrolled ? 'navbar-wrapper scrolled' : 'navbar-wrapper'}>
        <header className="navbar">
          <a className="logo" href="#home">
            Yomif<span>.</span>
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            {navItems.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className={activeSection === id ? 'active' : ''}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="nav-controls">
            <button
              type="button"
              className="theme-toggle"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={theme === 'dark' ? t.switchToLight : t.switchToDark}
              title={theme === 'dark' ? t.switchToLight : t.switchToDark}
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>

            <div className="lang-dropdown" ref={langDropdownRef}>
              <button
                ref={langTriggerRef}
                type="button"
                className={langMenuOpen ? 'lang-trigger open' : 'lang-trigger'}
                onClick={() => setLangMenuOpen((open) => !open)}
                aria-haspopup="listbox"
                aria-expanded={langMenuOpen}
                aria-label={t.chooseLanguage}
              >
                <GlobeIcon />
                <span className="lang-label-full">
                  {LANGUAGE_OPTIONS.find((item) => item.code === language)?.label}
                </span>
                <span className="lang-label-short">
                  {LANGUAGE_OPTIONS.find((item) => item.code === language)?.short}
                </span>
                <ChevronDownIcon />
              </button>

              {langMenuOpen && (
                <div className="lang-menu" role="listbox" aria-label={t.chooseLanguage}>
                  {LANGUAGE_OPTIONS.map((item) => {
                    const isSelected = language === item.code
                    return (
                      <button
                        key={item.code}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        className={isSelected ? 'lang-option active' : 'lang-option'}
                        onClick={() => {
                          setLanguage(item.code)
                          setLangMenuOpen(false)
                          langTriggerRef.current?.focus()
                        }}
                      >
                        <span className="lang-option-code">{item.short}</span>
                        <span className="lang-option-name">{item.label}</span>
                        {isSelected && <CheckIcon />}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={t.toggleNav}
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </header>
      </div>

      <div
        className={menuOpen ? 'nav-backdrop open' : 'nav-backdrop'}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />
      <aside
        id="mobile-drawer"
        className={menuOpen ? 'mobile-drawer open' : 'mobile-drawer'}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer-header">
          <a className="logo" href="#home" onClick={() => setMenuOpen(false)}>
            Yomif<span>.</span>
          </a>
          <button
            type="button"
            className="mobile-drawer-close"
            onClick={() => setMenuOpen(false)}
            aria-label={t.closeModal}
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="mobile-drawer-links" aria-label="Mobile navigation">
          {navItems.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? 'active' : ''}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      </aside>

      <main id="main-content">
        <div className="hero-backdrop">
          <div className="aurora-orb orb-one" aria-hidden="true" />
          <div className="aurora-orb orb-two" aria-hidden="true" />
          <div className="aurora-orb orb-three" aria-hidden="true" />

          <section className="hero section" id="home">
            <div className="hero-content">
              <span className="greeting-pill">{t.greeting}</span>
              <h1>
                Yomif <span>Chala</span>
              </h1>
              <h2>{t.role}</h2>
              <p className="hero-description">{t.intro}</p>
              <div className="hero-buttons">
                <a className="button primary" href="#projects">
                  {t.view}
                </a>
                <a className="button secondary" href="#contact">
                  {t.hire}
                </a>
              </div>
              <p className="availability">
                <span className="availability-dot" aria-hidden="true" />
                {t.availability}
              </p>
            </div>

            <div className="hero-visual">
              <div className="visual-ring" aria-hidden="true" />
              <div className="profile-frame">
                <img
                  className="profile-picture"
                  src={`${BASE_URL}yom.png`}
                  alt="Yomif Chala"
                  width="1254"
                  height="1254"
                />
              </div>
              <div className="floating-tag tag-one" aria-hidden="true">
                {'<Code />'}
              </div>
              <div className="floating-tag tag-two" aria-hidden="true">
                Full-Stack
              </div>
              <div className="floating-tag tag-three" aria-hidden="true">
                {t.badgeStudent}
              </div>
            </div>
          </section>
        </div>

        <section className="section section-divider reveal" id="about">
          <div className="section-heading">
            <p className="eyebrow">{t.about}</p>
            <h2 className="section-title">{t.aboutTitle}</h2>
          </div>

          <div className="about-bento">
            <div className="glass-card about-main-card">
              <p>{t.aboutText}</p>
              <div className="about-highlights">
                <span className="highlight-chip">
                  <CheckIcon /> {t.chipWeb}
                </span>
                <span className="highlight-chip">
                  <CheckIcon /> {t.chipDb}
                </span>
                <span className="highlight-chip">
                  <CheckIcon /> {t.chipNet}
                </span>
                <span className="highlight-chip">
                  <CheckIcon /> {t.chipDesign}
                </span>
              </div>
            </div>

            <div className="about-facts">
              <div className="glass-card fact-tile">
                <div>
                  <strong>{projects.length}</strong>
                  <span>{t.factProjects}</span>
                </div>
                <div className="fact-icon">
                  <LayersIcon />
                </div>
              </div>
              <div className="glass-card fact-tile">
                <div>
                  <strong>{certificates.length}</strong>
                  <span>{t.factCertificates}</span>
                </div>
                <div className="fact-icon">
                  <AwardIcon />
                </div>
              </div>
              <div className="glass-card fact-tile">
                <div>
                  <strong>3</strong>
                  <span>{t.factLanguages}</span>
                </div>
                <div className="fact-icon">
                  <GlobeIcon />
                </div>
              </div>
            </div>
          </div>

          <div className="subsection" id="education">
            <div className="subsection-heading">
              <p className="eyebrow">{t.education}</p>
              <h3 className="subsection-title">{t.educationTitle}</h3>
            </div>
            <div className="glass-card education-card">
              <div className="education-icon">
                <GradCapIcon />
              </div>
              <div>
                <h3>{t.degree}</h3>
                <p className="education-status">{t.status}</p>
                <span>{t.interests}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-divider reveal" id="skills">
          <div className="section-heading">
            <p className="eyebrow">{t.skills}</p>
            <h2 className="section-title">{t.skillsTitle}</h2>
            <p className="section-description">{t.skillsText}</p>
          </div>

          <div className="skill-groups">
            {skillGroups.map((group) => {
              const GroupIcon = group.icon
              return (
                <div className="glass-card skill-group" key={group.key}>
                  <div className="skill-group-header">
                    <div className="skill-group-icon">
                      <GroupIcon />
                    </div>
                    <h3>{t[group.key]}</h3>
                  </div>
                  <div className="skills-list">
                    {group.items.map((skill) => (
                      <div className="skill-card" key={skill}>
                        <span className="skill-dot" aria-hidden="true" />
                        {skill}
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          <div className="subsection" id="services">
            <div className="subsection-heading">
              <p className="eyebrow">{t.services}</p>
              <h3 className="subsection-title">{t.servicesTitle}</h3>
              <p className="section-description">{t.servicesText}</p>
            </div>

            <div className="services-grid">
              {services.map((service) => {
                const ServiceIcon = service.icon
                return (
                  <article className="glass-card service-card" key={service.key}>
                    <div className="service-icon">
                      <ServiceIcon />
                    </div>
                    <h3>{t[service.titleKey]}</h3>
                    <p>{t[service.textKey]}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="section section-divider reveal" id="projects">
          <div className="projects-header-row">
            <div className="section-heading">
              <p className="eyebrow">{t.projects}</p>
              <h2 className="section-title">{t.projectsTitle}</h2>
              <p className="section-description">{t.projectsText}</p>
            </div>

            <div className="filter-tabs" role="tablist" aria-label={t.projectsTitle}>
              {filterOptions.map((option) => (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={projectFilter === option.key}
                  className={projectFilter === option.key ? 'filter-tab active' : 'filter-tab'}
                  onClick={() => setProjectFilter(option.key)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => {
              const title = t[project.titleKey]
              const description = t[project.descKey]
              return (
                <article
                  className={
                    project.featured && projectFilter === 'all'
                      ? 'glass-card project-card featured'
                      : 'glass-card project-card'
                  }
                  key={project.key}
                >
                  <ProjectPreview project={{ ...project, title }} caption={t.buliCaption} />
                  <div className="project-body">
                    <div className="project-meta">
                      <div className="project-badges">
                        {project.featured && (
                          <span className="featured-badge">{t.featuredBadge}</span>
                        )}
                        <span className="project-category">{categoryLabels[project.category]}</span>
                      </div>
                    </div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <div className="project-footer">
                      <div className="project-tech">
                        {project.tech.map((item) => (
                          <span className="tech-badge" key={item}>
                            {item}
                          </span>
                        ))}
                      </div>
                      {project.github && (
                        <a
                          className="project-link"
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <GithubIcon />
                          {t.viewCode} ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="section section-divider reveal" id="certificates">
          <div className="section-heading">
            <p className="eyebrow">{t.certificates}</p>
            <h2 className="section-title">{t.certificatesTitle}</h2>
            <p className="section-description">{t.certificatesText}</p>
          </div>

          <div className="certificates-grid">
            {certificates.map((certificate) => {
              const certTitle = t[certificate.titleKey]
              const certIssuer = certificate.issuerKey ? t[certificate.issuerKey] : certificate.issuer
              return (
                <article className="glass-card certificate-card" key={certificate.id}>
                  <button
                    type="button"
                    className="certificate-image-btn"
                    onClick={(event) =>
                      openCertificate({ ...certificate, title: certTitle, issuer: certIssuer }, event)
                    }
                    aria-label={`${t.viewCertificate}: ${certTitle}`}
                  >
                    <div className="certificate-image-wrap">
                      <img
                        className="certificate-image"
                        src={certificate.image}
                        alt={`${certTitle} — ${certIssuer}`}
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="certificate-overlay-hint" aria-hidden="true">
                        <span>
                          <ExpandIcon />
                          {t.inspectCertificate}
                        </span>
                      </div>
                    </div>
                  </button>

                  <div className="certificate-info">
                    <h3>{certTitle}</h3>
                    <p>{certIssuer}</p>
                    <div className="certificate-meta-row">
                      <span className="cert-year-badge">{certificate.year}</span>
                      <button
                        type="button"
                        className="button secondary certificate-button"
                        onClick={(event) =>
                          openCertificate(
                            { ...certificate, title: certTitle, issuer: certIssuer },
                            event
                          )
                        }
                      >
                        {t.viewCertificate} ↗
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="section section-divider reveal" id="contact">
          <div className="contact-cta-card">
            <p className="eyebrow">{t.contact}</p>
            <h2 className="section-title">{t.contactTitle}</h2>
            <p className="section-description">{t.contactText}</p>
            <div className="contact-actions">
              <a className="button primary" href={`mailto:${CONTACT_EMAIL}`}>
                <MailIcon />
                {t.email}
              </a>
              <button type="button" className="button secondary" onClick={handleCopyEmail}>
                {copyStatus === 'copied' ? <CheckIcon /> : <CopyIcon />}
                {copyStatus === 'copied' ? t.emailCopied : t.copyEmail}
              </button>
            </div>
            {copyStatus === 'error' && (
              <p className="copy-toast" role="status">
                {t.copyFailed}
              </p>
            )}

            <div className="social-links">
              <a
                className="social-pill"
                href="https://github.com/yomchala1"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon />
                GitHub
              </a>
              <a
                className="social-pill"
                href="https://www.linkedin.com/in/yomchala1"
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedinIcon />
                LinkedIn
              </a>
              <a
                className="social-pill"
                href="https://t.me/Yomi53"
                target="_blank"
                rel="noopener noreferrer"
              >
                <TelegramIcon />
                Telegram
              </a>
              <a
                className="social-pill"
                href="https://www.facebook.com/yomchala1"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FacebookIcon />
                Facebook
              </a>
            </div>

            <div className="contact-details">
              <div className="contact-detail">
                <PhoneIcon />
                <a href="tel:+251921394946">+251 92 139 4946</a>
              </div>
              <div className="contact-detail">
                <MapPinIcon />
                <span>{t.location}</span>
              </div>
            </div>
            <p className="oromummaa-badge">
              <span className="oromummaa-dot" aria-hidden="true" />
              Oromummaan Dhiiga!
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="logo" href="#home">
          Yomif<span>.</span>
        </a>
        <p>
          © {new Date().getFullYear()} Yomif Chala · {t.footer}
        </p>
        <a className="footer-top-link" href="#home">
          {t.backToTop} <ArrowUpIcon />
        </a>
      </footer>

      <button
        type="button"
        className={showBackTop ? 'back-to-top-fab visible' : 'back-to-top-fab'}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={t.backToTop}
        title={t.backToTop}
      >
        <ArrowUpIcon />
      </button>

      <div className="chat-widget">
        {chatOpen && (
          <div className="chat-panel" role="dialog" aria-label={t.chatTitle}>
            <div className="chat-header">
              <div className="chat-header-info">
                <span className="chat-status-dot" aria-hidden="true" />
                <div>
                  <strong>{t.chatTitle}</strong>
                  <span>{t.chatSubtitle}</span>
                </div>
              </div>
              <button
                type="button"
                className="chat-close-btn"
                onClick={() => {
                  setChatOpen(false)
                  chatToggleRef.current?.focus()
                }}
                aria-label={t.chatClose}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="chat-body">
              <div className="chat-msg assistant">{t.chatWelcome}</div>

              <div className="chat-chips">
                {[t.chatChipProjects, t.chatChipSkills, t.chatChipEducation, t.chatChipContact].map(
                  (chip) => (
                    <button
                      key={chip}
                      type="button"
                      className="chat-chip"
                      onClick={() => sendChatMessage(chip)}
                      disabled={chatLoading}
                    >
                      {chip}
                    </button>
                  )
                )}
              </div>

              {chatMessages.map((msg, index) => (
                <div key={index} className={`chat-msg ${msg.role}`}>
                  {msg.text}
                </div>
              ))}

              {chatLoading && (
                <div className="chat-msg assistant chat-typing" aria-label={t.chatThinking}>
                  <span />
                  <span />
                  <span />
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            <form className="chat-form" onSubmit={handleChatSubmit}>
              <input
                type="text"
                className="chat-input"
                value={chatInput}
                onChange={(event) => setChatInput(event.target.value)}
                placeholder={t.chatPlaceholder}
                maxLength={500}
                aria-label={t.chatPlaceholder}
              />
              <button
                type="submit"
                className="chat-send-btn"
                disabled={chatLoading || !chatInput.trim()}
                aria-label={t.chatSend}
              >
                <SendIcon />
              </button>
            </form>
          </div>
        )}

        <button
          ref={chatToggleRef}
          type="button"
          className={chatOpen ? 'chat-launcher open' : 'chat-launcher'}
          onClick={() => setChatOpen((open) => !open)}
          aria-expanded={chatOpen}
          aria-label={chatOpen ? t.chatClose : t.chatOpen}
        >
          {chatOpen ? <CloseIcon /> : <ChatIcon />}
          {!chatOpen && <span className="chat-launcher-label">{t.chatOpen}</span>}
        </button>
      </div>

      {activeCert && (
        <div
          className="cert-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setActiveCert(null)}
        >
          <div className="cert-modal" onClick={(event) => event.stopPropagation()}>
            <div className="cert-modal-header">
              <div>
                <h3 id="cert-modal-title">{activeCert.title}</h3>
                <p>
                  {activeCert.issuer} · {activeCert.year}
                </p>
              </div>
              <button
                ref={modalCloseBtnRef}
                type="button"
                className="cert-modal-close"
                onClick={() => setActiveCert(null)}
                aria-label={t.closeModal}
              >
                <CloseIcon />
              </button>
            </div>
            <img
              className="cert-modal-img"
              src={activeCert.image}
              alt={`${activeCert.title} — ${activeCert.issuer}`}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default App
