import type {
  NavItem,
  Testimonial,
  Stat,
  SocialLink,
  Milestone,
} from '@/types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projects', href: '#impact' },
  { label: 'Collaboration', href: '#testimonials' }, // ✅ Added here
  { label: 'Contact', href: '#contact' },
];

export const HERO = {
  name: 'Mohamed Elyes Azher',
  category: 'Management · Quality · Operations · Engineering',
  headline: {
    line1: 'Quality Engineering',
    line2: 'Technical Expertise',
  },
  statement:
    'I bridge international supplier representation, automotive quality engineering and technical problem-solving. Combining industrial field experience with multidisciplinary engineering expertise, I drive customer quality, coordinate complex investigations and connect technical solutions with operational objectives.',
  currentRole: {
    title: 'Resident Engineer | Company Representative',
    meta: '· Tianma Microelectronics',
    detail: 'Automotive Display Technology',
  },
  primaryCta: 'Explore My Experience',
  secondaryCta: 'Download CV',
  bottom: {
    scroll: 'Scroll',
    index: '01 / 10',
  },
};

export const ABOUT_ME = {
  label: 'Beyond the job title',
  headline: 'An Engineer by Foundation.',
  subheadline: 'Quality Specialist by Experience.',
  intro: [
    'My professional foundation combines Electrical & Electronic Engineering with advanced studies in Computer Engineering, complemented by practical experience in automotive quality and industrial operations.',
    'Through international supplier representation at customer manufacturing site, I work at the intersection of customer and supplier operations, coordinating stakeholders, managing quality concerns and driving technical investigations, containment and corrective actions.',
    'Behind my quality experience lies strong technical depth. My expertise spans automotive display technology, electronics, microelectronics and embedded systems, enabling me to understand product-level challenges and connect findings with customer requirements and quality objectives.',
  ],
};

export const PHILOSOPHY = {
  label: 'My Philosophy',
  headline: ['Quality First.', 'Engineering at the Core.'],
  body: [
    'Quality goes beyond meeting requirements. It requires understanding products, identifying root causes and making informed decisions. I believe technical expertise is essential to effective quality management, engineering analysis, customer expectations and manufacturing objectives.',
  ],
  signature: 'Mohamed Elyes Azher',
};

export const WHAT_I_BRING = {
  label: 'What I Bring',
  cards: [
    {
      title: 'International Representation',
      description:
        'Representing international suppliers within customer organizations, building trusted partnerships, aligning expectations and strengthening customer–supplier collaboration.',
      icon: 'Globe',
    },
    {
      title: 'Quality Management',
      description:
        'Driving product and customer quality through structured problem-solving, complaint management, root cause analysis and effective corrective actions.',
      icon: 'ShieldCheck',
    },
    {
      title: 'Operations & Execution',
      description:
        'Turning priorities into results through cross-functional coordination, efficient field operations, disciplined follow-up and reliable execution.',
      icon: 'ClipboardList',
    },
    {
      title: 'Technical Depth',
      description:
        'Combining electrical, electronics, embedded systems and computer engineering knowledge to understand complex products, investigate failures and deliver practical technical solutions.',
      icon: 'CircuitBoard',
    },
  ],
};

