export const personalInfo = {
  name: "Pooja Prahallad",
  title: "Senior Software Quality Assurance Analyst",
  tagline: "9+ years of SQA excellence across Banking, Insurance, and Telecom — specializing in API validation, automation, and SQL data integrity.",
  summary:
    "Results-driven SQA professional with over 9 years of experience delivering robust functional, regression, and integration testing for high-stakes enterprise applications. Expert in API validation using Postman and REST Assured, with a deep specialization in financial risk and lending workflows. Proven track record of bridging engineering and product teams through clear defect documentation and proactive risk assessment.",
  aiSummary:
    "I'm Pooja's AI assistant. She's a Senior SQA Analyst with 9+ years of experience in the banking and insurance sectors. She's an expert in API testing, test automation, and complex SQL data validation. Ask me anything about her career journey!",
  location: "Charlotte, NC",
  linkedin: "https://www.linkedin.com/in/pooja-prahallad-4b0aa524/",
  github: "https://github.com/ppoojaprahallad",
  email: "ppooja5569@gmail.com",
};

export const stats = [
  { value: "9+", label: "Years Experience" },
  { value: "15+", label: "Platforms Validated" },
  { value: "3", label: "Industry Domains" },
  { value: "500+", label: "Bugs Identified" },
];

export const skillCategories = [
  {
    name: "API & Integration",
    icon: "🔗",
    color: "#06b6d4",
    skills: [
      "Postman",
      "REST Assured",
      "SoapUI",
      "Swagger",
      "JSON/XML Payload Validation",
      "Status Code Analysis",
      "Auth Flow Testing",
      "Kafka Queue Validation",
    ],
  },
  {
    name: "Automation Frameworks",
    icon: "🤖",
    color: "#6366f1",
    skills: [
      "Selenium WebDriver",
      "Karate",
      "Cucumber / BDD",
      "TestNG",
      "JUnit",
      "BDD-QMetry",
      "Java / JavaScript",
      "Page Object Model",
    ],
  },
  {
    name: "Databases & Tools",
    icon: "🗄️",
    color: "#10b981",
    skills: [
      "Oracle SQL",
      "MySQL",
      "MS SQL Server",
      "Data Reconciliation",
      "Data Lineage Testing",
      "Azure DevOps",
      "JIRA / HP ALM",
      "Jenkins",
    ],
  },
  {
    name: "Domain Expertise",
    icon: "🏦",
    color: "#ec4899",
    skills: [
      "Banking & Lending",
      "Risk & Fraud Policy",
      "KYC / AML Workflows",
      "Insurance Portals",
      "Telecom (RMA)",
      "Agile / Scrum",
      "SDLC / STLC",
      "Defect Lifecycle",
    ],
  },
];

