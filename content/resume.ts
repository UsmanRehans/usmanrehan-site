// Single source of truth for résumé content.
// Merge of Usman's résumé (Resume - UR.pdf) and LinkedIn, plus GitHub.
// Every surface (Work section, /resume, JSON-LD) reads from here.

export type Role = {
  title: string;
  // Set on grouped entries (Early career) where each role has its own employer.
  org?: string;
  orgUrl?: string;
  start: string;
  end: string;
  location?: string;
  bullets?: string[];
};

export type Position = {
  company: string;
  // Employer's own site. Absent for grouped entries like "Early career".
  url?: string;
  kind?: string;
  span?: string;
  roles: Role[];
  featured?: boolean;
};

export type Recommendation = {
  author: string;
  authorTitle: string;
  relationship: string;
  date: string;
  text: string;
  pullQuote: string;
  featured?: boolean;
};

export const profile = {
  name: "Usman Rehan",
  currentTitle: "Analytics Engineer / Data Platform Engineer",
  location: "Austin, Texas",
  email: "usman.rehan.95@gmail.com",
  phone: "512-749-5170",
  links: {
    github: "https://github.com/UsmanRehans",
    linkedin: "https://www.linkedin.com/in/usman-rehan",
  },
};

export const summary =
  "Analytics engineer who builds the data platform and then the product on top of it. Dagster, Athena, and S3 for partitioned pipelines that stay correct and queryable in production; Python, SQL, and Hex for the models and dashboards executives actually decide from. Depth in telecom and broadband pricing analytics, with a track record of moving revenue, not just reporting on it.";

export const education = [
  {
    school: "Texas Tech University",
    schoolUrl: "https://www.ttu.edu",
    degree: "B.A.Sc., Chemical Engineering",
    years: "2014 to 2019",
    note: "Model United Nations Head Delegate, 2 years (award-winning).",
  },
];

export const experience: Position[] = [
  {
    company: "Navi",
    url: "https://www.yournavi.com",
    kind: "Full-time",
    span: "Apr 2023 - Present · Remote",
    featured: true,
    roles: [
      {
        title: "Senior Data Analyst / Data Engineer",
        start: "Apr 2023",
        end: "Present",
        location: "Austin, Texas",
        bullets: [
          "Built and own the broadband analytics layer: 15+ partitioned Dagster pipelines over Athena and S3 that turn daily nationwide address-level pricing scrapes into price books, credit stacks, and typed day-over-day change ledgers for competitive pricing alerts.",
          "Designed the point-in-time data model behind the executive Hex dashboards — address-grain fingerprint tables, menu resolution against a human-ruled tier reference, and pre-materialized filter and join tables, so dashboards read prepared tables instead of recomputing joins on every load.",
          "Engineered idempotent Athena write patterns (staging swaps, archive-on-overwrite, partition projection) so production tables stay queryable through every refresh, including hourly ones.",
          "Own the pricing data feeds for the top US wireless and broadband carriers, plus the Meta and Google lead-gen extracts — including a two-endpoint Meta Ads API join that restored campaign-level attribution.",
          "Shipped a modeled bill-cost and promotional-credit feed delivered to an institutional investment client.",
          "Drove a 25% prepaid customer-base expansion and $2M in revenue growth by leading a cross-functional web-onboarding initiative.",
          "Built regression models predicting quarterly carrier net adds to within ±5%, and automated all client reporting in Python, cutting the team's manual reporting time by 70%.",
        ],
      },
    ],
  },
  {
    company: "Apple",
    url: "https://www.apple.com",
    kind: "Full-time",
    featured: true,
    roles: [
      {
        title: "Supply Demand Planner II",
        start: "May 2022",
        end: "Apr 2023",
        location: "Austin, Texas",
        bullets: [
          "Forecast demand, inventory, and multi-channel sell-through for the iPhone Supply Demand Management team.",
          "Generated weekly and quarterly supply plans aligned with Apple's financial and operational goals.",
          "Partnered with regional planning teams and procurement to allocate constrained components.",
          "Presented performance metrics and recommendations to Operations leadership every week.",
        ],
      },
    ],
  },
  {
    company: "Messer Americas",
    url: "https://www.messeramericas.com",
    kind: "Full-time",
    span: "Jun 2020 - May 2022 · 2 yrs",
    featured: true,
    roles: [
      {
        title: "Supply Chain Analyst",
        start: "Apr 2021",
        end: "May 2022",
        location: "Stewartsville, New Jersey",
        bullets: [
          "Clustered 1,000+ customer sites in Python to optimize delivery routes and cut logistics cost.",
          "Built a VBA-to-SQL tool that cut report generation time by over 90%.",
          "Created Power BI dashboards tracking production cost and surfacing efficiency gaps.",
          "Established KPI frameworks for logistics, schedule deviation, and sales efficiency.",
        ],
      },
      {
        title: "Application Engineer",
        start: "Jun 2020",
        end: "Apr 2021",
        location: "Bridgewater, New Jersey",
        bullets: [
          "Built a mixed-reality sales app with PowerApps and Blender to showcase the equipment portfolio.",
          "Created a data pipeline that turned airflow telemetry into a 3D model.",
          "Indexed heat-transfer coefficients to cut redundant testing, saving up to $4,000 per client.",
        ],
      },
    ],
  },
  {
    company: "Early career",
    span: "2016 - 2020",
    roles: [
      {
        title: "Special Projects Intern",
        org: "Community Health Center of Lubbock",
        orgUrl: "https://www.chclubbock.org",
        start: "Mar 2019",
        end: "Jun 2020",
        location: "Lubbock, Texas",
      },
      {
        title: "Process Engineer Intern",
        org: "Solvay",
        orgUrl: "https://www.solvay.com",
        start: "May 2019",
        end: "Aug 2019",
        location: "Pasadena, Texas",
      },
      {
        title: "Project Intern",
        org: "ULabs MakerSpace",
        orgUrl: "https://www.ttu.edu",
        start: "Feb 2019",
        end: "May 2019",
        location: "Lubbock, Texas",
      },
      {
        title: "Process Engineer Intern",
        org: "Solvay",
        orgUrl: "https://www.solvay.com",
        start: "Sep 2018",
        end: "Jan 2019",
        location: "Vernon, Texas",
      },
      {
        title: "Front End Engineer Co-Op",
        org: "Ethicon (J&J)",
        orgUrl: "https://www.jnj.com",
        start: "Jan 2018",
        end: "Jul 2018",
        location: "San Angelo, Texas",
      },
      {
        title: "Undergraduate Research Assistant",
        org: "Texas Tech University",
        orgUrl: "https://www.ttu.edu",
        start: "Sep 2017",
        end: "Dec 2017",
        location: "Lubbock, Texas",
      },
      {
        title: "Peer Mentor",
        org: "Texas Tech University",
        orgUrl: "https://www.ttu.edu",
        start: "Aug 2016",
        end: "Dec 2017",
        location: "Lubbock, Texas",
      },
    ],
  },
];

