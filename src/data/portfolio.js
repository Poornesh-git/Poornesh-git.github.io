export const profile = {
  name: 'Allam Poornesh',
  role: 'Aspiring AI Product Manager',
  headline: 'Building Products at the Intersection of AI, Technology & Business.',
  introduction:
    'Engineering background. Business-facing experience. AI-driven problem solving. I enjoy understanding customer problems, translating business needs into technology solutions, and exploring products that create meaningful impact.',
  positioning:
    'An engineering professional with hands-on business experience, technical depth in AI and software development, and a passion for identifying customer problems and building impactful products.',
  about: [
    'I am an engineering professional currently working at Blue Star Limited as a Graduate Engineer Trainee while pursuing an MBA at Manipal University Jaipur.',
    'My experience in customer interactions, business development, AMC lifecycle management, and cross-functional coordination has helped me understand how customer needs connect with business objectives.',
    'With a foundation in software development, cloud technologies, data science, and machine learning, I enjoy exploring how technology can solve practical business problems.',
    'My long-term direction is Product Management, particularly AI-driven and technology-enabled products, where I can combine customer understanding, business strategy, and technical knowledge.',
  ],
  roleLabels: [
    'Aspiring AI Product Manager',
    'Associate Product Manager',
    'Product Management',
    'AI & Technology',
  ],
  email: '2200049139ece@gmail.com',
  phone: '+91-9949399834',
  github: 'https://github.com/Poornesh-git',
  linkedIn: 'https://www.linkedin.com/in/poornesh-allam/',
  resumePath: '/Allam_Poornesh_Resume.pdf',
}