export const experience = [
  {
    epoch: 4,
    phase: "Expertise",
    title: "Senior QA Engineer",
    company: "M&F Bank (Banking Domain)",
    companyType: "Financial Services",
    period: "Jan 2024 – Present",
    domain: "Risk & Lending",
    domainColor: "#06b6d4",
    accuracy: 96,
    loss: 0.04,
    description:
      "Leading quality assurance for financial risk classification systems, ensuring data consistency across credit scoring, fraud evaluation, and exposure calculation services.",
    highlights: [
      "Executed comprehensive test plans for Credit, Fraud, and Market Risk applications using Azure DevOps",
      "Validated high-traffic REST endpoints using Postman and established automated regression with REST Assured",
      "Performed complex SQL data validation for customer risk profiles and regulatory reporting fields",
      "Integrated Karate/BDD automation into Jenkins CI/CD pipelines for continuous regression coverage",
    ],
    tech: ["Postman", "REST Assured", "Karate", "Karate BDD", "SQL", "Azure DevOps", "Jenkins", "Kafka"],
  },
  {
    epoch: 3,
    phase: "Leadership",
    title: "Lead QA Automation Analyst",
    company: "Wells Fargo",
    companyType: "Fortune 500 Banking",
    period: "Aug 2021 – Sep 2023",
    domain: "Commercial Lending",
    domainColor: "#6366f1",
    accuracy: 92,
    loss: 0.08,
    description:
      "Headed end-to-end testing for a commercial lending digital portal (CLDP) integrating Salesforce nCino and KYC workflows.",
    highlights: [
      "Designed and executed 200+ test scenarios covering loan application and digital on-boarding workflows",
      "Orchestrated multi-channel integration testing between Salesforce CRM and internal banking systems",
      "Reduced regression time by 40% using Selenium BDD-QMetry and Karate automation frameworks",
      "Served as SME for functional queries, bridging technical engineering and business product teams",
    ],
    tech: ["Selenium", "BDD-QMetry", "Karate", "Java", "Salesforce nCino", "HP ALM", "Oracle SQL"],
  },
  {
    epoch: 2,
    phase: "Growth",
    title: "QA Automation Engineer",
    company: "Dime Community Bank",
    companyType: "Regional Banking",
    period: "Mar 2019 – Aug 2021",
    domain: "Centralized Banking",
    domainColor: "#10b981",
    accuracy: 85,
    loss: 0.15,
    description:
      "Developed automation frameworks and performed backend verification for a centralized banking system (CBS).",
    highlights: [
      "Built a robust Selenium WebDriver + TestNG framework from scratch for cross-browser testing",
      "Automated 150+ core banking transaction scenarios, ensuring multi-currency data integrity",
      "Conducted API testing using Postman to validate web service request/response structures",
      "Identified and tracked critical defects in transaction monitoring that prevented production outages",
    ],
    tech: ["Java", "Selenium", "TestNG", "Cucumber", "REST Assured", "SQL", "Jenkins"],
  },
  {
    epoch: 1,
    phase: "Specialization",
    title: "QA Automation Engineer",
    company: "Pegram Insurance",
    companyType: "Insurance",
    period: "Jan 2018 – Feb 2019",
    domain: "Policyholder Management",
    domainColor: "#ec4899",
    accuracy: 75,
    loss: 0.25,
    description:
      "Scoped and implemented QA strategies for a claim management portal, covering functional and exploratory testing.",
    highlights: [
      "Developed automated suites for policyholder account management and accident reporting flows",
      "Performed API validation using SOAP UI, ensuring payload integrity for claim submissions",
      "Coordinated with offshore dev teams to verify bug fixes and stabilize monthly releases",
    ],
    tech: ["Selenium", "SOAP UI", "JavaScript", "HTML/CSS", "HP Quality Center", "SQL"],
  },
  {
    epoch: 0,
    phase: "Foundation",
    title: "Software Engineer – QA",
    company: "Ramyam Intelligence Lab",
    companyType: "Telecom & CEM",
    period: "Jul 2015 – Aug 2017",
    domain: "Customer Experience",
    domainColor: "#f59e0b",
    accuracy: 60,
    loss: 0.4,
    description:
      "Started career performing functional and architecture-level testing for customer engagement platforms.",
    highlights: [
      "Identified key regression scenarios for personalization and next-best-action delivery engines",
      "Executed cross-browser testing using Selenium IDE and Grid across diverse environment configs",
      "Maintained requirement traceability matrices in HP ALM and JIRA",
    ],
    tech: ["Selenium IDE", "SoapUI", "TestNG", "JIRA", "HP ALM", "JavaScript"],
  },
];

export const featuredProjects = [
  {
    title: "Financial Risk Engine Validation",
    client: "M&F Bank",
    domain: "Risk & Banking",
    domainColor: "#06b6d4",
    description:
      "A comprehensive validation project for a credit risk decisioning engine involving complex API and SQL data lineage testing.",
    impact:
      "Ensured 100% data consistency for regulatory risk reporting and model output accuracy.",
    tech: ["Postman", "REST Assured", "SQL", "Karate", "Azure DevOps"],
  },
  {
    title: "Commercial Lending Portal (CLDP)",
    client: "Wells Fargo",
    domain: "FinTech / SaaS",
    domainColor: "#6366f1",
    description:
      "End-to-end testing of a digital transformation project integrating Salesforce, nCino, and legacy banking systems.",
    impact:
      "Stabilized on-boarding workflows for small business loans, reducing manual processing errors by 25%.",
    tech: ["Selenium", "Java", "Salesforce", "nCino", "BDD-QMetry"],
  },
  {
    title: "CBS Regression Factory",
    client: "Dime Community Bank",
    domain: "Centralized Banking",
    domainColor: "#10b981",
    description:
      "Automation of 150+ regression scenarios for a multi-currency banking system covering ATM and web delivery channels.",
    impact:
      "Reduced regression cycle time from 1 week to 8 hours through automated parallel execution.",
    tech: ["Selenium", "TestNG", "Java", "Jenkins", "Cucumber"],
  },
];