export const skillGroups: { label: string; items: string }[] = [
  { label: "Programming", items: "Python (OOP, Pandas, Polars), SQL, TypeScript, VBA" },
  {
    label: "Orchestration",
    items: "Dagster (assets, partitions, sensors, schedules), Docker, Jinja-templated SQL",
  },
  {
    label: "Data platform",
    items: "AWS Athena, S3, Glue Data Catalog, BigQuery, lakehouse and partition design",
  },
  { label: "Visualization", items: "Hex, Power BI, Tableau, Plotly Dash, Matplotlib" },
  {
    label: "Analytics",
    items: "Regression modeling, forecasting, price-volume-mix, trend analysis, A/B testing",
  },
  { label: "Product", items: "Next.js, React, Shopify, Vercel, GCP" },
  {
    label: "Domain",
    items: "Telecom and broadband pricing, customer behavior, supply-chain optimization",
  },
];

export const achievements = [
  "15+ production pipelines built and owned on the broadband analytics platform.",
  "$2M in revenue growth from a prepaid onboarding initiative.",
  "20% lift in conversion rates through web-engagement optimization.",
  "±5% accuracy on carrier net-add forecasts.",
  "70% less manual reporting time through Python automation.",
];

// Received recommendations (LinkedIn). Author-owned text, feature with attribution.
export const recommendations: Recommendation[] = [
  {
    author: "Usman Jabbar",
    authorTitle: "Project Manager, Utility Development @ QTS Data Centers",
    relationship: "Worked with Usman",
    date: "November 2023",
    featured: true,
    pullQuote:
      "His expertise in data analysis was instrumental in achieving a 150% increase in leads generated.",
    text: "It was a privilege to collaborate with Usman on a recent project where he demonstrated his exceptional expertise in data and marketing analysis. His ambition, drive, perseverance, and ability to find innovative solutions were instrumental in achieving a 150% increase in leads generated. His meticulous approach to data analysis and passion for translating insights into actionable strategies are evident in his work. I highly recommend Usman for any future endeavor.",
  },
  {
    author: "Allison Kempe",
    authorTitle: "Global Talent Management & Organization Development Leader",
    relationship: "Managed Usman directly",
    date: "December 2023",
    featured: true,
    pullQuote: "Usman is a terrific asset to any team or organization.",
    text: "I personally very much enjoyed working with Usman. He brings a tremendous amount of positive energy to his work, especially when working with data. He has an ability to build, design and explore new models and is always looking for more efficient ways to manage his tasks and contribute to the team's goals. A creative soul who has a passion for learning and who is looking to take on challenge after challenge. In my opinion, Usman is a terrific asset to any team or organization.",
  },
  {
    author: "Shala Ojagh",
    authorTitle: "Director of Quality and Compliance",
    relationship: "Senior to Usman at Ethicon",
    date: "October 2018",
    featured: true,
    pullQuote: "It's rare that you come across standout talent like Usman.",
    text: "It's rare that you come across standout talent like Usman. As manufacturing manager at Ethicon, I came into contact with him as he effectively worked on numerous projects in the plant. He efficiently completed and initiated cleaning validation for combination product manufacturing and was in charge of training personnel. Usman worked day and night to meet deadlines. Regardless of his hard work he always had a great sense of humor and always greeted people with love and respect.",
  },
  {
    author: "Michael V. Jones",
    authorTitle: "Strategic Engineering Leader | MBA",
    relationship: "Managed Usman directly",
    date: "October 2018",
    pullQuote: "Usman has a very promising career ahead.",
    text: "It was my pleasure to manage and mentor Usman. He quickly adapted to the plant culture and tackled projects systematically, achieving his objectives. His enthusiasm and charismatic personality helped reinforce team participation during procedural changes. Usman has a very promising career ahead and I hope to work with him again in the future.",
  },
  {
    author: "Leigh Ann Eichinger",
    authorTitle: "Site Manager at Syensqo (Solvay)",
    relationship: "Managed Usman directly",
    date: "September 2019",
    pullQuote:
      "Usman has a quick, tech-savvy brain when it comes to redundant tasks.",
    text: "Usman joined my team as an intern. He did an excellent job completing several different projects for Solvay. His creativity in developing and giving presentations allowed him to effectively communicate several value-added topics to the plant site. Usman has a quick and tech-savvy brain when it comes to redundant tasks; he created a couple of systems to help for smoother transition of information in the plant. I would welcome the opportunity to work with Usman in the future.",
  },
];