export const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Product Experience', href: '#product-experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'PM Journey', href: '#journey' },
  { label: 'AI & Technical', href: '#expertise' },
  { label: 'Research', href: '#research' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const productExperience = [
  {
    label: 'Customer context',
    title: 'Understand what customers need',
    description:
      'Customer requirement analysis, site visits, and conversations about service expectations build practical context around the problems customers are trying to solve.',
  },
  {
    label: 'Business signal',
    title: 'Find the opportunity in the lifecycle',
    description:
      'Reviewing AMC expiry and warranty-to-AMC conversion opportunities connects customer lifecycle needs with business development and retention priorities.',
  },
  {
    label: 'Delivery reality',
    title: 'Coordinate the path to a commitment',
    description:
      'Proposals, commercial discussions, contract activation, order collection, invoicing, and payment follow-up reveal the operational details behind a business decision.',
  },
]

export const projects = [
  {
    id: 'nammavoice',
    title: 'NammaVoice',
    category: 'AI & Civic Technology',
    type: 'Voice-first civic technology',
    problem:
      'Typing a clear civic complaint into a complex form can be a barrier, especially when people prefer to speak in their language or need a simpler mobile experience.',
    audience: 'Citizens reporting local infrastructure issues',
    insight:
      'A voice-first flow can reduce form friction, but users still need to understand, verify, and trust what the system is submitting.',
    solution:
      'A mobile-first civic complaint experience lets people describe an issue in Telugu, Hindi, or English, confirm it by voice, receive a complaint ID, and track its status.',
    features: [
      'Multilingual speech-to-text and text-to-speech',
      'Automatic complaint categorization and hazard prioritization',
      'Locality identification and complaint status tracking',
      'Voice confirmation with typed fallbacks',
      'Civic dashboard for the demonstration workflow',
    ],
    contribution:
      'Designed and built a voice-first prototype for the Build for Bharat challenge, with attention to the reporting journey, language choice, confirmation, accessibility, and trust.',
    technologies: ['React', 'TypeScript', 'Python', 'FastAPI', 'SQLite', 'Docker', 'Browser Speech Recognition'],
    status: 'Challenge prototype',
    limitation:
      'Uses a mock civic backend for demonstration. It does not submit complaints to real government systems or demonstrate real civic impact.',
    links: [{ label: 'View repository', href: 'https://github.com/Poornesh-git/nammavoice' }],
  },
  {
    id: 'service-report-tracker',
    title: 'Service Report Tracker',
    category: 'Internal Business Product',
    type: 'Workflow automation · Enterprise productivity',
    problem:
      'Monthly service-report obligations, PDF submissions, deadlines, and follow-ups can become repetitive when work is spread across manual tracking processes.',
    audience: 'Internal administrators, staff, and channel partners',
    insight:
      'Digitizing the workflow needs more than a submission form: recurring schedules, role boundaries, validation, reminders, and an audit trail all shape reliable operations.',
    solution:
      'An internal web platform for tracking recurring report obligations and managing submissions through role-aware dashboards and workflow support.',
    features: [
      'Monthly obligation tracking and recurring schedules',
      'PDF submission, validation, and status tracking',
      'Role-based access and channel-partner-specific permissions',
      'Admin and staff dashboards, reminders, and email notifications',
      'Audit history, allocation workbook imports, verified backups, and exports',
    ],
    contribution:
      'Built a Django-based workflow product focused on process digitization, access boundaries, operational reliability, and data governance.',
    technologies: ['Python', 'Django', 'SQLite', 'MySQL / TiDB support', 'HTML', 'CSS', 'JavaScript', 'GitHub Actions'],
    status: 'Internal business workflow project',
    limitation:
      'The repository is private; the public portfolio does not expose company-specific records, customer data, internal workflows, or operational metrics. No public demo is linked.',
    links: [{ label: 'Private repository (access required)', href: 'https://github.com/Poornesh-git/ServiceReportWeb' }],
  },
  {
    id: 'email-automation',
    title: 'Business Email Automation',
    category: 'Business Process Automation',
    type: 'Internal productivity',
    problem:
      'Repetitive email-related work can add manual effort to day-to-day business operations.',
    audience: 'Internal business users',
    insight:
      'Useful automation starts by understanding the repeated task and its operating context, then applying technology without exposing sensitive business information.',
    solution:
      'Email automation solutions created to reduce repetitive work and support business operations.',
    features: [
      'Business problem identification',
      'Repetitive workflow analysis',
      'Automation design for an internal operating context',
      'Practical application of technology to a business need',
    ],
    contribution:
      'Identified a repeated business need and developed internal email automation solutions with a focus on practical usability.',
    technologies: ['Internal automation tooling'],
    status: 'Internal business automation experience',
    limitation:
      'Not presented as an externally deployed product. Confidential workflows, addresses, systems, and source code are intentionally omitted.',
    links: [],
  },
  {
    id: 'inventory-forecasting',
    title: 'Inventory Management with Demand Forecasting',
    category: 'Data Products',
    type: 'Predictive analytics',
    problem:
      'Inventory decisions benefit from a clearer view of stock data and likely demand rather than relying only on disconnected historical records.',
    audience: 'Business users making inventory and replenishment decisions',
    insight:
      'Forecasting is most useful when it is connected to accessible inventory data and presented in a form that supports business decisions.',
    solution:
      'An end-to-end inventory analytics platform integrating Azure SQL with Power BI dashboards and demand-forecasting models.',
    features: [
      'Inventory visibility through business intelligence',
      'Demand forecasting with ARIMA and LSTM',
      'Data pipeline integration',
      'Analytics intended to support data-informed decisions',
    ],
    contribution:
      'Developed an analytics project connecting data storage, forecasting methods, and dashboard-based exploration.',
    technologies: ['Python', 'Azure SQL', 'Power BI', 'ARIMA', 'LSTM'],
    status: 'Analytics project',
    limitation: 'No repository or live demo link was provided.',
    links: [],
  },
  {
    id: 'expense-sharing',
    title: 'Expense Sharing Backend System',
    category: 'Software Product',
    type: 'Backend product logic',
    problem:
      'Groups sharing expenses need a dependable way to record who paid, calculate each person’s share, and understand who owes whom.',
    audience: 'People coordinating shared group expenses',
    insight:
      'A useful expense product must make split rules explicit and turn many individual balances into understandable settlements.',
    solution:
      'A RESTful backend that tracks expenses, supports common split types, calculates balances, and simplifies settlements.',
    features: [
      'Equal, exact, and percentage-based splits',
      'Expense tracking and balance calculation',
      'Automatic balance simplification',
      'REST APIs and database integration',
    ],
    contribution:
      'Implemented the backend and expense-splitting logic with emphasis on clear rules and useful settlement outcomes.',
    technologies: ['Python', 'Flask', 'MySQL', 'REST APIs'],
    status: 'Backend project',
    limitation: 'No repository or live demo link was provided.',
    links: [],
  },
  {
    id: 'human-activity-recognition',
    title: 'Multimodal Human Activity Recognition',
    category: 'AI Research',
    type: 'Machine learning · Academic research',
    problem:
      'Recognizing human activity from multiple modalities requires combining complementary visual and skeletal signals while handling limited, imbalanced data.',
    audience: 'Researchers and practitioners exploring multimodal activity recognition',
    insight:
      'The work explores how video and skeleton/bone-vector representations can be fused, and how linear attention can support the model architecture.',
    solution:
      'A multimodal approach combining a VideoMAE V2 backbone, skeleton and bone-vector embeddings, a STAR Transformer, and Linformer-based linear attention.',
    features: [
      'Hybrid multimodal fusion',
      'VideoMAE V2 visual backbone',
      'Skeleton and bone-vector embeddings',
      'STAR Transformer with Linformer attention',
      'HOJ3D evaluation using subject-wise 5-fold cross-validation',
      'Consideration of small-data and class-imbalance settings',
    ],
    contribution:
      'Co-authored the published research. The described architecture and methods are shared research work; no sole-lead claim is made.',
    technologies: ['VideoMAE V2', 'STAR Transformer', 'Linformer attention', 'HOJ3D'],
    status: 'Published in IEEE Access',
    limitation: 'Research results and authorship should be interpreted from the linked publication.',
    links: [
      {
        label: 'Read IEEE publication',
        href: 'https://doi.org/10.1109/ACCESS.2026.3717226',
      },
    ],
  },
]

export const caseStudyFields = [
  'Problem Statement',
  'Target Audience',
  'User Personas',
  'User Research',
  'Market Analysis',
  'Competitive Landscape',
  'User Pain Points',
  'Proposed Solution',
  'Product Vision',
  'PRD',
  'User Stories',
  'Functional Requirements',
  'Non-Functional Requirements',
  'Prioritization',
  'Product Roadmap',
  'Success Metrics',
  'KPIs',
  'Risks and Trade-offs',
  'Learnings',
]

export const journey = {
  completed: {
    title: 'Completed work',
    description:
      'Built and contributed to the projects featured here, including civic voice technology, enterprise workflow digitization, business automation, predictive analytics, and published AI research.',
    note: 'These are project and research artifacts—not completed PM case studies.',
  },
  inProgress: {
    title: 'Work in progress',
    description:
      'Developing a product perspective through customer requirement analysis, lifecycle conversations, business development, and coordination across service and commercial teams.',
    note: 'This is transferable business experience, not formal product ownership.',
  },
  planned: [
    {
      title: 'Discovery & market assessment',
      description: 'Product discovery exercises, user research, competitor analysis, and market research.',
      status: 'Coming Soon',
    },
    {
      title: 'Product definition & strategy',
      description: 'Product case studies, PRDs, AI product concepts, and product strategy.',
      status: 'Coming Soon',
    },
    {
      title: 'Prioritization, roadmaps & metrics',
      description: 'Prioritization frameworks, roadmap creation, experiments, metrics, and KPI design.',
      status: 'Coming Soon',
    },
  ],
}

export const skills = {
  product: {
    title: 'Product & customer',
    label: 'Transferable experience',
    items: [
      'Customer requirement analysis',
      'Customer problem understanding',
      'Business analysis',
      'Stakeholder management',
      'Customer retention',
      'Cross-functional collaboration',
      'Commercial thinking',
      'Operational excellence',
      'Business strategy exposure',
    ],
  },
  learning: {
    title: 'PM craft in progress',
    label: 'Learning focus',
    items: [
      'Product discovery',
      'Product strategy',
      'PRD development',
      'User research',
      'Product metrics',
      'Prioritization',
    ],
  },
  business: {
    title: 'Business',
    label: 'Professional exposure',
    items: [
      'Customer relationship management',
      'Business development',
      'AMC lifecycle management',
      'Contract negotiations',
      'Customer retention',
      'Cross-functional coordination',
      'Business operations',
    ],
  },
  aiData: {
    title: 'AI & data',
    label: 'Technical foundation',
    items: [
      'Machine learning',
      'Deep learning',
      'Generative AI',
      'Predictive analytics',
      'ARIMA',
      'LSTM',
      'Vision Transformers',
      'Data analytics',
    ],
  },
  technology: {
    title: 'Technology',
    label: 'Technical foundation',
    items: [
      'Python',
      'Java',
      'SQL',
      'React',
      'TypeScript',
      'FastAPI',
      'Django',
      'Flask',
      'REST APIs',
      'Microsoft Azure',
      'Azure SQL',
      'Azure Data Factory',
      'Power BI',
      'Git / GitHub',
    ],
  },
}

export const publication = {
  title: 'Enhanced Multi-Modal Human Activity Recognition Using STAR Transformer with Linformer Attention',
  publisher: 'IEEE Access',
  date: '27 July 2026',
  doi: '10.1109/ACCESS.2026.3717226',
  link: 'https://doi.org/10.1109/ACCESS.2026.3717226',
  summary:
    'Co-authored research exploring multimodal human activity recognition through video and skeletal representations, hybrid fusion, and linear attention.',
  methods: [
    'VideoMAE V2 backbone',
    'Skeleton and bone-vector embeddings',
    'STAR Transformer',
    'Linformer-based linear attention',
    'HOJ3D dataset and subject-wise 5-fold cross-validation',
    'Small-data and class-imbalanced learning',
  ],
}

export const experience = {
  role: 'Graduate Engineer Trainee',
  company: 'Blue Star Limited',
  location: 'Hyderabad, Telangana, India',
  period: 'July 2026 – Present',
  summary:
    'A business-facing role across customer experience, AMC sales, business development, contract management, and service operations.',
  responsibilities: [
    'Analyze customer requirements and visit customers to understand their expectations.',
    'Review AMC expiry data and identify warranty-to-AMC conversion and business-development opportunities.',
    'Support customer lifecycle management, retention, strategic prospecting, and tender participation.',
    'Develop proposals, participate in commercial negotiations, and support contract finalization and activation.',
    'Coordinate with Area Heads, Regional Heads, CBO, and service teams across customer and business needs.',
    'Support order collection, invoicing, payment follow-ups, and related commercial operations.',
  ],
  productLens:
    'This experience strengthens customer discovery, business analysis, stakeholder management, commercial thinking, and operational understanding. It does not constitute formal product ownership.',
  capabilities: [
    'Customer discovery',
    'Customer problem understanding',
    'Stakeholder management',
    'Business analysis',
    'Data-informed decisions',
    'Business strategy',
    'Customer retention',
    'Cross-functional collaboration',
    'Commercial thinking',
    'Operational excellence',
  ],
}

export const education = [
  {
    qualification: 'MBA',
    institution: 'Manipal University Jaipur',
    period: 'September 2026 – Present',
    context: 'Building foundations in business strategy, management, and decision-making.',
  },
  {
    qualification: 'B.Tech · Electronics and Communication Engineering',
    institution: 'KL University',
    period: 'August 2023 – May 2026',
    result: '88% academic aggregate',
    context:
      'Data Science & Big Data Analytics specialization with foundations in engineering, software, data, and machine learning.',
  },
]

export const certifications = [
  { title: 'Microsoft Azure Fundamentals', detail: 'AZ-900', issuer: 'Microsoft' },
  { title: 'Salesforce AI Associate', detail: '', issuer: 'Salesforce' },
  { title: 'Wipro TalentNext', detail: 'Java Full Stack Development', issuer: 'Wipro' },
  { title: 'AI & ML using Python', detail: 'Level 1', issuer: '' },
  { title: 'AI & ML using Python', detail: 'Level 2', issuer: '' },
  { title: 'Innovation Management', detail: '', issuer: 'Erasmus University Rotterdam' },
  { title: 'Lean Six Sigma', detail: 'Yellow Belt', issuer: '' },
]