export const JOURNEY = {
  label: 'My Journey',
  headline: ['From Education to Impact'],
  intro: 'A journey shaped by curiosity, discipline, and continuous growth from engineering fundamentals to real-world responsibility.',
  closing: {
    label: '',
    headline: 'Different Steps  →  Same Goal',
  },

  pillars: [
    {
      icon: 'IconSchoolFilled',
      title: 'Education',
      description: 'Build the foundation',
    },
    {
      icon: 'IconSettingsFilled',
      title: 'Experience',
      description: 'Turn knowledge into value',
    },
    {
      icon: 'IconUserStar',
      title: 'Leadership',
      description: 'Drive greater impact',
    },
  ],

  milestones: [
    {
      id: '01',
      side: 'left',
      type: 'education',
      typeLabel: "",
      icon: 'IconSchoolFilled',
      date: '2021 – 2024',
      title: "",
      subtitle: 'ISET Nabeul',
      subtitleUrl: 'https://isetn.rnu.tn/',
      detail: "Bachelor's Degree: Electrical & Electronics Engineering",
      description:
        'My engineering foundation began here, Building a strong foundation in electrical systems, electronic circuits, embedded systems, microcontrollers, automation and control engineering. This stage developed my hardware and programming fundamentals, preparing me to explore broader areas of computer and software engineering.',
      image: 'iset-nabeul.jpg',
    },
    {
      id: '02',
      side: 'right',
      type: 'education',
      typeLabel: "",
      icon: 'IconSchoolFilled',
      date: 'Sep 2024 – Present',
      title: "Engineering Degree",
      subtitle: 'ITEAM University',
      subtitleUrl: 'https://iteam-univ.tn/',
      detail: 'MSC: Computer Science Engineering',
      description:
        'Building on my hardware engineering foundation, I expanded into software engineering, programming, system architecture, databases, AI and modern computing technologies, broadening my expertise from hardware and embedded systems to advanced software-driven solutions for real-world challenges.',
      image: 'iteam.jpg',
      current: true,
    },
    {
      id: '03',
      side: 'left',
      type: 'work',
      typeLabel: '',
      icon: 'IconBriefcaseFilled',
      date: 'Sep 2024 – Feb 2025',
      title: 'Electrical Engineer',
      subtitle: 'ETELEC',
      subtitleUrl: 'https://www.etelec.com.tn/',
      detail: 'Electrical engineer',
      description:
        'At ETELEC, I applied my electrical engineering knowledge to industrial projects, combining technical coordination, project planning, cost estimation and stakeholder management. This experience strengthened my understanding of field operations, project execution and multidisciplinary collaboration.',
      image: 'etelec.jpg',
    },
    {
      id: '04',
      side: 'right',
      type: 'work',
      typeLabel: '',
      icon: 'IconBriefcaseFilled',
      date: 'Feb 2025 – JUN 2026',
      title: '4-CE | Supplier Representative at Visteon Tunisia',
      subtitle: 'HannStar Display corporation',
      subtitleUrl: 'https://www.hannstar.com/',
      detail: 'Resident Engineer',
      description: 'At HannStar Display Corporation, I represented an international automotive display supplier at Visteon, managing customer relations, field quality, technical investigations and cross-functional coordination. This role strengthened my expertise in automotive display technology, supplier representation and customer-focused problem-solving.',
      image: 'visteon.jpg',
    },
    {
      id: '05',
      side: 'left',
      type: 'work',
      typeLabel: '',
      icon: 'IconBriefcaseFilled',
      date: 'July 2026 – Present',
      title: 'Resident Engineer',
      subtitle: 'Tianma Microelectronics',
      subtitleUrl: 'https://www.tianma.eu/',
      detail: 'Resident engineer',
      description:
        'At Tianma Microelectronics, I continued developing my expertise in automotive display technology, strengthening supplier representation, customer engagement and field quality management while handling technical challenges and coordinating with customer and supplier teams in a demanding automotive environment.',
      image: 'visteon 1.jpg',
      current: true,
    },
  ],
};

