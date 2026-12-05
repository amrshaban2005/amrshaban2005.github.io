export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location?: string;
  employmentType?: string;
  highlights: string[];
}

// Company names, titles, dates and ordering follow the supplied LinkedIn PDF.
// Descriptions use that export and the owner's previously supplied CVs.
// Earlier entries without supporting descriptions intentionally have no bullets.
export const experience: Experience[] = [
  {
    id: "atomity",
    company: "Atomity",
    role: "Senior Golang Backend Engineer",
    period: "May 2026 – Present",
    highlights: [
      "Develop Go services and REST/gRPC APIs for a cloud-native FinOps platform spanning 23+ services.",
      "Build asynchronous workflows using NATS JetStream, PostgreSQL and Redis, with idempotent processing and retry-safe execution.",
      "Support automated testing, infrastructure automation and production observability using Terraform, Prometheus, Grafana and OpenTelemetry.",
    ],
  },
  {
    id: "dein",
    company: "DEIN",
    role: "Senior Blockchain & Backend Engineer",
    period: "April 2021 – April 2026",
    highlights: [
      "Developed upgradeable Solidity contracts and Go/Node.js backend integrations for decentralized insurance workflows.",
      "Implemented DeFi fund allocation, automated rebalancing and cross-chain transfers with LayerZero and Stargate.",
      "Built contract tests, supported security audits and implemented transaction monitoring and event indexing.",
    ],
  },
  {
    id: "forgingblock",
    company: "ForgingBlock",
    role: "Blockchain Consultant & Smart Contract Engineer",
    period: "March 2020 – March 2023",
    highlights: [
      "Built Solidity contracts integrating DeFi protocols and reward-distribution workflows.",
      "Implemented token vesting and distribution contracts, and supported integration testing and deployment.",
    ],
  },
  {
    id: "ebla",
    company: "EBLA Computer Consultancy",
    role: "System Analyst",
    period: "March 2015 – June 2022",
   
    highlights: [
      "Worked on Ministry of Justice's large-scale enterprise system, focusing on backend development, system analysis, data integrity, performance and maintainability.",
      "Conducted stakeholder workshops and translated business rules into BRD/SRS documents, screen specifications and workflows.",
      "Coordinated requirements validation with development and testing teams and improved performance through SQL tuning and Redis caching.",
    ],
  },
  {
    id: "tokenizer",
    company: "Tokenizer",
    role: "Smart Contract & Backend Engineer",
    period: "January 2019 – February 2020",
    highlights: [
      "Developed ERC-20 contracts for financial asset tokenization, including minting, burning and transfer permissions.",
      "Translated tokenization requirements into backend integration specifications connecting smart contracts with application workflows.",
    ],
  },
  {
    id: "twaijri-gcs",
    company: "Twaijri GCS",
    role: "Technical Lead & System Analyst",
    period: "November 2011 – February 2015",  
    highlights: [
      "Led systems analysis and technical coordination for healthcare integrations, data migration and enterprise applications.",
      "Translated stakeholder needs into workflows and technical tasks, supported UAT and go-live activities, and contributed C#/.NET and SQL Server development.",
    ],
  },
  {
    id: "datanil-software",
    company: "Datanil Software",
    role: "Teaching Team Lead",
    period: "October 2010 – October 2011",
    highlights: [],
  },
  {
    id: "via",
    company: "Via",
    role: "Senior Dotnet Developer",
    period: "May 2009 – September 2010",
    highlights: [],
  },
  {
    id: "globnet",
    company: "Global Business Network LLC (GlobNet)",
    role: "Dotnet Developer",
    period: "May 2008 – April 2009",
    highlights: [],
  },
  {
    id: "nile-software-solutions",
    company: "Nile software solutions",
    role: "Dotnet Developer",
    period: "June 2006 – April 2008",
    highlights: [],
  },
];
