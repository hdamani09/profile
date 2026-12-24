// Everything the visitor reads, taken from the CV. Keyed by stop id (see stops.js).
export const PROFILE = {
  name: 'Harshit Damani',
  now: 'Overseeing Data and AI Engineering at InvestingChannel',
  linkedin: 'https://www.linkedin.com/in/harshit-damani-4108a880'
};

export const CARDS = {
  school: { k: '2014 · Varanasi', h: 'Army Public School', d: '12th grade, CBSE Science: physics, chemistry and maths.', big: '85.4%', bl: 'in the 12th grade board exams' },
  college: { k: '2014 – 2018 · Bengaluru', h: 'JSSATE', d: 'Bachelor of Engineering in Computer Science.', big: '76.86%', bl: 'First Class with Distinction' },

  acc_join: { k: '2018 – 2021 · Accenture, Bengaluru', h: 'Senior Data Engineer on Bristol Myers Squibb’s enterprise data lake', d: 'About 3 years in office, building the platform other teams build on.',
    list: ['Application Development Associate · 2018 – 2020', 'Application Development Analyst · 2020 – 2021', 'Senior Application Development Analyst · 2021'],
    chips: ['Scala', 'Spark', 'AWS Glue', 'S3', 'Redshift', 'Athena', 'Lambda', 'Step Functions', 'SageMaker', 'SparkML', 'MLflow', 'Informatica Axon & EDC', 'OkHttp3', 'SVN'] },
  acc_1: { k: 'Accenture · delivery 1 of 4', h: 'Enterprise data lake platform', d: 'Configurable Scala/Spark services, packaged with their Maven dependencies and deployed on AWS Glue. Seven-plus modules (file ingestion, DB ingestion, REST orchestration, data transformation, data quality, ML and data persistence) act as building blocks that a UI chains in any order, so a pipeline needs no code.', big: '140+', bl: 'tenant teams building pipelines without writing code', chips: ['Scala', 'Spark', 'Maven', 'AWS Glue'] },
  acc_2: { k: 'Accenture · delivery 2 of 4', h: 'Automated data verification', d: 'A highly distributed, multithreaded service that verifies data ingested from source databases and servers into the lake, at terabyte scale with complete coverage, and writes a custom HTML report of detailed metrics.', big: 'Days → minutes', bl: 'with verification accuracy at 100%', chips: ['Spark', 'Multithreading', 'HTML reports'] },
  acc_3: { k: 'Accenture · delivery 3 of 4', h: 'Code validator service', d: 'A DSL-configured validator wired into CI that scans for unwanted code patterns, libraries and actions, renders a styled HTML report pointing at each problem reference, and emails the team to fix it.', big: 'CI gate', bl: 'on every build of the data lake', chips: ['DSL config', 'CI', 'Email alerts'] },
  acc_4: { k: 'Accenture · delivery 4 of 4', h: 'Error classification ML service', d: 'A SparkML model trained on the platform’s run and job history, served live from a SageMaker endpoint, so consumers self-serve the runtime pipeline errors they hit instead of raising tickets.', big: '−80%', bl: 'support SLA, with far less support overhead', chips: ['SparkML', 'SageMaker', 'MLflow'] },

  bcg_join: { k: 'November 2021 · BCG, Bengaluru', h: 'Joined Boston Consulting Group as a Data Engineer', d: 'Lead engineer and solution architect: designing, implementing and overseeing end-to-end strategic roadmaps, turned into production-ready solutions deployed on client infrastructure.', big: 'Data Engineer', bl: 'November 2021 to March 2023' },

  axis_meet: { k: 'Axis Bank · Mumbai', h: 'Working with the bank’s leadership', d: 'Key stakeholders on the engagement:', list: ['Client CDO, SVP, VPs and AVPs', 'BCG India FinTech head MDP, partner, principal architects and lead data scientists'] },
  idfc_meet: { k: 'IDFC First Bank · Mumbai, BKC', h: 'Peers and client counterparts', d: 'Key stakeholders on the engagement:', list: ['Client CDO and CTO', 'BCG X India head MDP', 'Client heads of data science and engineering'] },
  axis_remote: { k: 'BCG case 1 · Indian retail bank · Axis Bank', h: 'Data Engineer · about 6 months', d: 'Varanasi (remote) and Mumbai (on-site).', chips: ['PySpark', 'SQL', 'Git', 'JupyterLab', 'Hadoop on-prem: HDFS, Hive, Impala', 'Shell scripting'] },
  axis_1: { k: 'Axis Bank · delivery 1 of 4', h: 'On-prem feature store and data marts', d: 'Architected and built Customer DNA, Action DNA and Variant DNA layers that power both heuristic models and distributed SparkML personalisation algorithms.', big: '2,000+', bl: 'features in the store', chips: ['PySpark', 'Hive', 'Impala', 'SparkML'] },
  axis_2: { k: 'Axis Bank · delivery 2 of 4', h: 'Source systems → data lake, top down', d: 'A comprehensive top-down analysis of how the bank’s source systems land in the data lake, with metrics aggregated across every product line.', big: '50M+', bl: 'customers across 10+ banking products', chips: ['HDFS', 'Hive', 'SQL'] },
  axis_3: { k: 'Axis Bank · delivery 3 of 4', h: 'Nudges, Offers and Merchants data marts', d: 'Purpose-built marts, with the whole flow streamlined from business requirement to production data provisioning.', big: '3', bl: 'data marts, brief to production', chips: ['PySpark', 'Impala'] },
  axis_4: { k: 'Axis Bank · delivery 4 of 4', h: 'Campaign allocation lifecycle', d: 'Led development of five of the eight core modules, covering the full lifecycle from customer eligibility to the test and control group outputs.', big: '5 of 8', bl: 'core modules led', chips: ['PySpark', 'Shell scripting'] },

  bmw_visa: { k: 'BCG case 2 · German automotive company · BMW', h: 'Senior engineering abroad', d: 'About a year: Bengaluru (hybrid) with Munich, Porto and Prague on-site.' },
  bmw_first: { k: 'Bengaluru → Munich', h: 'Emirates · First Class suite', d: '' },
  bmw_team: { k: 'BMW · Munich', h: 'Data-Oriented Stock Asset, a global initiative', d: 'Led a hybrid team of 2 AWS-subcontracted specialists and 4 client data engineers, working with technical and business leaders across international markets.', big: '20+', bl: 'countries in the initiative', chips: ['PySpark', 'SQL', 'Git', 'Terraform', 'AWS'] },
  bmw_1: { k: 'BMW · delivery 1 of 3 · Munich', h: 'Serverless pipeline on Step Functions', d: 'Architected and built a serverless pipeline where Step Functions orchestrate the Glue jobs across a three-tier architecture, from stage to presentation, all deployed through Terraform.', big: '25+', bl: 'Glue jobs in one state machine', chips: ['Step Functions', 'Glue ETL', 'Glue Catalog', 'Terraform', 'Lambda'] },
  bmw_promo: { k: 'Munich → Porto · April 2023', h: 'Promoted to Senior Data Engineer', d: 'Lufthansa · Business Class, Munich to Porto.', big: 'Senior Data Engineer', bl: 'April 2023 to December 2024' },
  bmw_2: { k: 'BMW · delivery 2 of 3 · Porto', h: 'Monthly and daily snapshot assets', d: 'Critical snapshot assets spanning three years of end-to-end vehicle manufacturing and retail data, feeding analytics and BI to optimise inventory and sales KPIs.', big: '3 years', bl: 'of snapshots, monthly and daily', chips: ['PySpark', 'Athena', 'S3'] },
  bmw_3: { k: 'BMW · delivery 3 of 3 · Prague', h: 'PySpark-native data quality framework', d: 'A data quality framework written natively in PySpark, with a QuickSight dashboard that surfaces drift.', big: 'Drift', bl: 'caught on a live dashboard', chips: ['PySpark', 'QuickSight'] },
  bmw_home: { k: 'Prague → Bengaluru', h: 'Etihad · Business Class', d: '' },

  lumen_wake: { k: 'BCG case 3 · US telecom company · Lumen', h: 'Solution Architect and Product Development Lead', d: 'About 8 months, Bengaluru (hybrid), working with the team in the US.', list: ['BCG and client principal architects and engineers'], chips: ['FastAPI', 'Docker', 'NGINX', 'Terraform', 'Jenkins', 'LangChain', 'OpenAI', 'FAISS', 'Azure'] },
  lumen_1: { k: 'Lumen · delivery 1 of 4', h: 'Azure-native architecture, end to end', d: 'Designed the whole thing: infrastructure, networking (VNet, subnets, private endpoints), security, authentication and authorisation, and the core data and application components.', big: 'Azure', bl: 'Web App, Function App, Key Vault, Storage, ACR, MySQL', chips: ['VNet', 'Private Endpoint', 'Key Vault', 'Container Registry'] },
  lumen_2: { k: 'Lumen · delivery 2 of 4', h: 'Infrastructure as code, two CI/CD pipelines', d: 'Terraform for everything, shipped through dual pipelines: Azure DevOps for the internal sandbox and Jenkins for the client environment.', big: '2', bl: 'pipelines, one codebase', chips: ['Terraform', 'Azure DevOps', 'Jenkins'] },
  lumen_3: { k: 'Lumen · delivery 3 of 4', h: 'FastAPI backend, frontend steered', d: 'Built the FastAPI backend and directed the UX and senior software engineers integrating the frontend.', big: 'Full stack', bl: 'backend built, frontend directed', chips: ['FastAPI', 'Docker', 'NGINX'] },
  lumen_4: { k: 'Lumen · delivery 4 of 4', h: 'GenAI against B2B churn', d: 'Led product demonstrations to client stakeholders of GenAI capabilities that cut B2B customer churn through personalised communications.', big: 'GenAI', bl: 'personalised outreach, demoed to the client', chips: ['LangChain', 'OpenAI', 'FAISS'] },

  idfc_fly: { k: 'BCG case 4 · Indian retail bank · IDFC First Bank', h: 'Leading data engineering, on-site in Mumbai', d: 'About 7 months, on-site in Mumbai.', chips: ['Airflow', 'FastAPI', 'Docker', 'NGINX', 'MongoDB', 'Redis', 'OpenAI', 'AWS: S3, K8s, Bedrock', 'LangGraph', 'CrewAI'] },
  idfc_1: { k: 'IDFC First Bank · delivery 1 of 4', h: 'Customer-conversation audio analytics', d: 'Scalable Airflow pipelines for language identification, transcription and LLM analysis of relationship-manager calls. Then migrated the entire data and application stack from sandbox to the client’s dev, test and prod, directing Thoughtworks DevOps engineers on the infrastructure.', big: '150k+', bl: 'calls analysed every month', chips: ['Airflow', 'LLMs', 'AWS S3', 'Kubernetes'] },
  idfc_2: { k: 'IDFC First Bank · delivery 2 of 4', h: 'GenAI data insights web app', d: 'Architected a full-stack app that extracts KPIs in real time from transcripts and documents, and mentored a senior engineer to take it to production.', big: '4 weeks', bl: 'for a 3-month plan, to production', chips: ['FastAPI', 'MongoDB', 'Redis', 'OpenAI'] },
  idfc_3: { k: 'IDFC First Bank · delivery 3 of 4', h: 'Enterprise multi-agent customer service', d: 'Designed end-to-end customer journeys across banking products, led the framework selection on complexity versus scale, wired Prometheus, Grafana and Jaeger to monitor the SLMs and LLMs, and integrated a GenAI guardrails framework that other BCG projects then adopted.', big: 'Guardrails', bl: 'adopted on wider BCG projects', chips: ['LangGraph', 'CrewAI', 'Prometheus', 'Grafana', 'Jaeger', 'Bedrock'] },
  idfc_4: { k: 'IDFC First Bank · delivery 4 of 4', h: 'Security, and insights on the world’s banks', d: 'Technical point of contact for security approvals across every project, and extended an analytics tool for BCG’s global financial services head with on-demand insights.', big: '1,000+', bl: 'global banks, on demand', chips: ['Security reviews', 'Analytics'] },

  promo_lead: { k: 'January 2025 · BCG, Bengaluru', h: 'Promoted to Data Engineering Manager / Project Lead', d: 'Beyond the casework: line manager and career advisor for JDE and DE team members, mentoring developers internally and client-side, running upskilling and cross-training for engineering and analytics teams, and turning data engineering and GenAI proposals into engagements with managing directors and partners.', big: 'DE Manager / Project Lead', bl: 'from January 2025' },

  ms_visa: { k: 'BCG case 5 · UK retail company · Marks & Spencer', h: 'Solution Architect and Technical Lead', d: 'About 6 months: Bengaluru (hybrid) and London on-site.', list: ['Enterprise architects', 'BCG MDPs and principals', 'Head of product'], chips: ['PySpark', 'Airflow', 'SQL', 'Azure DevOps', 'ADF', 'Databricks', 'MLflow', 'Kafka', 'Confluence', 'JIRA'] },
  ms_cabin: { k: 'Bengaluru → London', h: 'Emirates · Business Class', d: '' },
  ms_1: { k: 'Marks & Spencer · delivery 1 of 4', h: 'Loyalty, from legacy to missions', d: 'Led the strategic roadmap to transform the enterprise customer loyalty programme from a legacy structure to a mission-based one.', big: '20M', bl: 'customers across the UK and Ireland', chips: ['Roadmap', 'Architecture'] },
  ms_2: { k: 'Marks & Spencer · delivery 2 of 4', h: 'Key design decisions for Salesforce', d: 'Worked with leadership across eight-plus teams to draft the key design decisions for migrating the in-house data and software stack to Salesforce SaaS.', big: '8+', bl: 'teams aligned', chips: ['Salesforce', 'Kafka'] },
  ms_3: { k: 'Marks & Spencer · delivery 3 of 4', h: 'MLOps centre of excellence', d: 'Set the CoE guidelines, integrating MLflow with Azure DevOps and standardising Git, JIRA and Confluence practice across the data science and engineering cohort.', big: 'CoE', bl: 'one way of working for DS and DE', chips: ['MLflow', 'Azure DevOps', 'Git', 'JIRA', 'Confluence'] },
  ms_4: { k: 'Marks & Spencer · delivery 4 of 4', h: 'Pipelines, tuned', d: 'Oversaw the engineers optimising data pipelines through Airflow, PySpark and Databricks Workflows enhancements.', big: '40%', bl: 'faster execution, on average', chips: ['Airflow', 'PySpark', 'Databricks Workflows'] },

  ic: { k: 'Since May 2025 · Remote', h: 'InvestingChannel', d: 'Overseeing Data and AI Engineering, working remotely with teams in India and the US.' },
  stack: { k: 'The stack', h: 'Mapped as constellations', d: 'Hover over a constellation to see what is in it.',
    list: ['Cloudera Certified Spark & Hadoop Developer · 2021', 'Microsoft Azure Fundamentals · 2021', 'VMware Cloud Fundamentals · 2017'] }
};