export const CORE_EXPERTISE = {
  // ═══ SECTION HEADER (LAYER 01 — MANAGEMENT) ═══
  label: 'Core Expertise',
  number: '05',
  countLabel: '10 Capabilities',
  headline: 'Quality through structured responsibility.',
  intro:
    'Combining customer relations, quality management and technical expertise to bridge engineering requirements, supplier commitments and customer expectations.',
  heroImage: 'management-hero.jpg',
  keywords: ['Coordinate', 'Align', 'Deliver'],

  // ═══ MANAGEMENT CAPABILITIES ═══
  management: {
capabilities: [
    {
      title: 'Stakeholder Management',
      description:
        'Building and maintaining effective relationships with internal teams, customers, suppliers and management to align expectations and achieve shared goals.',
      icon: 'Handshake',
    },
    {
      title: 'Customer Relationship Management',
      description:
        'Acting as a trusted customer interface, understanding customer needs, maintaining open communication and strengthening long-term business relationships.',
      icon: 'Users',
    },
    {
      title: 'Field Quality Assessment',
      description:
        'Evaluating product and process quality in manufacturing environments, assessing defects, identifying quality risks and supporting appropriate corrective actions.',
      icon: 'ShieldCheck',
    },
    {
      title: 'Escalation & Crisis Management',
      description:
        'Handling critical quality and operational situations, prioritizing urgent issues, coordinating immediate responses and driving resolution under high pressure.',
      icon: 'AlertTriangle',
    },
    {
      title: 'Cross-Functional Coordination',
      description:
        'Connecting customer and supplier departments, coordinating engineering, quality, production and logistics teams to ensure effective issue resolution.',
      icon: 'Network',
    },
    {
      title: 'Customer Complaint Management',
      description:
        'Managing customer complaints from initial assessment through investigation, corrective actions, follow-up and formal closure of each reported case.',
      icon: 'MessageSquareWarning',
    },
    {
      title: 'Operational Management',
      description:
        'Organizing field activities, monitoring execution, managing priorities and ensuring that operational commitments and customer requirements are consistently met.',
      icon: 'ClipboardList',
    },
    {
      title: 'Technical Judgment & Analysis',
      description:
        'Applying engineering knowledge and technical evidence to assess product behavior, investigate failures, evaluate risks and support informed decision-making.',
      icon: 'Microscope',
    },
  ],
  },



  // ═══ LAYER 02 — TECHNICAL ═══
  technical: {
    layerLabel: 'Layer 02 · Technical Leverage',
    label: 'Technical Leverage',
    number: '06',
    countLabel: '6 Domains',
    headline: 'Technical depth.',
    subheadline: 'Management perspective.',
    intro:
      'Engineering knowledge spans six interconnected disciplines, providing the technical foundation that enables better decisions, stronger systems and greater impact.',
    heroImage: 'technical-hero.jpg',
    keywords: ['Analyze', 'Design', 'Implement', 'Optimize'],
    closing: 'The leverage behind the leadership.',
    domains: [
{
  id: 'quality',
  number: '05',
  title: 'Quality Engineering',
  intro:
    'Applying structured quality methods to assess risks, investigate failures, resolve customer issues and improve product and process performance.',
  capabilities: [
    'Failure Analysis',
    'Root Cause Analysis',
    'Corrective and Preventive Action',
    '8D Problem Solving',
    'Failure Mode and Effects Analysis',
    'SPC & MSA',
    'Control Plans',
    'Process Flow',
    'Quality Assurance',
    'Quality Control',
    'PPAP/APQP',
    'Quality Standards',
  ],
  tools: [
    { name: 'FTA', icon: 'FileText' },
    { name: '5 Why / Ishikawa', icon: 'HelpCircle' },
    { name: 'Poka-Yoke', icon: 'ShieldCheck' },
    { name: '5S ', icon: 'ListChecks' },
    { name: 'PDCA / Kaizen', icon: 'RefreshCw' },
    { name: 'Lean / Six Sigma', icon: 'TrendingUp' },
    { name: 'Gauge R&R', icon: 'Ruler' },
    { name: 'IATF 16949', icon: 'FileSpreadsheet' },
    { name: 'ISO 9001', icon: 'Network' },
    { name: 'VDA 6.3', icon: 'Calculator' },
  ],
},
{
  id: 'display',
  number: '04',
  title: 'Display Technology',
  intro:
    'Understanding display architectures, electro-optical principles and semiconductor technologies to evaluate performance, investigate defects and support automotive display systems.',
  capabilities: [
    'Active matrix Architecture',
    'a-Si TFT Technology',
    'LC Optics & Modulation',
    'Electro-Optical Characteristics',
    'RGB Color Filters',
    'Polarization & BLU Topology',
    'Matrix Addressing',
    'In-Cell Touch Sensing',
    'Display ICs & TDDI',
    'CMOS & Mixed-Signal',
    'Micro-Interconnects(Fan-Out / WLP)',
    'Automotive Display sustems',
  ],
  tools: [
    { name: 'Optical Microscope', icon: 'Microscope' },
    { name: 'Spectrophotometer', icon: 'Palette' },
    { name: 'Luminance Meter', icon: 'Sun' },
    { name: 'AOI', icon: 'ScanEye' },
    { name: 'Display Test Jig', icon: 'MonitorCheck' },
    { name: 'Probe Station', icon: 'CircleDot' },
    { name: 'Parameter Analyzer', icon: 'Activity' },
    { name: 'X-Ray Inspection', icon: 'Radiation' },
    { name: 'FTIR/Raman', icon: 'Waves' },
    { name: 'IEC 61747', icon: 'BookOpen' },
  ],
},
{
  id: 'hardware',
  number: '03',
  title: 'Hardware Engineering',
  intro:
    'Hardware design and Analyzing from electronic circuits, hardware architectures and electrical systems through engineering principles, component-level assessment, testing and validation.',
  capabilities: [
    'Analog & Digital Electronics',
    'Power Electronics',
    'Circuit Design & Analysis',
    'Microelectronics & Semiconductor',
    'PCB Development',
    'High-Speed Interfaces',
    'Signal Integrity',
    'Control & Regulation Systems',
    'Actuators & Sensors',
    'Mechanical-Electronic Integration',
    'Electrical System & Power Distribution',
    'Testing & Failure Analysis',
  ],
  tools: [
    { name: 'Altium Designer', icon: 'Layout' },
    { name: 'MATLAB', icon: 'Calculator' },
    { name: 'Oscilloscope', icon: 'Activity' },
    { name: 'Digital Multimeter', icon: 'Ruler' },
    { name: 'Logic Analyzer', icon: 'BarChart' },
    { name: 'Spectrum Analyzer', icon: 'Radar' },
    { name: 'Bench Power Supply', icon: 'Zap' },
    { name: 'Optical Measurement', icon: 'Eye' },
    { name: 'AutoCAD Electrical', icon: 'Ruler' },
    { name: 'SolidWorks', icon: 'Box' },
  ],
},
{
  id: 'embedded',
  number: '02',
  title: 'Embedded Systems',
  intro:
    'Understanding embedded architectures, firmware and real-time systems to support hardware-software integration, connected devices and automotive applications.',
  capabilities: [
    'Sensor Integration & Data Acquisition',
    'Automotive Networks & ECU',
    'Drivers & HAL',
    'SoC & Firmware Development',
    'Low-Level Embedded',
    'Real-Time Operating System',
    'HW/SW Integration',
    'FuSa / BIST',
    'Communication Interfaces & Protocols',
    'Wireless Connectivity',
    'IoT & Edge Computing',
    'Edge AI & Computer Vision',  
  ],
  tools: [
    { name: 'STM32 / ESP32', icon: 'Cpu' },
    { name: 'I²C / SPI / UART', icon: 'Network' },
    { name: 'CAN / CAN FD', icon: 'Bus' },
    { name: 'LVDS / GMSL', icon: 'Cable' },
    { name: 'CANalyzer / CANoe', icon: 'Activity' },
    { name: 'FreeRTOS', icon: 'Settings' },
    { name: 'C/C++ & Linux', icon: 'Code' },
    { name: 'QML / Qt', icon: 'Layout' },
    { name: 'MQTT / HTTP', icon: 'Radio' },
    { name: 'Python', icon: 'FileCode' },
  ],
},
{
  id: 'software',
  number: '01',
  title: 'Computer Science',
  intro:
    'Developing software-driven solutions through programming, system architecture, artificial intelligence, data engineering and modern computing technologies.',
  capabilities: [
    'OS & Administration',
    'Systems Programming',
    'Virtualization',
    'Cloud Computing',
    'Data Analytics & Processing',
    'AI & Machine Learning',
    'Software Architecture & OOP',
    'Full-Stack Development',
    'API Development',
    'DB Engineering',
    'Cybersecurity Fundamentals',
    'DevOps & CI/CD',
  ],
  tools: [
    { name: 'Python/Java', icon: 'Code' },
    { name: 'JavaScript/TypeScript', icon: 'Braces' },
    { name: 'Spring Boot', icon: 'Leaf' },
    { name: 'Angular/React', icon: 'Atom' },
    { name: 'Node.js', icon: 'Hexagon' },
    { name: 'SQL / NoSQL', icon: 'Database' },
    { name: 'Git/Docker', icon: 'GitBranch' },
    { name: 'TensorFlow/PyTorch', icon: 'Network' },
    { name: 'Pandas / NumPy', icon: 'Table' },
    { name: 'Power BI', icon: 'ChartColumn' },
  ],
},
    ],
  },
};