export const certifications = [
  {
    title: "B.Tech in Computer Science",
    issuer: "CHARUSAT University",
    date: "2015",
    description:
      "Bachelor's degree in Computer Science, providing the technical foundation for her software engineering career.",
  },
];

export const testimonials = [
  {
    text: "Pooja's attention to detail in API validation is exceptional. She caught several integration edge cases that would have otherwise led to critical failures in production.",
    author: "Senior Engineering Manager",
    relationship: "Manager at Wells Fargo",
  },
  {
    text: "Pooja has a unique ability to become a subject matter expert on platform workflows almost overnight. She is our go-to for any semi-technical integration questions.",
    author: "Product Owner",
    relationship: "Colleague at M&F Bank",
  },
];

export const domains = [
  { name: "Banking & FinTech", icon: "🏦" },
  { name: "QA Automation", icon: "🤖" },
  { name: "Risk & Compliance", icon: "🛡️" },
  { name: "Insurance", icon: "📋" },
  { name: "Telecom", icon: "📡" },
];

export const skillJourney = [
  {
    skill: "Manual & Exploratory Testing",
    color: "#f59e0b",
    milestones: [
      { company: "Ramyam", year: 2015, level: 40 },
      { company: "Pegram", year: 2018, level: 70 },
      { company: "Dime", year: 2019, level: 85 },
      { company: "Wells Fargo", year: 2021, level: 95 },
      { company: "M&F Bank", year: 2024, level: 97 },
    ],
  },
  {
    skill: "Automation (Selenium/BDD)",
    color: "#6366f1",
    milestones: [
      { company: "Ramyam", year: 2016, level: 20 },
      { company: "Pegram", year: 2018, level: 50 },
      { company: "Dime", year: 2019, level: 75 },
      { company: "Wells Fargo", year: 2021, level: 90 },
      { company: "M&F Bank", year: 2024, level: 95 },
    ],
  },
  {
    skill: "API Testing (Postman/RA)",
    color: "#06b6d4",
    milestones: [
      { company: "Pegram", year: 2018, level: 30 },
      { company: "Dime", year: 2019, level: 60 },
      { company: "Wells Fargo", year: 2021, level: 85 },
      { company: "M&F Bank", year: 2024, level: 96 },
    ],
  },
  {
    skill: "SQL & Data Validation",
    color: "#10b981",
    milestones: [
      { company: "Ramyam", year: 2015, level: 30 },
      { company: "Dime", year: 2020, level: 70 },
      { company: "Wells Fargo", year: 2022, level: 85 },
      { company: "M&F Bank", year: 2024, level: 94 },
    ],
  },
];

export const projectConnections = [
  {
    from: "Ramyam",
    to: "Pegram",
    sharedSkills: ["Selenium", "SOAP UI", "Bug Tracking", "JIRA"],
    strength: 4,
  },
  {
    from: "Pegram",
    to: "Dime",
    sharedSkills: ["API Testing", "Selenium", "SQL", "Jenkins"],
    strength: 5,
  },
  {
    from: "Dime",
    to: "Wells Fargo",
    sharedSkills: ["Java", "Selenium", "Banking Workflows", "Cucumber", "TestNG"],
    strength: 7,
  },
  {
    from: "Wells Fargo",
    to: "M&F Bank",
    sharedSkills: ["API Testing", "Risk Assessment", "Automation", "FinTech", "SQL"],
    strength: 8,
  },
];

export const graphNodes = [
  { id: "Ramyam", domain: "Telecom", color: "#f59e0b", years: "2015-2017", size: 2 },
  { id: "Pegram", domain: "Insurance", color: "#ec4899", years: "2018-2019", size: 2 },
  { id: "Dime", domain: "Banking", color: "#10b981", years: "2019-2021", size: 3 },
  { id: "Wells Fargo", domain: "Enterprise Banking", color: "#6366f1", years: "2021-2023", size: 4 },
  { id: "M&F Bank", domain: "Risk & Lending", color: "#06b6d4", years: "2024-Now", size: 5 },
];