export const CONS = [
  { n: 'Areas', c: '#ffc861', s: ['Data engineering', 'DevOps', 'Orchestration', 'Data modelling', 'Data warehousing', 'Data governance', 'Cloud architecture', 'Generative AI', 'MLOps', 'Backend engineering', 'System design', 'Documentation'] },
  { n: 'Primary tools', c: '#ff7fa8', s: ['Spark', 'SQL', 'REST APIs', 'Git', 'Docker', 'Airflow', 'Kafka', 'Terraform', 'MLflow', 'Shell scripting'] },
  { n: 'Languages', c: '#5ee7d0', s: ['Python', 'Scala', 'HTML5', 'JavaScript'] },
  { n: 'AWS', c: '#ff9a5a', s: ['S3', 'Glue', 'Athena', 'Redshift', 'Lambda', 'RDS', 'Step Functions', 'SageMaker', 'QuickSight', 'Bedrock'] },
  { n: 'Azure', c: '#6db8ff', s: ['Databricks', 'Function App', 'Web App', 'ADLS', 'Container Registry', 'Azure DevOps', 'Data Factory'] },
  { n: 'On-prem', c: '#d8d0ff', s: ['HDFS', 'Hive', 'Impala'] },
  { n: 'GenAI and observability', c: '#c39bff', s: ['LangGraph', 'CrewAI', 'LangChain', 'OpenAI', 'FAISS', 'Kubernetes', 'Prometheus', 'Grafana', 'Jaeger'] },
  { n: 'Industries', c: '#8af0a8', s: ['Retail', 'Banking', 'Automotive', 'Pharma'] }
];

export const CREDITS = [
  ['Poly Haven', 'furniture, plants, textures and sky lighting', 'CC0', 'https://polyhaven.com'],
  ['Solar System Scope', 'Earth day map', 'CC-BY 4.0', 'https://www.solarsystemscope.com/textures/'],
  ['Quaternius', 'animated characters (stand-in until the avatar arrives)', 'CC0', 'https://quaternius.com'],
  ['David Sirera', 'luxury sedan', 'CC-BY 3.0', 'https://poly.pizza/m/3DtJTlxgO_U'],
  ['Poly by Google', 'airliner, tram, queen palm', 'CC-BY 3.0', 'https://poly.pizza'],
  ['Daqian Dong', 'Big Ben', 'CC-BY 3.0', 'https://poly.pizza/m/8PaQZ_nLFIQ'],
  ['Bruno Oliveira', 'cathedral', 'CC-BY 3.0', 'https://poly.pizza/m/fEJKTKNRAsN'],
  ['Alex Safayan', 'MacBook Pro', 'CC-BY 3.0', 'https://poly.pizza/m/27hcX_w47Jb'],
  ['Quaternius', 'office chair', 'CC0', 'https://poly.pizza/m/UfKvrZBK6C'],
];