export const IMPACT = {

label: 'Projects',
headline: 'Engineering Ideas Into Real-World Solutions',
intro:
  'From automotive displays to industrial systems and intelligent applications, these projects showcase my engineering expertise and ability to turn technical challenges into practical solutions.',
tagline: [
  '',
],

cards: [
  {
    title: 'Renault – Petrol Instrument Cluster',
    context: [
      { name: 'HannStar', url: 'https://www.hannstar.com/' },
      { name: 'Visteon Tunisia', url: 'https://www.visteon.com/' }
    ],
    image: 'renault-3-5.jpg',
    description:
      'Supported field quality monitoring of HannStar 3.5-inch TFT-LCD modules integrated into Renault petrol instrument clusters at Visteon. Activities included defect assessment, customer complaint handling, technical investigations, containment coordination and sorting supervision to support production quality.',
    keyArea:
      'Field Quality Monitoring | Customer Complaint Management | Failure Analysis | Defect Assessment & Containment | Sorting Operations | Production Quality',
  },
  {
    title: 'Renault – Center Touchscreen Display',
    context: [
      { name: 'HannStar', url: 'https://www.hannstar.com/' },
      { name: 'Visteon Tunisia', url: 'https://www.visteon.com/' }
    ],
    image: 'renault-10-1.jpg',
    description:
      'Supported customer quality activities for HannStar 10.1-inch In-Cell Touch display modules integrated into Renault center display systems at Visteon. Work included complaint handling, technical investigations, software update follow-up, processor design-change coordination and validation follow-up with customer teams.',
    keyArea:
      'Field Quality Monitoring | Customer Complaint Management | Failure Analysis | Defect Assessment & Containment | Sorting Operations | Production Quality',
  },
  {
    title: 'Stellantis – Petrol Instrument Cluster',
    context: [
      { name: 'Tianma', url: 'https://www.tianma.eu/' },
      { name: 'Visteon Tunisia', url: 'https://www.visteon.com/' }
    ],
    image: 'stellantis-10-25.jpg',
    description:
      'Supported customer-facing quality activities for Tianma 10.25-inch display modules integrated into Stellantis instrument clusters at Visteon. Work focused on field quality monitoring, product assessment, technical issue follow-up and coordination between customer and supplier teams to support production quality.',
    keyArea:
      'Field Quality Monitoring | Customer Complaint Management | Defect Assessment & Containment | Sorting Operations | Production Quality',
  },
  {
    title: 'Sorting Operations',
    context: [
      { name: '4-CE', url: '#' },
      { name: 'Visteon Tunisia', url: 'https://www.visteon.com/' }
    ],
    image: 'sorting-operations.jpg',
    description:
      'Coordinated customer-site sorting operations to maintain product quality and production continuity. Responsibilities included supervising inspection activities, verifying control methods, aligning customer and supplier teams, monitoring sorting progress and supporting consistent execution of agreed quality requirements.',
    keyArea:
      'Sorting Operations Coordination | On-Site Supervision | Inspection Method Verification | Customer-Supplier Coordination | Quality Control | Progress Monitoring',
  },
  {
    title: 'TFT-LCD Bench Testing System',
    context: [
      { name: 'Automate', url: '#' }
    ],
    image: 'Bench.jpg',
    description:
      'Developed a LCM testing system combining electronic measurement with embedded test control to power, evaluate and diagnose display modules. The system supported electrical measurements, automated testing and failure detection, with results linked to the sorting application.',
    keyArea:
      'Electronic Circuit Design | Embedded Test Control | TFT-LCD Light-Up | Electrical Measurement | Automated Testing | Failure Detection & Diagnostics',
  },
  {
    title: 'Complaint Management Application',
    context: [
      { name: 'Industrial Quality Management ', url: '#' }
    ],
    image: '2.jpg',
    description:
      'Developed an application to centralize sorting operations and customer complaint management. Features included complaint registration, inspection progress tracking, action monitoring and reporting, improving operational visibility, and helping quality teams coordinate activities through a shared workflow.',
    keyArea:
      'Complaint Registration | Sorting Progress Tracking | Inspection Management | Corrective-Action Monitoring | Operational Reporting | Quality Data Management',
  },
  {
    title: 'AI-Integrated Industrial ERP',
    context: [
      { name: 'Industrial ', url: '#' }
    ],
    image: '3.jpg',
    description:
      'Developed an AI-integrated industrial ERP solution combining business process management, operational data and inventory control. Predictive inventory capabilities supported demand forecasting, stock monitoring and resource planning, helping organize information and provide a stronger operational decisions.',
    keyArea:
      'Industrial ERP | Business Process Management | Inventory Management | Predictive Analytics | Demand Forecasting | Operational Data Management',
  },
  {
    title: 'MEL 21 – Autonomous Mobile Robot',
    context: [
      { name: 'Autonomous Navigation, ', url: '#' }
    ],
    image: 'ros2-robot.jpg',
    description:
      'Developed an autonomous mobile robotics project integrating navigation, environmental perception and object manipulation. The system combined mapping and path planning with object detection, recognition and localization, alongside robotic grasping and handling, to demonstrate autonomous operation.',
    keyArea:
      'Autonomous Navigation | Environment Mapping | Path Planning | Object Detection & Recognition | Object Localization | Robotic Grasping & Handling',
  },
  {
    title: 'MISFAT – Industrial Plant',
    context: [
      { name: 'ETELEC', url: '#' },
      { name: 'MISFAT', url: '#' }
    ],
    image: 'misfat-project.jpg',
    description:
      'Contributed to electrical and network infrastructure delivery for the MISFAT industrial plant, supporting technical design, installation coordination and on-site execution. Coordinated with customer representatives and contractors to align activities, monitor progress and support reliable project delivery.',
    keyArea:
      'Electrical System Design | Network Infrastructure | Electrical Installation | Network Deployment | Protection Systems | Project Coordination',
  },
  {
    title: 'Smart Military Building ',
    context: [
      { name: 'ETELEC', url: '#' },
      { name: 'Air Force Facility', url: '#' }
    ],
    image: 'smart-military-building.jpg',
    description:
      'Contributed to electrical, network and integrated building systems delivery for a smart military facility, supporting technical design, installation and commissioning. Coordinated contractors across disciplines and supported integration of building automation, fire detection, access control and protection systems.',
    keyArea:
      'Electrical System Design | Network Infrastructure | Building Automation | Fire Detection Systems | Access Control & Security | Protection Systems',
  },
],

};
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Elyes demonstrated the ability to handle critical customer situations with composure and responsibility. His ability to prioritize issues, facilitate communication and drive follow-up under pressure was a valuable asset to our collaboration.",
    name: 'Zhang Yan',
    role: 'Customer Quality Engineer',
    company: 'Tianma Microelectronics',
    initials: 'ZY',
  },
  {
    quote:
      "Elyes demonstrated a strong ability to approach product issues through technical assessment and evidence-based analysis. His understanding of display products and attention to detail supported constructive collaboration on field quality matters.",
    name: 'Aymen Chebbi',
    role: 'Advanced Quality Engineer',
    company: 'Visteon',
    initials: 'AC',
  },
  {
    quote:
      "As HannStar's Resident Engineer at Visteon, Elyes was our direct supplier contact on customer-site quality matters. His accessibility, responsiveness and understanding of customer requirements made collaboration effective.",
    name: 'Samir Mkaidia',
    role: 'Supplier Quality Engineer',
    company: 'Visteon',
    initials: 'SM',
  },
  {
    quote:
      "Elyes played an important role in supporting HannStar's automotive display activities at Visteon. His presence at the customer site gave valuable visibility into production conditions, requirements and ongoing technical topics.",
    name: 'CM Sung',
    role: 'Project Manager',
    company: 'HannStar Display Corporation',
    initials: 'CS',
  },
  {
    quote:
      "Elyes demonstrated a structured and technically grounded approach to customer quality issues. His ability to connect field observations with supplier-side analysis contributed to more effective investigations and issue resolution.",
    name: 'Joshua Su',
    role: 'Senior Customer Quality Engineer',
    company: 'HannStar Display Corporation',
    initials: 'JS',
  },
  {
    quote:
      "Elyes represented HannStar at Visteon's manufacturing site as a direct interface between customer and supplier teams. His ability to work within the customer's environment helped strengthen communication and support timely resolution.",
    name: 'Kimshao',
    role: 'Customer Quality Engineer',
    company: 'HannStar Display Corporation',
    initials: 'K',
  },
  {
    quote:
      "Elyes demonstrated strong technical expertise, and a structured approach to problem-solving at 4-CE. His ability to investigate defects and apply effective quality methods made him a valuable collaborator. His technical judgment to quality stood out.",
    name: 'Marouen Charrabi',
    role: 'Quality Control & Sorting Colleague',
    company: '4-CE',
    initials: 'MC',
  },
  {
quote:
  "Elyes demonstrated solid technical knowledge, a proactive attitude and good coordination skills throughout his work at ETELEC. His ability to adapt to field requirements and work effectively with different stakeholders was consistently evident.",
    name: 'Onsa Benstolta',
    role: 'Project Manager',
    company: 'ETELEC',
    initials: 'OB',
  },
  {
    quote:
      "Elyes demonstrated strong engineering capabilities, analytical thinking and a proactive approach through his MEL 21 graduation project and his experience at ETELEC. His versatility and commitment reflect real potential as an engineer.",
    name: 'Afif Sadok Souabni',
    role: 'General Director',
    company: 'ETELEC',
    initials: 'AS',
  },
  {
    quote:
      "Elyes worked on the MEL 21 autonomous mobile robotics project with strong engineering skills and problem-solving abilities. His commitment and ability to learn independently reflected great potential as an engineer.",
    name: 'Fethi Jdey',
    role: 'Engineering Mentor',
    company: 'ETELEC',
    initials: 'FJ',
  },
{
  quote:
    "Elyes demonstrated a proactive mindset and analytical thinking during his internship at Corail Technology. His commitment, adaptability and willingness to learn made him special, and I wish him continued success in his professional journey.",
  name: 'Anis Belgacem',
  role: 'Project Manager',
  company: 'Corail Technology',
  initials: 'AB',
},
{
  quote:
    "Elyes demonstrated strong technical curiosity, a proactive attitude and a genuine willingness to learn during his internship. His understanding to technical challenges made a positive impression, and he has the potential to grow into a capable engineer.",
  name: 'Mohamed Chebbi',
  role: 'General Director',
  company: 'ETGEI',
  initials: 'MC',
},
];
export const STATS: Stat[] = [];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'X', href: '#' },
  { label: 'Dribbble', href: '#' },
];
export const SITE = {
  name: 'Mohamed Elyes Azher',
  tagline: 'Leadership First. Engineering as Leverage.',
  email: 'azherelyes@gmail.com',
  location: 'Tunis · Tunisia',
  availability: 'Open to management opportunities',
  description: 'Management · Quality · Operations · Engineering',
};
