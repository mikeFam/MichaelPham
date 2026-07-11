export const profile = {
  name: "Michael Pham",
  role: "Data Engineer",
  tagline:
    "Data engineer with a platform soul, building across Python, Spark, Airflow, and the modern data stack. Field notes on data, lifting, running, travel, and whatever else the simulation serves up.",
  summary:
    "Data Engineer with 5+ years of experience building and operating production-grade data platforms across banking, consulting, and AI startups. Deep expertise in Airflow orchestration, Spark-based processing, and CI/CD automation, with ownership of large-scale pipelines, platform upgrades, and production operations. Focused on reliability and scalability, and actively leveraging AI-assisted development workflows to optimise engineering productivity, testing, and delivery.",
  email: "michaelpham.ac@gmail.com",
  phone: "+64 21 084 84630",
  github: "https://github.com/mikeFam",
  linkedin: "https://www.linkedin.com/in/michael-pham-225a64194/",
  location: "Melbourne, Australia",
};

export const skills = [
  {
    category: "Languages",
    items: ["Python", "SQL", "Bash"],
  },
  {
    category: "Data Engineering",
    items: [
      "Apache Spark / PySpark",
      "ETL / ELT",
      "Data Transformation & Validation",
      "Data Visualisation",
    ],
  },
  {
    category: "Orchestration",
    items: ["Apache Airflow", "Custom Operators", "API Integrations"],
  },
  {
    category: "DevOps & Automation",
    items: ["CI/CD (Jenkins)", "Terraform", "Docker", "Git", "Azure DevOps"],
  },
];

export type ExperienceEntry = {
  company: string;
  role: string;
  start: string;
  end: string;
  location?: string;
  blurb?: string;
  projects: {
    title?: string;
    bullets: string[];
    tech: string[];
  }[];
};

export const experience: ExperienceEntry[] = [
  {
    company: "Westpac NZ",
    role: "Intermediate Data Engineer",
    start: "Apr 2023",
    end: "Present",
    projects: [
      {
        bullets: [
          "Primary on-call engineer and release manager for 300+ Airflow pipelines and Spark workloads, coordinating weekly multi-environment deployments and resolving hundreds of production incidents to sustain 97% SLA adherence for business-critical analytics.",
          "Designed and implemented new Airflow patterns (custom operators and API integrations such as PagerDuty), standardising ELT workflows for 5+ stakeholder teams, boosting Airflow adoption, and reducing incident detection time by up to 90%.",
          "Led critical components of the platform-wide Apache Spark 2→3 upgrade, automating test configuration generation with Python and Bash (50+ hours saved), migrating 30+ PySpark applications, and unblocking releases by resolving 300+ unit-test failures caused by breaking changes.",
          "Automated manual processes in weekly release cycles via Python-driven Jenkins pipelines, integrating Bitbucket (Stash), Confluence, and Jira APIs; eliminated 5+ hours of manual effort per week and streamlined the release process.",
          "Led an end-to-end SOx audit automation initiative with Tech Risk and KPMG, delivering a config-driven ELT framework that consolidated change metrics into a canonical Oracle source and Power BI reporting — saving ~2 days of manual audit effort per service, per audit.",
        ],
        tech: [
          "Airflow",
          "PySpark",
          "Jenkins",
          "Oracle Database",
          "SQL",
          "Bash",
          "ETL/ELT",
          "Power BI",
          "API Integration",
          "Git",
        ],
      },
    ],
  },
  {
    company: "Servian",
    role: "Junior Data Engineer",
    start: "Mar 2022",
    end: "Apr 2023",
    projects: [
      {
        title: "Kafka Platform Modernisation (Auckland Transport)",
        bullets: [
          "Built an IaC-driven CI/CD pipeline using Terraform and Azure DevOps to automate Kafka cluster provisioning and deprovisioning; supported migration from on-prem Kafka to Confluent Cloud, improving platform reliability and maintainability.",
        ],
        tech: ["Terraform", "Azure", "Azure DevOps", "Confluent Cloud", "Bash"],
      },
      {
        title: "Cloud Data Warehouse Accelerator (Internal project)",
        bullets: [
          "Developed a reusable dbt package to accelerate Snowflake and BigQuery warehouse deployments using Kimball dimensional modelling; presented the solution to senior leadership, driving adoption across consulting teams.",
        ],
        tech: [
          "dbt",
          "Snowflake",
          "BigQuery",
          "Docker",
          "SQL",
          "Jinja",
          "Azure DevOps",
          "Kimball Dimensional Modelling",
        ],
      },
    ],
  },
  {
    company: "Co-operative Farmlands",
    role: "Data Engineer Intern",
    start: "Jan 2022",
    end: "Mar 2022",
    projects: [
      {
        bullets: [
          "Developed an end-to-end product segmentation pipeline for 40,000+ SKUs using OpenAI GPT-3, improving inventory planning accuracy and delivering a Streamlit-based self-service UI for stakeholders.",
          "Applied GPT-3 to summarise, extract keywords, and perform sentiment analysis on historic customer interaction logs, surfacing actionable insights for marketing and service teams.",
          "Built an internal chatbot using Azure Bot Service powered by the company's knowledge base, reducing information search time for staff from minutes to seconds.",
        ],
        tech: ["OpenAI GPT-3", "Streamlit", "Python", "SQL"],
      },
    ],
  },
  {
    company: "Heliase Analytics",
    role: "Junior Data Engineer (Contract)",
    start: "Nov 2020",
    end: "Nov 2021",
    blurb:
      "New Zealand startup building a search, analytics, and visualisation platform that uses AI to connect research data with technical and patent literature.",
    projects: [
      {
        bullets: [
          "Developed ETL pipelines to ingest and process semi-structured data across multiple formats (CSV, XML, HTML), ensuring schema validation and data quality prior to loading into Elasticsearch using Python.",
          "Built automation scripts in Python and Bash to support pipeline operations and ongoing maintenance.",
          "Designed and performance-tested Apache Spark jobs to transform datasets into big data formats (Parquet, Avro, ORC), significantly improving processing efficiency and storage performance.",
          "Created Kibana dashboards to monitor pipeline health and performance.",
          "Performed exploratory data analysis to extract domain insights and support downstream analytics use cases.",
        ],
        tech: ["Apache Spark", "Elasticsearch", "Kibana", "Hadoop", "Python", "Bash", "ETL"],
      },
    ],
  },
];

export const education = [
  {
    school: "University of Auckland",
    credential: "Bachelor of Computer System Engineering (Honours)",
  },
];

export const certifications = [
  { name: "AWS Certified Cloud Practitioner", issuer: "AWS" },
  { name: "Astronomer Certification for Apache Airflow", issuer: "Astronomer" },
  { name: "HashiCorp Certified: Terraform Associate (002)", issuer: "HashiCorp" },
  { name: "Microsoft Certified: Azure Fundamentals", issuer: "Microsoft" },
  { name: "Scrum Master Certified (SMC)", issuer: "SCRUMstudy" },
  { name: "SnowPro Core Certification", issuer: "Snowflake" },
];