// Ventures (from GitHub). Public gallery.
// Shipped work only: every entry must have a live, linkable URL.
export const ventures: {
  name: string;
  role: string;
  blurb: string;
  // The thing Usman built.
  url: string;
  urlLabel: string;
  // The organization's own site, where it is separate from what he built.
  siteUrl?: string;
  siteLabel?: string;
  // Internal case-study route, where one exists.
  caseStudy?: string;
}[] = [
  {
    name: "Twisted Treatz",
    role: "Founder",
    blurb:
      "A dessert brand, run like a data problem. Inventory, sales, and ops instrumented end-to-end.",
    url: "https://twistedtreatz.com",
    urlLabel: "twistedtreatz.com",
    caseStudy: "/work/twisted-treatz",
  },
  {
    name: "Twisted Treatz Inventory",
    role: "Founder",
    blurb:
      "Warehouse inventory system for the brand — stock levels, movements, and SKU reconciliation across every marketplace channel.",
    url: "https://inventory.twistedtreatz.com",
    urlLabel: "inventory.twistedtreatz.com",
  },
  {
    name: "Hasna's Ethiopian Coffee",
    role: "Builder",
    blurb: "Brand and Shopify storefront for an Ethiopian coffee house.",
    url: "https://hasnascoffee.com",
    urlLabel: "hasnascoffee.com",
  },
  {
    name: "Blue Mission · Impact Dashboard",
    role: "Pro bono",
    blurb:
      "Impact dashboard for a Lebanese humanitarian non-profit, summarizing a year of healthcare, emergency response, and education programs.",
    url: "https://bmo-lb.vercel.app/",
    urlLabel: "bmo-lb.vercel.app",
    siteUrl: "https://bluemission.org",
    siteLabel: "bluemission.org",
  },
  {
    name: "Blue Mission · Field Hub",
    role: "Pro bono",
    blurb:
      "Programme management platform for field staff — form registry, live indicator tracking against donor targets, and role-based access, bilingual EN/AR with full RTL. Beneficiary data never leaves the organization's own systems.",
    url: "https://bmo-field-hub.vercel.app",
    urlLabel: "bmo-field-hub.vercel.app",
  },
];
