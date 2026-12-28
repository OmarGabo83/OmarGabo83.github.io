/* Salesforce Roadmap — data + interaction. Progress saved in localStorage. */
const S = {
  adminTrail:["Admin Beginner trail (Trailhead, free)","https://trailhead.salesforce.com/content/learn/trails/force_com_admin_beginner"],
  devTrail:["Developer Beginner trail (Trailhead, free)","https://trailhead.salesforce.com/content/learn/trails/force_com_dev_beginner"],
  platformBasics:["Salesforce Platform Basics (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/platform_dev_basics"],
  dataModeling:["Data Modeling (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/data_modeling"],
  dataMgmt:["Data Management (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/data_management"],
  security:["Data Security (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/data_security"],
  reports:["Reports & Dashboards for Lightning Experience (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/lex_implementation_reports_dashboards"],
  lexCustom:["Lightning Experience Customization (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/lex_customization"],
  flowBasics:["Flow Builder Basics (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/flow-basics"],
  flowTrail:["Build Flows with Flow Builder (Trailhead trail)","https://trailhead.salesforce.com/content/learn/trails/build-flows-with-flow-builder"],
  recordFlow:["Record-Triggered Flows (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/record-triggered-flows"],
  apexDb:["Apex Basics & Database (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/apex_database"],
  apexTrig:["Apex Triggers (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/apex_triggers"],
  lwc:["Lightning Web Components Basics (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/lightning-web-components-basics"],
  certFoundations:["Platform Foundations exam (official)","https://trailheadacademy.salesforce.com/certificate/exam-platform-foundations---Plat-101"],
  certAdmin:["Platform Administrator exam (official)","https://trailheadacademy.salesforce.com/certificate/exam-platform-admin---Plat-Admn-201"],
  certAdmin2:["Platform Administrator II exam (official)","https://trailheadacademy.salesforce.com/certificate/exam-platform-admin2---Plat-Admn-301"],
  certSales:["Agentforce Sales Consultant exam (official)","https://trailheadacademy.salesforce.com/certificate/exam-sales-consultant---Sales-Con-201"],
  certOverview:["Salesforce Certification Overview (official)","https://trailheadacademy.salesforce.com/certification-overview"],
  adminOverview:["Administrator certifications overview (official)","https://trailhead.salesforce.com/credentials/administratoroverview"],
  consultantRoles:["Consultant certifications (official)","https://trailheadacademy.salesforce.com/roles/consultant"],
  developerRoles:["Developer certifications (official)","https://trailheadacademy.salesforce.com/roles/developer"],
  architectOverview:["Architect certifications overview (official)","https://trailhead.salesforce.com/credentials/architectoverview"],
  appArchitect:["Application Architect (official)","https://trailheadacademy.salesforce.com/certificate/exam-app-architect---App-Arch-301"],
  sysArchitect:["System Architect (official)","https://trailheadacademy.salesforce.com/certificate/exam-sys-architect---Sys-Arch-301"],

  certAppBuilder:["Platform App Builder exam (official)","https://trailheadacademy.salesforce.com/certificate/exam-app-builder---Plat-Admn-202"],
  certBA:["Business Analyst exam (official)","https://trailheadacademy.salesforce.com/certificate/exam-business-analyst---BA-201"],
  certService:["Agentforce Service Consultant exam (official)","https://trailheadacademy.salesforce.com/certificate/exam-service-consultant---Service-Con-201"],
  certAgentforce:["Agentforce Specialist exam (official)","https://trailheadacademy.salesforce.com/certificate/exam-agentforce-specialist---AI-201"],
  leadsModule:["Leads & Opportunities (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/leads_opportunities_lightning_experience/create-and-convert-leads-lightning"],
  salesConfig:["Sales Cloud Configuration Basics (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/sales-cloud-configuration-basics/customize-sales-cloud"],
  serviceConsole:["Service Console (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/service_lex/service_lex_cloud"],
  agentforceIntro:["Introduction to Agentforce (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/introduction-to-agentforce/get-to-know-agentforce-functionality"],
  data360Trail:["Unlock Your Data with Data 360 (Trailhead trail)","https://trailhead.salesforce.com/content/learn/trails/unlock-your-data-with-data-cloud"],
  certData360:["Data 360 Consultant exam (official)","https://trailheadacademy.salesforce.com/certificate/exam-data-cloud---Data-Con-101"],
  data360Prep:["Prepare for Data 360 Consultant (Trailhead trail)","https://trailhead.salesforce.com/content/learn/trails/prepare-for-your-salesforce-data-360-consultant-exam"],
  agentblazer:["Become an Agentblazer Champion (Trailhead trail)","https://trailhead.salesforce.com/content/learn/trails/become-an-agentblazer-champion-2026"],
  dataAgentforce:["Data 360's Role in Agentforce (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/data-cloud-powered-agentforce/explore-data-cloud-and-agentforce"],
  ctaOverview:["Certified Technical Architect (official)","https://trailhead.salesforce.com/en/credentials/technicalarchitect"],
  appArchCred:["Application Architect credential (official)","https://trailhead.salesforce.com/en/credentials/applicationarchitect"],
  dataArch:["Platform Data Architect exam (official)","https://trailheadacademy.salesforce.com/certificate/exam-data-architect---Plat-Arch-201"],
  sharingArch:["Platform Sharing & Visibility Architect exam (official)","https://trailheadacademy.salesforce.com/certificate/exam-sharing-visibility---Plat-Arch-205"],
  integrationArch:["Platform Integration Architect credential (official)","https://trailhead.salesforce.com/en/credentials/platformintegrationarchitect"],
  architectTrailmix:["Architect Journey Trailmix (Trailhead)","https://trailhead.salesforce.com/users/strailhead/trailmixes/architect-trailmix-master"],
  scalability:["Salesforce Scalability Essentials (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/scalability-with-salesforce/understand-scalability-at-salesforce"],
  integrationPatterns:["Application Integration Patterns (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/app-integration-patterns/app-integration-patterns-1"],
  mcSpecialistTrail:["Prepare for Marketing Cloud Engagement Specialist (Trailhead trail)","https://trailhead.salesforce.com/content/learn/trails/prepare-for-your-salesforce-marketing-cloud-engagement-specialist-certification"],
  mcConsultantTrail:["Prepare for Marketing Cloud Engagement Consultant (Trailhead trail)","https://trailhead.salesforce.com/content/learn/trails/prepare-for-your-salesforce-marketing-cloud-engagement-consultant-certification"],
  mcConsultantGuide:["Marketing Cloud Engagement Consultant Exam Guide (official)","https://help.salesforce.com/s/articleView?id=005298946&language=en_US&type=1"],
  journeyBuilder:["Journey Builder Basics (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/journey-builder-basics/get-started-with-journey-builder"],
  accountEngagement:["Account Engagement Basics, formerly Pardot (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/pardot-basics-lightning"],
  aeSpecialist:["Prepare for Account Engagement Specialist (Trailhead trailmix)","https://trailhead.salesforce.com/users/strailhead/trailmixes/prepare-for-your-account-engagement-specialist-credential"],
  revenueTrail:["Explore Revenue Cloud Fundamentals (Trailhead trail)","https://trailhead.salesforce.com/content/learn/trails/explore-revenue-cloud-fundamentals/?d=pb"],
  cpqBasics:["Salesforce CPQ Basics (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/sf_cpq?trailmix_creator_id=kpmg-trailmixes&trailmix_slug=developer"],
  revenuePrep:["Prepare for Revenue Management Consultant (Trailhead trail)","https://trailhead.salesforce.com/content/learn/trails/prepare-for-your-salesforce-revenue-cloud-consultant-exam"],
  revenueGuide:["Revenue Management Consultant Exam Guide (official)","https://help.salesforce.com/s/articleView?id=005298978&type=1"],
  muleCert:["MuleSoft Developer certification (official)","https://trailheadacademy.salesforce.com/certificate/exam-mule-dev---Mule-Dev-201"],
  muleGuide:["MuleSoft Developer Exam Guide (official)","https://trailhead.salesforce.com/help?article=Salesforce-Certified-MuleSoft-Developer-Exam-Guide"],
  muleTraining:["Anypoint Platform Development Fundamentals DEX401 (official)","https://trailheadacademy.salesforce.com/classes/DEX401-mulesoft-development-fundamentals"],
  integrationTrail:["Explore Integration Patterns and Practices (Trailhead trail)","https://trailhead.salesforce.com/content/learn/trails/explore-integration-patterns-and-practices"],
  apiBasics:["API Basics (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/api_basics/api_basics_overview"],
  apexWebServices:["Apex Web Services (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/apex_integration_services/apex_integration_webservices"],
  testingTrail:["Explore Software Testing (Trailhead trail)","https://trailhead.salesforce.com/content/learn/trails/explore-software-testing"],
  apexTesting:["Apex Testing (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/apex_testing/apex_testing_intro"],
  provarModule:["Salesforce App Testing with Provar (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/salesforce-app-testing-with-provar?trail_id=explore-software-testing"],
  provarCatalog:["University of Provar catalog","https://provar.me/catalog"],
  accelq:["ACCELQ Academy certifications","https://academy.accelq.com/certifications"],
  istqb:["ISTQB Certified Tester Foundation Level (iSQI)","https://isqi.org/ISTQB-Certified-Tester-Foundation-Level-4.0-CTFL/CT-FL-4.2322"],
  pmTrail:["Learn Project Management Essentials (Trailhead trail)","https://trailhead.salesforce.com/content/learn/trails/learn-project-management-essentials"],
  pmModule:["Project Management Essentials (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/project-management-essentials"],
  pmPlan:["Project Management Plan — Salesforce Adaptive Methodology (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/project-management-plan-lite/get-to-know-the-template"],
  agileTrail:["Learn Salesforce Agile Practices (Trailhead trail)","https://trailhead.salesforce.com/content/learn/trails/learn-salesforce-agile-practices"],
  pmp:["PMP certification (PMI, official)","https://www.pmi.org/certifications/project-management-pmp"],
  psm:["Professional Scrum Master I (Scrum.org, official)","https://www.scrum.org/node/63190"],
  seRole:["Solution Engineer role at Salesforce (official careers)","https://salesforce.wd12.myworkdayjobs.com/en-US/External_Career_Site/details/Solution-Engineer--Pre-Sales----All-Levels_JR317953"],
  discovery:["Customer-Centric Discovery (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/customer-centric-discovery-strategies/get-started-customer-centric-discovery"],
  storytelling:["Storytelling & Communication (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/manage_the_sfdc_storytelling?trail_id=manage_the_salesforce_way"],
  presalesBen:["Master Your Salesforce Pre-Sales Meetings (Salesforce Ben)","https://www.salesforceben.com/how-to-master-salesforce-pre-sales-meetings/"],
  demoBen:["5 Steps to an Awesome Salesforce Demo (Salesforce Ben)","https://www.salesforceben.com/steps-to-deliver-an-awesome-salesforce-demo/"],
  salaryForceFolks:["ForceFolks Salesforce Salary Guide (Glassdoor compilation)","https://forcefolks.com/salesforce-salary-guide/"],
  salaryBen:["Salesforce Ben Salary Survey","https://www.salesforceben.com/average-salesforce-salaries-infographic/"],
  salaryMC:["Salesforce Ben Marketing Cloud Salary Guide","https://www.salesforceben.com/marketing-cloud-salary-guide/"],
  careerTrail:["Get Job Ready trail (Trailhead, free)","https://trailhead.salesforce.com/content/learn/trails/get-job-ready"],
  resumeModule:["Resume Writing Strategies (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/resume-strategies"],
  interviewModule:["Interview Strategies (Trailhead)","https://trailhead.salesforce.com/content/learn/modules/interview-strategies"],
  interviewBen:["Salesforce Interview Questions (Salesforce Ben)","https://www.salesforceben.com/salesforce-interview-questions/"],
  linkedinHelp:["Create a Good LinkedIn Profile (LinkedIn Help, official)","https://www.linkedin.com/help/linkedin/answer/a554351/how-do-i-create-a-good-linkedin-profile-?lang=en"],
  englishFree:["LearnEnglish free materials (British Council)","https://learnenglish.britishcouncil.org/getting-started"],
  computerBasics:["Digital Basics, free (LearnFree)","https://www.learnfree.org/series/28-day-digital-basics"],
  partnerFinder:["Find a Consultant on AppExchange (official)","https://appexchange.salesforce.com/mktcollections/curated/salesforce-consultants"],
  community:["Trailblazer Community (official)","https://trailhead.salesforce.com/trailblazercommunity"],
  first90:["30-60-90 Day Plan guide (Indeed)","https://www.indeed.com/career-advice/starting-new-job/30-60-90-day-plan"],
};
function N(id,phase,title,time,learn,why,sources,cert,project,checkpoint,tags){
  return {id,phase,title,time,learn,why,sources:sources.map(k=>S[k]),cert,project,checkpoint,tags:tags||""};
}
const FOUNDATION = (p)=>[
 N(p+"-crm","Phase 1 · Foundations","CRM & Salesforce Platform Basics","1 week",
   ["What CRM is and why companies buy it","Sales Cloud vs Service Cloud vs the platform underneath","Navigating Lightning Experience and Setup","Standard objects: Account, Contact, Lead, Opportunity, Case","How Salesforce editions, licenses and sandboxes fit together","The release cycle: three major releases a year and why admins read release notes"],
   "Every Salesforce career sits on the same platform. If you cannot explain how a lead becomes revenue and a case becomes loyalty, later topics will not stick.",
   ["platformBasics","adminTrail"],"None yet — this is pre-certification groundwork.",
   "Create a free Trailhead account and a Developer Org. Add 5 accounts, 10 contacts, 5 opportunities with realistic data.",
   "You can explain, without notes, how Lead → Opportunity → Account works and where Cases fit.","crm basics sales cloud service cloud"),
 N(p+"-data-model","Phase 1 · Foundations","Data Modeling","1–2 weeks",
   ["Standard vs custom objects","Field types and when to use each","Lookup vs Master-Detail relationships","Schema Builder and page layouts"],
   "The data model is the skeleton of every org. Admins, developers, consultants and architects all get judged on whether their model is clean.",
   ["dataModeling","adminTrail"],"Feeds Platform Foundations and Platform Administrator.",
   "Model a small real-estate business: Property and Unit custom objects related to Account and Opportunity.",
   "You can design objects and relationships for a new business on paper before touching Setup.","objects fields relationships schema"),
 N(p+"-security","Phase 1 · Foundations","Users, Security & Sharing","1–2 weeks",
   ["Profiles and permission sets","Organization-wide defaults (OWD)","Role hierarchy and sharing rules","Field-level security","Record types, page layouts and Lightning record pages","Auditing: login history, setup audit trail and field history tracking"],
   "Security is where real orgs break and where interviews probe. 'Why can't this user see this record?' is the classic Salesforce question.",
   ["security","adminTrail"],"Core Platform Administrator domain.",
   "Create two users with different profiles; prove one cannot see the other's opportunities, then fix it with a sharing rule.",
   "You can diagnose a record-visibility problem layer by layer: OWD → hierarchy → sharing → permissions.","security sharing profiles permission sets owd"),
 N(p+"-foundations-cert","Phase 1 · Foundations","Milestone: Platform Foundations","2–4 weeks",
   ["Reporting basics","User administration and sharing concepts","Customization and data management at foundation level","What each Salesforce cloud does for the business"],
   "The cheapest, gentlest first credential (USD 75, free retakes, 40 questions). Optional if you go straight to Administrator, but a confidence-building first win.",
   ["certFoundations","certOverview"],"Salesforce Certified Platform Foundations (USD 75, no prerequisite).",
   "Finish the Admin Beginner trail, then take two timed practice tests. Book the exam only after scoring 80%+ twice.",
   "Two practice scores at 80%+ and you can explain every wrong answer.","certification foundations exam")
];
const TRACKS = {
 administrator:{label:"Administrator",tagline:"Configure, automate and run the org — no code required to start.",nodes:[
  ...FOUNDATION("adm"),
  N("adm-sales","Phase 2 · Core Clouds","Sales Cloud Essentials","2 weeks",
    ["Leads, lead conversion and assignment rules","Opportunity stages, Path and Kanban","Products, price books and quotes basics","Forecasting","Campaigns and marketing attribution basics","Pipeline inspection and sales analytics"],
    "Sales Cloud is the flagship Salesforce product and the daily workspace of sales teams worldwide. Administrators who speak pipeline — leads, conversion, forecast accuracy — get hired.",
    ["leadsModule","salesConfig","adminTrail"],"Feeds Platform Administrator (Sales & Marketing Applications domain).",
    "Build a full sales pipeline for a fictional company: lead capture → conversion → stages → forecast dashboard.",
    "A sales manager could run their week from your org without asking you anything.","sales cloud leads opportunities pipeline forecast"),
  N("adm-service","Phase 2 · Core Clouds","Service Cloud Essentials","2 weeks",
    ["Cases, queues and assignment rules","Escalation rules and auto-response","Service Console basics","Knowledge articles","Entitlements, milestones and SLAs","Omni-Channel routing basics"],
    "Service Cloud powers support teams in every industry. Case management, queues and service analytics are where administrators prove business value fast.",
    ["serviceConsole","adminTrail","certAdmin"],"Feeds Platform Administrator (Service & Support Applications domain).",
    "Build a support process: case intake, priority queues, escalation after 4 hours, and a workload report.",
    "A support agent can pick up, work and close a case entirely inside your setup.","service cloud cases support console"),
  N("adm-flow","Phase 3 · Automation","Flow Builder Automation","2–3 weeks",
    ["Record-triggered flows (before/after save)","Screen flows for guided processes","Scheduled flows and subflows","Flow fault handling and debugging","When to use Flow vs validation rules vs Apex","Flow testing, versioning and deployment"],
    "Flow is the admin's superpower and a heavily weighted exam domain. Most 'we need a developer' requests are actually flows.",
    ["flowBasics","flowTrail","recordFlow"],"Core Platform Administrator domain (Automation).",
    "Automate three things: welcome task on new account, follow-up on stale opportunity, approval for large discounts.",
    "You can choose between validation rule, flow and approval process for any requirement — and defend the choice.","flow automation approval process"),
  N("adm-data-reports","Phase 3 · Automation","Data Management, Reports & Dashboards","1–2 weeks",
    ["Import/export with Data Loader and Import Wizard","Duplicate rules and data quality","Report types, filters and formulas","Dashboards managers actually read"],
    "Dirty data kills CRM adoption. Admins who keep data clean and report clearly become indispensable.",
    ["dataMgmt","reports"],"Feeds Platform Administrator (Data and Analytics Management domain).",
    "Import 200 messy records, deduplicate them, and build a pipeline + data-quality dashboard.",
    "Your dashboard answers a manager's question in under 10 seconds.","data loader reports dashboards duplicates"),
  N("adm-admin-cert","Phase 4 · Certification","Milestone: Platform Administrator","4–8 weeks",
    ["Full exam blueprint: configuration, objects, sales, service, data, automation, Agentforce basics","Timed practice exams","Hands-on org drills for weak domains"],
    "This is the credential employers name in job posts (USD 200, 60 questions, no prerequisite). It is also the prerequisite for consultant certifications.",
    ["certAdmin","adminOverview"],"Salesforce Certified Platform Administrator (USD 200).",
    "Publish a case study of your pipeline + service org with screenshots before booking the exam.",
    "Two full practice exams at 80%+ under timed conditions.","certification administrator exam adm"),
  N("adm-app-builder","Phase 5 · Grow","Platform App Builder","3–5 weeks",
    ["Declarative app design end to end","Lightning App Builder pages","Advanced formulas and validation","App lifecycle and deployment basics"],
    "App Builder proves you can design whole applications with clicks — and it counts toward Application Architect later.",
    ["lexCustom","certAppBuilder","adminOverview"],"Salesforce Certified Platform App Builder.",
    "Ship one complete custom app (e.g. property management) with pages, automation and reports.",
    "Someone else can use your app without a manual.","app builder declarative lightning pages"),
  N("adm-agentforce","Phase 5 · Grow","Agentforce & Data 360 Awareness","2–3 weeks",
    ["What Agentforce agents do and where they fit","Agent permissions and guardrails","Data 360 (formerly Data Cloud) concepts","AI use cases in sales and service"],
    "Agentforce is now inside the Administrator exam and is where Salesforce is investing. Early fluency is a global differentiator while most teams are still experimenting.",
    ["agentforceIntro","certAgentforce","data360Trail"],"Agentforce Specialist is the dedicated credential when ready.",
    "Map three agent use cases for your demo org and document the data each one needs.",
    "You can explain when an agent helps, when a flow is enough, and what data quality agents require.","agentforce ai data 360 data cloud"),
  N("adm-admin2","Phase 6 · Senior","Platform Administrator II & Senior Admin","Ongoing",
    ["Advanced sharing and security design","Complex automation and troubleshooting","Org health, release management and governance","Mentoring users and junior admins"],
    "Senior admins own org strategy, not just tickets. Administrator II (requires Platform Administrator) signals that level.",
    ["certAdmin2","adminOverview"],"Salesforce Certified Platform Administrator II.",
    "Audit a demo org end to end: security, automation, data quality, unused fields — publish the findings.",
    "You are the person teams call before buying new tools, not after.","senior advanced admin governance")
 ]},
 developer:{label:"Developer",tagline:"Build custom logic and interfaces with Apex and Lightning Web Components.",nodes:[
  ...FOUNDATION("dev"),
  N("dev-tools","Phase 2 · Developer Core","Developer Tools & Environments","1 week",
    ["Developer Org vs Trailhead Playground","Salesforce CLI and VS Code","Sandboxes and org types","Git basics for Salesforce projects"],
    "Professional developers work in version control and sandboxes, not directly in production. Tooling habits separate hobbyists from hires.",
    ["devTrail","developerRoles"],"None — tooling foundation for Platform Developer.",
    "Set up VS Code + CLI, pull your org metadata into a Git repo, and deploy one change back.",
    "You can move a change from a scratch/sandbox org to another org without manual clicking.","cli vs code git sandbox dx"),
  N("dev-apex","Phase 2 · Developer Core","Apex Fundamentals","3–4 weeks",
    ["Apex syntax, classes and methods","SOQL and SOSL queries","DML and database operations","Governor limits and bulkification"],
    "Apex is Salesforce's server-side language. Bulk-safe thinking is the skill every interview tests.",
    ["apexDb","devTrail"],"Core Platform Developer domain.",
    "Write a service class that processes 200 opportunities at once without hitting limits, with tests.",
    "Your code handles lists, not single records, and you can explain every governor limit you respect.","apex soql dml governor limits"),
  N("dev-triggers","Phase 3 · Build","Triggers & Async Apex","2–3 weeks",
    ["Trigger framework and handler pattern","Before/after trigger contexts","Queueable, Batch and Scheduled Apex","Callouts and REST basics"],
    "Triggers are where business logic lives — and where production incidents are born. Patterns and async processing keep orgs safe at scale.",
    ["apexTrig","devTrail"],"Core Platform Developer domain.",
    "Build a bulk-safe trigger framework with one handler, plus a nightly batch job that cleans stale data.",
    "You can explain trigger order of execution and when to go async instead of synchronous.","triggers async batch queueable integration"),
  N("dev-lwc","Phase 3 · Build","Lightning Web Components","3–4 weeks",
    ["HTML, CSS and JavaScript for LWC","Component communication (parent/child, events)","Wire adapters and Apex controllers","Lightning Design System styling"],
    "LWC is the modern Salesforce UI. Developers who ship polished components stand out in every market.",
    ["lwc","devTrail"],"Core Platform Developer domain; JavaScript Developer is a related credential.",
    "Build a searchable product catalog component with detail view, wired to Apex, deployed to a Lightning page.",
    "Your component handles loading, empty and error states — not just the happy path.","lwc javascript components ui"),
  N("dev-testing","Phase 4 · Quality","Testing & Deployment","2 weeks",
    ["Apex test classes and assertions","Test data factories","Change sets vs DevOps Center vs CLI deploys","Code coverage that means something"],
    "Untested code does not deploy. Testing discipline is what lets teams ship weekly instead of fearing releases.",
    ["devTrail","developerRoles"],"Required skill for Platform Developer and beyond.",
    "Reach meaningful coverage on your trigger framework with positive, negative and bulk tests.",
    "Breaking your logic breaks a test — that is the point.","testing deployment devops coverage"),
  N("dev-pd-cert","Phase 5 · Certification","Milestone: Platform Developer","4–6 weeks",
    ["Exam blueprint: Apex, SOQL, LWC, data modeling, deployment","Timed practice exams","Portfolio project polish"],
    "Platform Developer (formerly Platform Developer I) is the developer credential employers screen for, and it counts toward both architect credentials.",
    ["developerRoles","certOverview"],"Salesforce Certified Platform Developer.",
    "Publish one end-to-end project (Apex + LWC + tests) on GitHub with a README and screenshots.",
    "Two practice exams at 80%+ and a project you can walk through live.","certification developer pd1 exam"),
  N("dev-pd2","Phase 6 · Senior","Platform Developer II & Integration","Ongoing",
    ["Advanced Apex design patterns","Integration patterns and APIs","Performance and large data volumes","Mentoring and code reviews"],
    "Senior developers design systems, not just classes. Developer II and integration depth open architect-track and senior remote roles worldwide.",
    ["developerRoles","architectOverview"],"Salesforce Certified Platform Developer II.",
    "Integrate your demo org with a public REST API end to end, with error handling and logging.",
    "You can defend your design choices against scale, security and failure questions.","senior integration api architect")
 ]},
 consultant:{label:"Consultant",tagline:"Design and implement Sales/Service solutions for clients, end to end.",nodes:[
  ...FOUNDATION("con"),
  N("con-admin","Phase 2 · Prerequisite","Platform Administrator First","4–8 weeks",
    ["Full admin skill set: security, automation, data, reports","Sales and Service Cloud configuration","Agentforce basics inside the admin exam"],
    "Consultant certifications require Platform Administrator first — and clients expect consultants to configure what they design.",
    ["certAdmin","adminTrail"],"Salesforce Certified Platform Administrator (prerequisite).",
    "Build and document a complete sales + service org as your reference implementation.",
    "You hold Platform Administrator and can configure without developer help.","administrator prerequisite certification"),
  N("con-discovery","Phase 3 · Consulting Craft","Discovery & Solution Design","2–3 weeks",
    ["Running discovery workshops","Mapping business processes to Salesforce objects","Fit-gap analysis: standard vs custom","Writing requirements developers can build from"],
    "Consultants are paid for translation: business pain in, working system out. Discovery quality decides project success.",
    ["consultantRoles","certOverview"],"No exam — this is the craft behind every consultant credential.",
    "Write a solution design document for a fictional real-estate company moving to Salesforce.",
    "A developer could build from your document without asking what the business wants.","discovery requirements solution design workshops"),
  N("con-sales","Phase 4 · Specialize","Agentforce Sales Consultant","4–6 weeks",
    ["Sales process design: leads, opportunities, forecasting","Products, price books and quoting basics","Sales productivity and Agentforce for sales","Reporting for sales leadership"],
    "Formerly Sales Cloud Consultant, renamed under Agentforce branding. Sales implementations are among the most common consulting engagements worldwide.",
    ["certSales","consultantRoles"],"Salesforce Certified Agentforce Sales Consultant (requires Platform Administrator).",
    "Implement a full sales cycle for a sample company, including agent use cases and a forecast dashboard.",
    "You can demo the whole lead-to-cash story and explain every design trade-off.","sales cloud consultant agentforce sales"),
  N("con-service","Phase 4 · Specialize","Agentforce Service Consultant","4–6 weeks",
    ["Service process design: cases, entitlements, SLAs","Omni-Channel routing and Service Console","Knowledge and self-service","Agentforce for service"],
    "Formerly Service Cloud Consultant. Service transformations are high-value, sticky consulting work.",
    ["certService","serviceConsole","consultantRoles"],"Salesforce Certified Agentforce Service Consultant (requires Platform Administrator).",
    "Design a support operation with SLAs, routing and a deflection strategy; build it in a demo org.",
    "You can show how response time and resolution time improve in your design.","service cloud consultant agentforce service sla"),
  N("con-data-agent","Phase 5 · Differentiate","Data 360 & Agentforce Specialist","3–5 weeks",
    ["Data 360 concepts: ingestion, identity, activation","Agent design, actions and guardrails","Data quality prerequisites for AI","Measuring agent impact"],
    "Data + agents is Salesforce's growth story. Consultants fluent here are scarce in MENA — scarcity pays.",
    ["certData360","certAgentforce","data360Trail"],"Data 360 Consultant and/or Agentforce Specialist credentials.",
    "Map a Customer 360 data plan: sources, identity rules, and two agent use cases with success metrics.",
    "You can explain why AI fails on dirty data, with a concrete remediation plan.","data 360 data cloud agentforce ai specialist"),
  N("con-architect","Phase 6 · Senior","Toward Architect","Ongoing",
    ["Multi-cloud solution design","Integration and identity patterns","Data and sharing architecture","Governance and release strategy"],
    "Application Architect and System Architect are granted when their component certifications are complete; Certified Technical Architect sits on top with a review board.",
    ["architectOverview","appArchitect","sysArchitect"],"Application Architect / System Architect → Certified Technical Architect.",
    "Design a multi-cloud architecture for an enterprise scenario and defend it in writing.",
    "You think in trade-offs across clouds, not features inside one cloud.","architect cta application system")
 ]},
 analyst:{label:"Business Analyst",tagline:"Turn business needs into Salesforce solutions people actually adopt.",nodes:[
  ...FOUNDATION("ba"),
  N("ba-process","Phase 2 · Analysis Core","Business Process Analysis","2 weeks",
    ["Mapping current vs future processes","Stakeholder interviews and workshops","User stories and acceptance criteria","Prioritization with impact/effort"],
    "Analysts who map processes well prevent expensive rebuilds. This is the BA's core craft on any platform.",
    ["certOverview","careerTrail"],"Feeds the Business Analyst certification.",
    "Map a real process (e.g. lead handling) current-state and future-state, with pain points marked.",
    "Stakeholders agree your map matches reality — before any building starts.","process mapping user stories requirements"),
  N("ba-platform","Phase 2 · Analysis Core","Salesforce Platform for Analysts","2–3 weeks",
    ["Objects, fields and relationships from a BA lens","Standard Sales/Service features and limits","Reports and dashboards for decisions","What needs configuration vs code"],
    "A BA who knows the platform writes requirements that are buildable the first time.",
    ["adminTrail","dataModeling"],"Platform Administrator is a strong companion credential.",
    "Write requirements for a sales pipeline change, each mapped to a standard feature or a flagged customization.",
    "Developers stop asking 'is this even possible in Salesforce?' about your stories.","platform features reports dashboards"),
  N("ba-data","Phase 3 · Data & Adoption","Data, Metrics & Adoption","2 weeks",
    ["Defining KPIs and success metrics","Data quality requirements","UAT planning and test scenarios","Training and change management basics"],
    "Projects fail on adoption more than technology. BAs own the human side of go-live.",
    ["dataMgmt","reports"],"Feeds Business Analyst certification domains.",
    "Create a UAT plan and adoption dashboard for your demo org rollout.",
    "You can prove with numbers whether the system is being used and helping.","uat adoption metrics change management"),
  N("ba-cert","Phase 4 · Certification","Milestone: Business Analyst","3–5 weeks",
    ["Exam domains: discovery, process mapping, requirements, UAT, adoption","Practice exams","Portfolio of analysis artifacts"],
    "The Business Analyst credential validates the full analysis lifecycle on Salesforce projects.",
    ["certBA","certOverview","consultantRoles"],"Salesforce Certified Business Analyst.",
    "Publish an anonymized case study: problem, process maps, requirements, outcome metrics.",
    "Two practice exams at 80%+ and artifacts you can show in interviews.","certification business analyst exam"),
  N("ba-grow","Phase 5 · Grow","Consultant or Product Path","Ongoing",
    ["Deeper cloud specialization (Sales or Service)","Agentforce and Data 360 literacy","Roadmapping and stakeholder management","Optional: Platform Administrator → Consultant certs"],
    "Experienced BAs grow into consultants, product owners, or solution leads — all high-demand in digital transformation programs worldwide.",
    ["consultantRoles","certSales"],"Agentforce Sales/Service Consultant when ready.",
    "Own a quarterly roadmap for a demo org with prioritized, costed initiatives.",
    "Leadership trusts your roadmap enough to fund it.","consultant product owner roadmap growth")
 ]}
};

/* ===== Additional career tracks (v2) ===== */
const PREREQ=(p,what)=>N(p+"-prereq","Phase 1 · Prerequisite","Platform Foundations First","4–8 weeks",
 ["CRM and platform basics","Data modeling, security and sharing","Sales and Service Cloud essentials","Flow automation fundamentals"],
 "Every specialist career sits on the same platform. "+what,
 ["platformBasics","adminTrail","certFoundations"],"Platform Foundations, then Platform Administrator for most specialist paths.",
 "Complete the Admin Beginner trail and build a small sales + service org you can demo.",
 "You can explain objects, sharing, flows and reports without notes.","prerequisite foundations administrator basics");
TRACKS.architect={label:"Architect",tagline:"Design multi-cloud, data, sharing and integration architecture for enterprises.",nodes:[
 PREREQ("arc","Architects are senior first: deep admin + developer experience comes before architecture credentials."),
 N("arc-app-builder","Phase 2 · Building Blocks","Platform App Builder","3–5 weeks",["Declarative app design","Lightning pages and app lifecycle","Advanced formulas and validation"],"One of the four Application Architect prerequisites and proof you can design whole apps.","certAppBuilder lexCustom adminOverview".split(" "),"Salesforce Certified Platform App Builder.","Ship a complete custom app with pages, automation and reports.","Others use your app without a manual.","app builder declarative"),
 N("arc-developer","Phase 2 · Building Blocks","Platform Developer","4–8 weeks",["Apex, SOQL and bulkification","Lightning Web Components","Testing and deployment"],"Architects who cannot read code design fantasies. Developer is an Application Architect prerequisite.","devTrail developerRoles apexDb".split(" "),"Salesforce Certified Platform Developer.","Publish an Apex + LWC project with tests on GitHub.","You can defend code design under governor limits.","apex lwc developer"),
 N("arc-data","Phase 3 · Architecture Domains","Data Architecture","3–5 weeks",["Data modeling at enterprise scale","Large data volumes and performance","Data governance and quality","Migration and archival strategy"],"Data design decides whether an org scales or collapses under its own records.","dataArch dataModeling scalability".split(" "),"Salesforce Certified Platform Data Architect.","Design a data model for 10M+ records with archival and indexing strategy.","You can predict where a design breaks at volume.","data architect ldv governance"),
 N("arc-sharing","Phase 3 · Architecture Domains","Sharing & Visibility Architecture","3–4 weeks",["OWD, hierarchy and sharing at scale","Territory and account teams","Visibility performance pitfalls","Compliance-driven access design"],"Sharing is the hardest security layer to retrofit. Architects get it right on paper first.","sharingArch security architectOverview".split(" "),"Salesforce Certified Platform Sharing and Visibility Architect.","Design sharing for a multi-region sales org and prove access with test users.","You can diagnose any visibility issue layer by layer.","sharing visibility security architect"),
 N("arc-integration","Phase 3 · Architecture Domains","Integration Architecture","3–5 weeks",["Integration patterns: request/reply, fire-and-forget, batch","API selection and limits","Middleware vs point-to-point","Identity and SSO patterns"],"Enterprises live or die by integrations. This domain is a System Architect building block.","integrationArch integrationPatterns apiBasics".split(" "),"Salesforce Certified Platform Integration Architect.","Design an integration landscape for CRM + ERP + billing with failure handling.","You choose patterns by volume, latency and failure modes — not habit.","integration api middleware patterns"),
 N("arc-app-sys","Phase 4 · Credentials","Application & System Architect","Ongoing",["Complete the four prerequisites for each","Multi-cloud solution design","Trade-off documentation"],"Both credentials are granted automatically when their component certifications are complete — no standalone exam.","appArchCred architectOverview architectTrailmix".split(" "),"Application Architect and/or System Architect (granted on prerequisites).","Write an architecture decision record set for a multi-cloud scenario.","Your designs survive security, scale and cost review.","application system architect credentials"),
 N("arc-cta","Phase 5 · Pinnacle","Certified Technical Architect (CTA)","6–12 months prep",["Enterprise architecture across all domains","Review-board scenario practice","Communication under pressure"],"CTA is the top Salesforce credential, earned through evaluation + a live review board. Few hundred holders worldwide.","ctaOverview architectTrailmix architectOverview".split(" "),"Salesforce Certified Technical Architect.","Present and defend a full enterprise architecture to peers under time pressure.","You think in trade-offs across the whole platform.","cta technical architect review board")
]};
TRACKS.marketing={label:"Marketing Cloud",tagline:"Design data-driven journeys across Marketing Cloud Engagement and Account Engagement.",nodes:[
 PREREQ("mkt","Marketing specialists who know Sales/Service data design journeys that actually convert."),
 N("mkt-engagement","Phase 2 · Marketing Core","Marketing Cloud Engagement Basics","2–3 weeks",["Email Studio and content","Data extensions and subscriber model","Automation Studio basics","Deliverability fundamentals"],"Engagement is the flagship marketing product; its data model differs from core Salesforce and must be learned properly.","mcSpecialistTrail journeyBuilder certOverview".split(" "),"Feeds Marketing Cloud Engagement Administrator/Specialist.","Build a welcome journey with data extensions, personalization and reporting.","You can explain subscriber key vs contact key without hesitation.","marketing cloud engagement email studio"),
 N("mkt-journeys","Phase 2 · Marketing Core","Journey Builder & Automation","2–3 weeks",["Journey entry sources and goals","Decision splits and engagement splits","Automation Studio activities","Journey analytics and optimization"],"Journeys are where marketing value is created — and where bad data quietly ruins everything.","journeyBuilder mcSpecialistTrail data360Trail".split(" "),"Core Engagement Specialist/Consultant domain.","Design an abandoned-cart journey with splits, waits and exit criteria.","Your journey has a measurable goal and a control path.","journey builder automation personalization"),
 N("mkt-account-engagement","Phase 3 · B2B Marketing","Account Engagement (Pardot)","2–3 weeks",["Prospects, lists and segmentation","Forms, landing pages and scoring","Engagement Studio programs","Salesforce connector sync"],"B2B marketing runs on Account Engagement; scoring and sync are its make-or-break skills.","accountEngagement aeSpecialist salesConfig".split(" "),"Account Engagement Specialist credential path.","Build a lead-nurture program with scoring, grading and sales handoff.","Marketing and sales agree on what a qualified lead is — in the system.","pardot account engagement b2b scoring"),
 N("mkt-specialist","Phase 4 · Certification","Milestone: Engagement Specialist","3–5 weeks",["Exam domains: data, email, automation, analytics","Practice exams","Portfolio journey documentation"],"The specialist credential proves hands-on Engagement skill employers screen for.","mcSpecialistTrail certOverview journeyBuilder".split(" "),"Salesforce Certified Marketing Cloud Engagement Specialist.","Publish a journey case study with metrics design and screenshots.","Two practice exams at 80%+","certification marketing specialist exam"),
 N("mkt-consultant","Phase 5 · Consult","Engagement Consultant","4–6 weeks",["Discovery for marketing transformations","Data architecture for personalization","Cross-channel strategy","Measurement and attribution"],"Consultants design the whole marketing system, not single sends. Requires Engagement Administrator first.","mcConsultantTrail mcConsultantGuide data360Trail".split(" "),"Salesforce Certified Marketing Cloud Engagement Consultant.","Write a marketing architecture proposal: data, journeys, measurement.","You can defend channel and data choices to a CMO.","marketing consultant strategy architecture"),
 N("mkt-data-ai","Phase 6 · Differentiate","Data 360 & Agentforce for Marketing","3–4 weeks",["Unified profiles for segmentation","AI campaign orchestration concepts","Consent and privacy design","Agent-assisted marketing"],"Marketing is becoming data-first and agent-assisted; early fluency is scarce in MENA.","data360Trail agentforceIntro certData360".split(" "),"Data 360 Consultant is the adjacent credential.","Map a unified-profile segmentation plan with consent rules.","You can explain why personalization fails on fragmented data.","data 360 agentforce marketing ai")
]};
TRACKS.revenue={label:"Revenue / CPQ",tagline:"Quote-to-cash: products, pricing, CPQ and Revenue Cloud implementations.",nodes:[
 PREREQ("rev","Revenue work touches Sales Cloud deeply; pipeline fluency comes first."),
 N("rev-sales","Phase 2 · Revenue Core","Sales Cloud & Products","2 weeks",["Products and price books","Opportunity products and quotes basics","Approval processes for discounts","Forecasting and pipeline hygiene"],"Quote-to-cash starts where the opportunity closes; pricing data quality decides everything downstream.","salesConfig leadsModule certSales".split(" "),"Feeds Revenue Management Consultant.","Build a product catalog with price books and a discount approval flow.","A rep can quote without spreadsheet side-channels.","products price books quotes sales"),
 N("rev-cpq","Phase 2 · Revenue Core","Salesforce CPQ Basics","2–3 weeks",["Product bundles and options","Price rules and discount schedules","Quote templates and documents","Guided selling flows"],"CPQ is the classic quote engine still running thousands of orgs; its logic patterns transfer to Revenue Cloud.","cpqBasics revenueTrail salesConfig".split(" "),"Legacy CPQ credentials are retiring — learn concepts, certify on Revenue Management.","Configure a bundle with price rules and a branded quote document.","Complex pricing computes correctly for edge cases you designed.","cpq configure price quote bundles"),
 N("rev-cloud","Phase 3 · Revenue Cloud","Revenue Cloud Fundamentals","3–4 weeks",["Product catalog management","Pricing procedures and decision tables","Quote and order management","Billing and revenue recognition concepts"],"Revenue Cloud is Salesforce's current quote-to-cash platform and where new implementations go.","revenueTrail revenuePrep revenueGuide".split(" "),"Feeds Revenue Management Consultant.","Model a subscription product with pricing procedure and order flow.","You can trace a deal from quote to invoice to revenue.","revenue cloud billing orders subscriptions"),
 N("rev-consultant","Phase 4 · Certification","Milestone: Revenue Management Consultant","4–6 weeks",["Exam domains: catalog, pricing, quoting, orders, billing","Discovery for revenue processes","Practice exams"],"The current revenue credential (formerly Revenue Cloud Consultant) for client-facing implementations.","revenuePrep revenueGuide consultantRoles".split(" "),"Salesforce Certified Revenue Management Consultant.","Publish a quote-to-cash case study with pricing design decisions.","Two practice exams at 80%+","certification revenue consultant exam"),
 N("rev-integrate","Phase 5 · Grow","ERP & Finance Integration","3–4 weeks",["Order-to-ERP integration patterns","Tax and payment integration concepts","Revenue data for finance reporting","Controls and audit trails"],"Revenue systems must agree with finance systems; integration design is senior revenue work.","integrationPatterns apiBasics revenueGuide".split(" "),"Integration Architect is the adjacent senior credential.","Design an order sync to a fictional ERP with error handling.","Finance trusts your numbers without manual reconciliation.","erp finance integration orders"),
 N("rev-architect","Phase 6 · Senior","Revenue Architect Path","Ongoing",["Multi-entity, multi-currency design","Complex pricing governance","Quote-to-cash transformation leadership"],"Senior revenue architects lead transformations where pricing errors cost real money.","architectOverview revenueGuide consultantRoles".split(" "),"Application Architect components as the senior path.","Lead a pricing-governance design review document.","You price complexity without breaking margin or trust.","revenue architect senior transformation")
]};
TRACKS.dataai={label:"Data & AI",tagline:"Data 360, Agentforce agents and AI-ready customer data.",nodes:[
 PREREQ("dai","AI on dirty data fails publicly; platform and data foundations come first."),
 N("dai-data-quality","Phase 2 · Data Core","Data Quality & Governance","2 weeks",["Duplicate management and matching","Data governance roles and policies","Consent and privacy basics","Data quality metrics"],"Agents and analytics inherit your data quality. Governance is the unglamorous skill that makes AI work.","dataMgmt security data360Trail".split(" "),"Feeds Data 360 Consultant.","Audit a demo org's data quality and publish a remediation plan.","You can quantify duplicate and completeness problems.","data quality governance duplicates privacy"),
 N("dai-data360","Phase 2 · Data Core","Data 360 Fundamentals","3–4 weeks",["Data streams and ingestion","Data model objects and mapping","Identity resolution and unified profiles","Calculated insights and segments"],"Data 360 unifies customer data for activation and agents — Salesforce's strategic data layer.","data360Trail data360Prep certData360".split(" "),"Feeds Data 360 Consultant.","Ingest sample data, resolve identities and build a segment.","You can explain unified individual vs contact vs lead.","data 360 data cloud identity segments"),
 N("dai-agentforce","Phase 3 · Agents","Agentforce Fundamentals","2–3 weeks",["Agent topics, actions and instructions","Prompt Builder basics","Trust Layer and guardrails","Testing agents safely"],"Agents are the new interface to Salesforce; building them well is a scarce, visible skill.","agentforceIntro agentblazer certAgentforce".split(" "),"Feeds Agentforce Specialist.","Build a service agent with two actions and documented guardrails.","Your agent refuses what it should and escalates gracefully.","agentforce agents prompt builder trust"),
 N("dai-grounding","Phase 3 · Agents","Grounding Agents in Data","2–3 weeks",["Retrieval over unified data","Data libraries and search indexes","Agent permissions and data access","Measuring agent quality"],"Ungrounded agents hallucinate; grounded agents answer from your data. This is the differentiator.","dataAgentforce data360Trail certAgentforce".split(" "),"Data 360 + Agentforce combination.","Ground an agent in case/knowledge data and test answer quality.","You can show before/after answer accuracy with examples.","grounding rag agentforce data 360"),
 N("dai-specialist","Phase 4 · Certification","Milestone: Agentforce Specialist","3–5 weeks",["Exam domains: agent design, prompts, data, lifecycle","Practice exams","Agent portfolio demo"],"The dedicated agent credential (USD 200, no prerequisite) for managing Agentforce in an org.","certAgentforce agentblazer agentforceIntro".split(" "),"Salesforce Certified Agentforce Specialist.","Demo an agent end to end with guardrails and metrics.","Two practice exams at 80%+","certification agentforce specialist exam"),
 N("dai-consultant","Phase 5 · Certification","Milestone: Data 360 Consultant","4–6 weeks",["Exam domains: ingestion, modeling, identity, activation","Client discovery for data use cases","Practice exams"],"The data credential for designing Data 360 implementations for clients.","certData360 data360Prep consultantRoles".split(" "),"Salesforce Certified Data 360 Consultant.","Publish a Customer 360 architecture case study.","Two practice exams at 80%+","certification data 360 consultant exam"),
 N("dai-architect","Phase 6 · Senior","Data & AI Architect Path","Ongoing",["Enterprise data architecture","AI governance and risk","Multi-cloud activation strategy"],"Senior data/AI architects decide what the company may automate — and what it must not.","dataArch architectOverview certData360".split(" "),"Platform Data Architect as the senior component.","Write an AI governance policy for a fictional enterprise.","Leadership trusts your AI roadmap and its guardrails.","data ai architect governance senior")
]};
TRACKS.integration={label:"Integration",tagline:"APIs, MuleSoft and connecting Salesforce to everything else.",nodes:[
 PREREQ("int","You cannot integrate what you do not understand; platform and data model first."),
 N("int-apis","Phase 2 · Integration Core","APIs & Salesforce Integration Basics","2–3 weeks",["REST vs SOAP APIs","Authentication and connected apps","Bulk API and data volumes","Postman testing workflows"],"Every integration starts with API literacy: auth, limits, payloads, errors.","apiBasics integrationTrail apexWebServices".split(" "),"Feeds MuleSoft Developer and Integration Architect.","Call Salesforce REST APIs from Postman: query, create, update, handle errors.","You can debug an API failure from status code to root cause.","api rest soap postman authentication"),
 N("int-patterns","Phase 2 · Integration Core","Integration Patterns","2–3 weeks",["Request/reply vs fire-and-forget","Batch synchronization patterns","UI update and data virtualization","Middleware vs point-to-point trade-offs"],"Pattern selection is the senior skill; tools change, patterns endure.","integrationPatterns integrationTrail apiBasics".split(" "),"Core Integration Architect domain.","Design sync between Salesforce and a fictional ERP using two patterns, justified.","You choose patterns by volume, latency and failure mode.","patterns middleware sync architecture"),
 N("int-apex","Phase 3 · Build","Apex Integration Services","2–3 weeks",["Apex REST/SOAP web services","Callouts from Apex","Named credentials","Async integration and retries"],"Sometimes the integration lives inside Salesforce; Apex services are that toolbox.","apexWebServices apexDb devTrail".split(" "),"Platform Developer depth.","Expose a custom Apex REST endpoint and consume a public API with error handling.","Your integration survives timeouts and partial failures.","apex callouts web services named credentials"),
 N("int-mulesoft","Phase 3 · Build","MuleSoft Anypoint Fundamentals","3–5 weeks",["Anypoint Platform and API-led connectivity","DataWeave transformations","Flows, connectors and error handling","API design and RAML basics"],"MuleSoft is Salesforce's integration platform and a standalone career in enterprise integration programs worldwide.","muleTraining muleCert integrationTrail".split(" "),"Feeds MuleSoft Developer certification.","Build an API-led integration: system, process and experience APIs.","You can explain API-led connectivity with your own example.","mulesoft anypoint dataweave api-led"),
 N("int-mule-cert","Phase 4 · Certification","Milestone: MuleSoft Developer","3–5 weeks",["Exam domains: Anypoint, DataWeave, flows, deployment","Hands-on labs","Practice exams"],"The MuleSoft credential employers name for integration roles.","muleCert muleGuide muleTraining".split(" "),"Salesforce Certified MuleSoft Developer.","Publish an integration project with architecture diagram and tests.","Two practice exams at 80%+","certification mulesoft developer exam"),
 N("int-architect","Phase 5 · Senior","Integration Architect","Ongoing",["Enterprise integration strategy","Event-driven architecture","Identity, security and governance","Large-scale migration design"],"Integration architects own how systems talk across the whole enterprise.","integrationArch architectOverview integrationPatterns".split(" "),"Salesforce Certified Platform Integration Architect.","Design an event-driven landscape for CRM, ERP, billing and support.","Your designs handle failure as a first-class case.","integration architect events enterprise senior")
]};
TRACKS.qa={label:"QA / Tester",tagline:"Test Salesforce releases so production never becomes the test environment.",nodes:[
 PREREQ("qa","Testers who know the platform find the bugs that matter."),
 N("qa-fundamentals","Phase 2 · Testing Core","Software Testing Fundamentals","2 weeks",["Test types: unit, integration, UAT, regression","Test cases and defect lifecycle","Risk-based testing","ISTQB vocabulary"],"Shared testing language makes you credible with any delivery team.","testingTrail istqb certOverview".split(" "),"ISTQB Foundation is the generic testing credential.","Write a test plan for a sales pipeline release with entry/exit criteria.","Your test cases trace back to requirements, every time.","testing fundamentals istqb test cases"),
 N("qa-apex-tests","Phase 2 · Testing Core","Apex Testing","2 weeks",["Test classes and assertions","Test data factories","Bulk and negative testing","Coverage that means something"],"Salesforce deployments require tests; QA who reads Apex tests catches weak coverage.","apexTesting apexDb testingTrail".split(" "),"Developer-track depth.","Review a trigger's tests and add missing negative/bulk cases.","Breaking logic breaks a test — and you can prove it.","apex testing coverage unit tests"),
 N("qa-manual","Phase 3 · Salesforce QA","Manual & UAT Testing on Salesforce","2–3 weeks",["Testing flows, validation and sharing","Permission-based test scenarios","UAT coordination with business users","Release regression checklists"],"Most Salesforce QA is configuration testing: flows, sharing and permissions are where defects hide.","testingTrail security flowTrail".split(" "),"Business Analyst UAT domain overlaps here.","Execute a regression suite for a demo org release and log defects properly.","You test as each persona, not just as admin.","uat manual regression sharing flows"),
 N("qa-automation","Phase 3 · Salesforce QA","Test Automation (Provar / ACCELQ)","3–4 weeks",["Metadata-aware UI testing","Reusable test components","CI integration for test runs","Choosing automation candidates"],"Salesforce UI changes break naive automation; metadata-aware tools exist for this reason.","provarModule provarCatalog accelq".split(" "),"Provar/ACCELQ academy certifications.","Automate five critical journeys (lead conversion, case closure, approval).","Your suite survives a page-layout change without rewrites.","provar accelq automation ui testing"),
 N("qa-release","Phase 4 · Delivery","Release & Regression Strategy","2 weeks",["Sandbox strategy for testing","Seed data for realistic tests","Release notes and go/no-go criteria","Defect triage with developers"],"QA owns release confidence; strategy beats heroic last-minute testing.","testingTrail agileTrail certOverview".split(" "),"Delivery/PM adjacency.","Design a sandbox + regression strategy for monthly releases.","Releases stop being scary events for the business.","release regression sandbox strategy"),
 N("qa-grow","Phase 5 · Grow","QA Lead / Test Architect","Ongoing",["Test strategy across clouds","Quality metrics and reporting","Mentoring and tooling decisions"],"Senior QA shapes how the whole program ships safely.","istqb provarCatalog testingTrail".split(" "),"ISTQB advanced levels / tool certifications.","Publish a quality dashboard: coverage, defects, escape rate.","Leadership funds quality because you quantify it.","qa lead test architect quality senior")
]};
TRACKS.delivery={label:"Project Manager",tagline:"Deliver Salesforce programs on time: scope, sprints, stakeholders, go-live.",nodes:[
 PREREQ("pm","PMs who understand the platform estimate honestly and spot risk early."),
 N("pm-essentials","Phase 2 · Delivery Core","Project Management Essentials","2 weeks",["Scope, schedule, budget triangle","Stakeholder mapping","Risk and issue management","Status reporting that executives read"],"Delivery fundamentals transfer everywhere; Salesforce programs add platform-specific risks.","pmTrail pmModule pmp".split(" "),"PMP is the generic senior credential.","Write a project charter and RAID log for a fictional CRM rollout.","Sponsors trust your status report because it surfaces bad news early.","project management scope risk stakeholders"),
 N("pm-agile","Phase 2 · Delivery Core","Agile Delivery on Salesforce","2–3 weeks",["Scrum roles, sprints and ceremonies","Backlog refinement with BAs","Demo-driven stakeholder feedback","Salesforce release cadence planning"],"Most Salesforce delivery is agile; sprint discipline is the PM's daily craft.","agileTrail pmPlan psm".split(" "),"Professional Scrum Master I is a common credential.","Run a two-week sprint simulation: backlog, standups, demo, retro.","Your team finishes what it commits to, visibly.","agile scrum sprints backlog delivery"),
 N("pm-methodology","Phase 3 · Salesforce Delivery","Salesforce Delivery Methodology","2 weeks",["Discovery → design → build → test → deploy → hypercare","Data migration workstream planning","Training and adoption planning","Cutover and go-live checklists"],"Salesforce projects fail on data and adoption, not configuration. Plan those workstreams first.","pmPlan pmTrail dataMgmt".split(" "),"Consultant-track adjacency.","Build a full delivery plan with migration and training workstreams.","Go-live week holds no surprises you did not list.","methodology migration adoption go-live"),
 N("pm-stakeholders","Phase 3 · Salesforce Delivery","Stakeholders & Change","2 weeks",["Executive steering and escalation","Change management and champions","Vendor/partner management","Benefits realization tracking"],"Technology is half the project; people changing habits is the other half.","pmModule discovery storytelling".split(" "),"Business Analyst change domain overlaps.","Create a change plan with champion network and adoption metrics.","Adoption numbers move because you planned for humans.","change management stakeholders adoption"),
 N("pm-cert","Phase 4 · Certification","Milestone: PMP or PSM I","4–8 weeks",["Choose: PMP (broad, senior) vs PSM I (agile, faster)","Practice exams","Delivery portfolio evidence"],"Credentials open PM doors; delivery evidence keeps them open.","pmp psm pmTrail".split(" "),"PMP (PMI) or Professional Scrum Master I (Scrum.org).","Publish an anonymized delivery case study: plan, risks, outcome.","Two practice exams at 80%+","certification pmp scrum psm exam"),
 N("pm-program","Phase 5 · Senior","Program / Delivery Lead","Ongoing",["Multi-workstream program governance","Portfolio prioritization","Partner and budget ownership"],"Senior delivery leads run transformation programs, especially in large enterprise transformation programs.","pmPlan agileTrail architectOverview".split(" "),"Program-level experience over further exams.","Design governance for a three-cloud program.","Executives fund your roadmap because delivery is predictable.","program delivery lead governance senior")
]};
TRACKS.presales={label:"Pre-Sales / SE",tagline:"Win deals with discovery, storytelling and demos that solve real problems.",nodes:[
 PREREQ("se","Solution Engineers must demo the platform fluently before they can sell its value."),
 N("se-discovery","Phase 2 · Pre-Sales Core","Customer-Centric Discovery","2 weeks",["Pain, impact and urgency questions","Stakeholder mapping in deals","Qualifying technical fit","Discovery call structure"],"Great demos start with great discovery; features without pain do not sell.","discovery presalesBen seRole".split(" "),"No dedicated SE exam — craft + platform certs.","Run a mock discovery call and write the pain/impact summary.","Prospects feel understood before they see a single screen.","discovery presales pain qualification"),
 N("se-story","Phase 2 · Pre-Sales Core","Storytelling & Demo Craft","2–3 weeks",["Demo narrative: hero, pain, resolution","Building demo orgs and data","Handling objections live","Demo timing and recovery from failures"],"The demo is theater with a business case. Story structure makes features memorable.","storytelling demoBen presalesBen".split(" "),"Platform Administrator proves demo-org skill.","Record a 10-minute demo solving one persona's problem end to end.","Your demo tells one story, not twenty features.","storytelling demo presentation presales"),
 N("se-solution","Phase 3 · Solution Design","Solution Design for Deals","2–3 weeks",["Mapping requirements to clouds","Fit-gap and RFP responses","Integration and security Q&A","Proof-of-concept scoping"],"SEs translate between sales promises and delivery reality — honestly.","seRole discovery architectOverview".split(" "),"Consultant certifications strengthen SE credibility.","Write an RFP response section with architecture diagram.","Delivery thanks you for promises that are buildable.","solution design rfp poc architecture"),
 N("se-agentforce","Phase 3 · Solution Design","Demoing Agentforce & Data 360","2 weeks",["Agent use-case demos","Data readiness conversations","Trust and guardrail messaging","ROI framing for AI"],"AI demos are the current pre-sales battleground; grounded, honest demos win.","agentforceIntro data360Trail certAgentforce".split(" "),"Agentforce Specialist is a strong SE credential.","Demo an agent solving a service use case with guardrails shown.","You can answer 'what if it hallucinates?' with architecture.","agentforce demo ai data 360 presales"),
 N("se-certs","Phase 4 · Certification","Milestone: Admin + Specialist Certs","4–8 weeks",["Platform Administrator as credibility base","Agentforce Specialist or Sales Consultant next","Demo portfolio polish"],"SE hiring screens on platform depth plus communication; certs prove the first half.","certAdmin certAgentforce certSales".split(" "),"Platform Administrator → Agentforce Specialist / Sales Consultant.","Publish two demo videos with written solution notes.","Two practice exams at 80%+ per credential.","certification administrator agentforce sales"),
 N("se-senior","Phase 5 · Senior","Senior / Principal Solution Engineer","Ongoing",["Strategic account architecture","Executive presentations","Mentoring SE teams","Product feedback loops"],"Principal SEs shape deals and product direction at the largest accounts.","seRole architectOverview storytelling".split(" "),"Architect components for the deepest roles.","Lead a mock executive briefing on a multi-cloud vision.","C-levels ask for you by name.","senior principal solution engineer strategy")
]};

/* --- Landscape expansion: every track runs Zero -> Hired -> Grow --- */
const TRACK_META={
 administrator:{role:"Administrator",proof:"a Sales + Service org with flows, sharing and dashboards",interview:"sharing diagnosis, Flow vs validation rules, reports, user adoption",next:"Platform App Builder, then Agentforce Specialist or a consultant cert",timeline:"4–7 months part-time to job-ready (estimate)"},
 developer:{role:"Developer",proof:"an Apex + LWC app with tests and a GitHub repo",interview:"bulkification, governor limits, trigger design, LWC lifecycle, testing",next:"Platform Developer II or Integration Architect components",timeline:"6–10 months part-time to job-ready (estimate)"},
 consultant:{role:"Consultant",proof:"a full Sales or Service implementation case study with discovery notes",interview:"discovery, fit-gap, data migration, adoption and stakeholder management",next:"the other cloud consultant cert, then Data 360 / Agentforce Specialist",timeline:"6–9 months part-time to job-ready (estimate)"},
 analyst:{role:"Business Analyst",proof:"a process map, user stories and UAT plan for a real workflow",interview:"requirements elicitation, process mapping, UAT, change and adoption",next:"Platform Administrator or a consultant certification",timeline:"4–7 months part-time to job-ready (estimate)"},
 architect:{role:"Architect",proof:"architecture decision records for a multi-cloud scenario",interview:"trade-offs across data, sharing, integration, security and scale",next:"Application + System Architect, then CTA preparation",timeline:"2–4 years of platform experience first (estimate) — not a first job"},
 marketing:{role:"Marketing Cloud Specialist",proof:"a welcome + re-engagement journey with data model and metrics",interview:"subscriber/contact keys, journey design, deliverability, consent",next:"Engagement Consultant, then Data 360 Consultant",timeline:"5–8 months part-time to job-ready (estimate)"},
 revenue:{role:"Revenue / CPQ Consultant",proof:"a quote-to-cash build: catalog, pricing rules, quote document, order flow",interview:"pricing logic, bundles, approvals, billing and finance reconciliation",next:"Application Architect components / revenue architecture depth",timeline:"6–9 months part-time to job-ready (estimate)"},
 dataai:{role:"Data & AI Specialist",proof:"a grounded Agentforce agent demo with guardrails and quality tests",interview:"identity resolution, grounding, Trust Layer, agent evaluation",next:"Data 360 Consultant + Agentforce Specialist pair, then Data Architect",timeline:"5–8 months part-time to job-ready (estimate)"},
 integration:{role:"Integration / MuleSoft Developer",proof:"an API-led integration with error handling and architecture diagram",interview:"API patterns, auth, DataWeave, failure modes and retries",next:"Platform Integration Architect",timeline:"6–10 months part-time to job-ready (estimate)"},
 qa:{role:"QA / Tester",proof:"a regression suite and automated journeys for a demo org release",interview:"risk-based testing, sharing/permission scenarios, defect lifecycle",next:"ISTQB advanced levels and test automation depth",timeline:"4–7 months part-time to job-ready (estimate)"},
 delivery:{role:"Project Manager",proof:"a delivery plan with RAID log, migration and adoption workstreams",interview:"scope control, stakeholder escalation, agile delivery, go-live readiness",next:"PMP/PSM depth, then program delivery leadership",timeline:"5–8 months part-time plus delivery experience (estimate)"},
 presales:{role:"Solution Engineer",proof:"two recorded demos solving one persona problem each, with solution notes",interview:"discovery, storytelling, fit-gap, handling objections and AI trust questions",next:"Agentforce Specialist / Sales Consultant, then architect components",timeline:"5–8 months part-time to job-ready (estimate)"}
};
Object.keys(TRACKS).forEach(function(key){
  const m=TRACK_META[key], t=TRACKS[key];
  const zero=N(key+"-zero","Phase 0 · Zero","Start From Zero: Computer, English & CRM Basics","1–3 weeks",
    ["Computer confidence: files, browser, spreadsheets, typing","English for work: reading docs, writing updates, speaking in meetings","What CRM means for a business, in plain words","Create free Trailhead and LinkedIn accounts"],
    "Nobody is born knowing Salesforce. This phase removes the three silent blockers — computer skills, English, and business basics — before they slow you down.",
    ["computerBasics","englishFree","platformBasics","adminTrail"],"None — this is before certifications.",
    "Write a one-page note: what CRM is, why companies pay for it, and which "+m.role+" work sounds interesting to you.",
    "You can use a spreadsheet, follow an English tutorial, and explain CRM to a friend.","zero beginner english computer basics start");
  const tail=[
   N(key+"-proof","Phase · Job Hunt — Proof","Build Proof: Portfolio Project","2–4 weeks",
    ["Turn your best org build into a case study: problem, build, result","Screenshots and a short demo video","Publish on a portfolio page and GitHub where relevant","Write one article explaining a decision you made","Add a README with architecture diagram, data model and setup steps","Record a 3-minute walkthrough a hiring manager can watch on a phone"],
    "Employers hire proof, not promises. One honest, well-documented project beats a list of badges.",
    ["careerTrail","resumeModule","interviewModule"],"Your track certification, linked and verifiable.",
    "Publish a case study of "+m.proof+". Label personal-org work honestly — never invent a client.",
    "A stranger can open your portfolio and understand what you built in 2 minutes.","portfolio project proof case study github"),
   N(key+"-apply","Phase · Job Hunt — Apply","CV, LinkedIn & Where to Apply","2 weeks, then ongoing",
    ["One-page CV: role, skills, certifications, projects with results","LinkedIn headline naming the role and clouds — no fake titles","Apply in parallel: internships and fresh roles while you keep learning","Partners hire implementers; internal companies hire owners — target both","Remote and global roles: time-zone overlap, async writing and English interviews","Track applications, referrals and follow-ups in a simple pipeline"],
    "Waiting until you feel ready is the most expensive mistake. Internships expect foundations, and every interview teaches you the market.",
    ["resumeModule","linkedinHelp","partnerFinder","community"],"List earned certifications only — 'in preparation' is honest, claiming is not.",
    "Build a target list of 30 employers: implementation partners, companies running Salesforce internally, and remote-first postings. Apply to 5 roles this week and track every application.",
    "CV, LinkedIn and portfolio tell one focused "+m.role+" story, and applications are flowing.","cv linkedin apply internship jobs partners"),
   N(key+"-interview","Phase · Job Hunt — Interview","Interview Preparation","2–3 weeks",
    ["Your 30-second story: background, proof, target role","Technical core: "+m.interview,"Explain your portfolio project end to end, including mistakes","Questions to ask them: team, org maturity, growth path"],
    "Interviews test whether you can explain, not just click. Short, honest, evidence-backed answers win.",
    ["careerTrail","interviewModule","interviewBen"],"Bring your Trailhead profile link — employers verify there.",
    "Record yourself answering 10 questions in English. Re-record until each answer is under 2 minutes and clear.",
    "You can whiteboard your specialty's core concepts without notes.","interview preparation questions english"),
   N(key+"-first90","Phase · First Job","First 90 Days in the Role","First 3 months",
    ["Days 1–30: learn the org, users and processes before changing anything","Days 31–60: own small tickets end to end, document everything","Days 61–90: propose one improvement with business impact","Find a mentor inside or outside the company"],
    "The first job is where learning compounds. Reliability and documentation build your reputation faster than heroics.",
    ["first90","community","careerTrail"],"Plan the next certification with your manager.",
    "Keep a weekly wins log: tickets closed, users helped, lessons learned. It becomes your review and next CV.",
    "Your manager trusts you with real work unsupervised.","first job 90 days onboarding mentor"),
   N(key+"-grow","Phase · Grow","Grow: Next Certification & Salary","Ongoing",
    ["Next step on this track: "+m.next,"Specialize where demand is scarce: AI, data, integration","Mentor others and publish what you learn","Renegotiate from sourced salary bands, not feelings"],
    "Careers compound: each certification and visible project raises your ceiling in local, remote and global markets.",
    ["certOverview","salaryForceFolks","salaryBen","community"],"See the certification ladder and salary table on this page.",
    "Set a 12-month plan: one certification, two published projects, one community talk or article series.",
    "Your market value is visibly higher than 12 months ago — with evidence.","grow salary next certification promotion")
  ];
  t.nodes=[zero].concat(t.nodes,tail);
  t.timeline=m.timeline;
});

const CAREERS=[
 {role:"Salesforce Administrator",track:"administrator",does:"Configures the org, manages users/security, builds flows and reports, keeps data clean, enables users.",first:"Platform Foundations → Platform Administrator",salary:"US $81k–$125k total pay, ~$100k median",src:["ForceFolks / Glassdoor","https://forcefolks.com/salesforce-salary-guide/"],official:["Administrator certifications (official)","https://trailhead.salesforce.com/credentials/administratoroverview"]},
 {role:"Salesforce Developer",track:"developer",does:"Writes Apex and LWC, builds integrations, tests and deploys custom functionality.",first:"Platform Developer (admin basics first)",salary:"US $108k–$160k total pay, ~$131k median",src:["ForceFolks / Glassdoor","https://forcefolks.com/salesforce-salary-guide/"],official:["Developer certifications (official)","https://trailheadacademy.salesforce.com/roles/developer"]},
 {role:"Salesforce Consultant",track:"consultant",does:"Runs discovery, designs Sales/Service solutions, configures implementations for clients.",first:"Platform Administrator → Agentforce Sales/Service Consultant",salary:"US $95k–$152k total pay, ~$120k median",src:["ForceFolks / Glassdoor","https://forcefolks.com/salesforce-salary-guide/"],official:["Consultant certifications (official)","https://trailheadacademy.salesforce.com/roles/consultant"]},
 {role:"Salesforce Business Analyst",track:"analyst",does:"Maps processes, writes requirements and user stories, runs UAT, drives adoption.",first:"Business Analyst (Platform Administrator helps)",salary:"US $93k–$143k total pay, ~$115k median",src:["ForceFolks / Glassdoor","https://forcefolks.com/salesforce-salary-guide/"],official:["Business Analyst exam (official)","https://trailheadacademy.salesforce.com/certificate/exam-business-analyst---BA-201"]},
 {role:"Salesforce Architect",track:"architect",does:"Designs multi-cloud, integration, data and security architecture for enterprises.",first:"App Builder + Platform Developer → domain architect certs",salary:"US $121k–$181k total pay, ~$147k median; Technical Architect $139k–$214k, ~$172k",src:["ForceFolks / Glassdoor","https://forcefolks.com/salesforce-salary-guide/"],official:["Architect certifications (official)","https://trailhead.salesforce.com/credentials/architectoverview"]},
 {role:"Marketing Cloud Specialist / Consultant",track:"marketing",does:"Builds journeys, segmentation and cross-channel campaigns on Engagement and Account Engagement.",first:"Marketing Cloud Engagement Specialist",salary:"US senior consultant median $134k; admin intermediate $95k, senior $117k (survey)",src:["Salesforce Ben Marketing Cloud Salary Guide","https://www.salesforceben.com/marketing-cloud-salary-guide/"],official:["Engagement Specialist prep trail (official)","https://trailhead.salesforce.com/content/learn/trails/prepare-for-your-salesforce-marketing-cloud-engagement-specialist-certification"]},
 {role:"Revenue / CPQ Consultant",track:"revenue",does:"Implements quote-to-cash: catalog, pricing, CPQ/Revenue Cloud, orders and billing.",first:"Revenue Management Consultant",salary:"No reliable public benchmark found; secondary citations ~$127k–$139k US (small samples) — treat with caution",src:["Secondary citation summary","https://usa.brainstation-23.com/top-salesforce-cpq-development-companies-in-usa/"],official:["Revenue Management Consultant Exam Guide (official)","https://help.salesforce.com/s/articleView?id=005298978&type=1"]},
 {role:"Data & AI Specialist (Data 360 / Agentforce)",track:"dataai",does:"Unifies customer data, builds and governs AI agents, measures agent impact.",first:"Agentforce Specialist and/or Data 360 Consultant",salary:"No reliable public benchmark yet — role is new; job postings range widely (e.g. US $92k–$203k listings)",src:["Salesforce Ben AI salary analysis","https://www.salesforceben.com/will-ai-skills-land-you-a-better-salesforce-salary-in-2026/"],official:["Agentforce Specialist exam (official)","https://trailheadacademy.salesforce.com/certificate/exam-agentforce-specialist---AI-201"]},
 {role:"Integration / MuleSoft Developer",track:"integration",does:"Connects Salesforce to ERPs, billing and everything else via APIs and MuleSoft.",first:"MuleSoft Developer",salary:"US average $122k, typical range $104k–$145k (630 salaries)",src:["Glassdoor MuleSoft Developer","https://www.glassdoor.com.hk/Salaries/us-mulesoft-developer-salary-SRCH_IL.0,2_IN1_KO3,21.htm"],official:["MuleSoft Developer certification (official)","https://trailheadacademy.salesforce.com/certificate/exam-mule-dev---Mule-Dev-201"]},
 {role:"Salesforce QA / Tester",track:"qa",does:"Tests flows, sharing, releases and integrations; automates regression with Provar/ACCELQ.",first:"ISTQB Foundation + Salesforce testing trail",salary:"US QA Engineer average $118k, typical range $92k–$154k (general QA, not Salesforce-only)",src:["Glassdoor QA Engineer","https://www.glassdoor.com/Salaries/qa-engineer-salary-SRCH_KO0,11.htm"],official:["Explore Software Testing trail (official)","https://trailhead.salesforce.com/content/learn/trails/explore-software-testing"]},
 {role:"Salesforce Project Manager / Delivery Lead",track:"delivery",does:"Owns scope, sprints, stakeholders, migration, training and go-live for Salesforce programs.",first:"PSM I or PMP + Salesforce delivery methodology",salary:"US average $110k, range $70k–$174k (341 postings)",src:["Indeed Salesforce Project Manager","https://www.indeed.com/career/salesforce-project-manager/salaries"],official:["Project Management Essentials (official)","https://trailhead.salesforce.com/content/learn/modules/project-management-essentials"]},
 {role:"Pre-Sales / Solution Engineer",track:"presales",does:"Wins deals with discovery, solution design and demos that solve real customer problems.",first:"Platform Administrator → Agentforce Specialist / Sales Consultant",salary:"US Solution Engineer average $123k, majority range $102k–$141k (general SE)",src:["ZipRecruiter Solution Engineer","https://www.ziprecruiter.com/Salaries/Solution-Engineer-Salary"],official:["Solution Engineer role at Salesforce (official)","https://salesforce.wd12.myworkdayjobs.com/en-US/External_Career_Site/details/Solution-Engineer--Pre-Sales----All-Levels_JR317953"]}
];

const LS_KEY="sf-roadmap-progress-v1";
let progress={};
try{progress=JSON.parse(localStorage.getItem(LS_KEY)||"{}")}catch(e){progress={}}
let currentTrack="administrator", selectedId=null, detailOpen=false, lastFocus=null;
const $=s=>document.querySelector(s);
function save(){try{localStorage.setItem(LS_KEY,JSON.stringify(progress))}catch(e){}}
function trackNodes(t){return TRACKS[t].nodes}
function pct(t){const n=trackNodes(t);const d=n.filter(x=>progress[x.id]).length;return n.length?Math.round(d/n.length*100):0}
const GROUPS=[["Core careers",["administrator","developer","consultant","analyst"]],["Specialist careers",["architect","marketing","revenue","dataai","integration"]],["Delivery & growth",["qa","delivery","presales"]]];
function buildTabs(){
  const wrap=$("#trackTabs");wrap.innerHTML="";
  GROUPS.forEach(([g,keys])=>{
    const box=document.createElement("div");box.className="tab-group";
    box.innerHTML='<span class="tab-group-label">'+g+'</span>';
    const row=document.createElement("div");row.className="tab-row";row.setAttribute("role","tablist");row.setAttribute("aria-label",g);
    keys.forEach(t=>{
      const b=document.createElement("button");b.type="button";b.className="track-tab";b.dataset.track=t;b.setAttribute("role","tab");
      b.innerHTML=TRACKS[t].label+'<span class="tab-pct">0%</span>';
      b.addEventListener("click",()=>selectTrack(t,true));row.appendChild(b);
    });
    box.appendChild(row);wrap.appendChild(box);
  });
}
function renderTabs(){
  document.querySelectorAll(".track-tab").forEach(b=>{
    const t=b.dataset.track,active=t===currentTrack;
    b.classList.toggle("active",active);b.setAttribute("aria-selected",active?"true":"false");
    const el=b.querySelector(".tab-pct"); if(el) el.textContent=pct(t)+"%";
  });
  $("#trackTagline").textContent=TRACKS[currentTrack].tagline;
  const next=trackNodes(currentTrack).find(n=>!progress[n.id]);
  const el=$("#nextStep");
  if(el)el.innerHTML=next?'<strong>Your next step:</strong> '+next.title+' <span>('+next.time+')</span> <button type="button" id="nextStepBtn">Open step →</button>':'<strong>Track complete.</strong> Pick another career track or revisit checkpoints.';
  const btn=$("#nextStepBtn");if(btn)btn.addEventListener("click",()=>openNode(next,currentTrack,btn));
}
function difficulty(node){
  const ph=node.phase.toLowerCase();
  if(ph.includes("phase 0")||ph.includes("phase 1")||ph.includes("phase 2"))return "Beginner";
  if(ph.includes("phase 3")||ph.includes("phase 4"))return "Intermediate";
  return "Advanced";
}
function renderProgress(){
  const n=trackNodes(currentTrack),d=n.filter(x=>progress[x.id]).length,p=pct(currentTrack);
  $("#progressFill").style.width=p+"%";
  $("#progressText").textContent=d+" of "+n.length+" steps complete · "+p+"%";
  $("#progressBar").setAttribute("aria-valuenow",p);
}
function nodeCard(node,side){
  const row=document.createElement("div");
  row.className="tree-row "+side+(progress[node.id]?" done":"")+(selectedId===node.id?" selected":"");
  const mine=node.id==="adm-foundations-cert"?' <span class="my-step">My current step</span>':"";
  row.innerHTML='<span class="tree-dot" aria-hidden="true"></span>'+
    '<div class="tree-card">'+
      '<label class="node-check" title="Mark complete"><input type="checkbox" '+(progress[node.id]?"checked":"")+' aria-label="Mark '+node.title+' complete"><span></span></label>'+
      '<button type="button" class="node-btn" aria-pressed="'+(selectedId===node.id)+'" aria-haspopup="dialog">'+
        '<span class="node-main"><strong>'+node.title+mine+'</strong>'+
        '<small><span class="diff-badge">'+difficulty(node)+'</span> '+node.time+
        (node.cert&&node.cert!=="None yet — this is pre-certification groundwork."?" · "+node.cert.split("(")[0].trim():"")+
        '</small></span><span class="node-arrow" aria-hidden="true">→</span></button>'+
    '</div>';
  row.querySelector("input").addEventListener("change",e=>{
    if(e.target.checked)progress[node.id]=true;else delete progress[node.id];
    save();renderTabs();renderProgress();renderNodes();
    if(detailOpen&&selectedId===node.id)renderDetail(node);
  });
  const btn=row.querySelector(".node-btn");
  btn.addEventListener("click",()=>openNode(node,node._track,btn));
  return row;
}
function renderNodes(){
  const q=($("#nodeSearch").value||"").trim().toLowerCase();
  const wrap=$("#nodeMap");wrap.innerHTML="";let lastPhase="",shown=0,side=0;
  wrap.classList.toggle("searching",!!q);
  const pool=q?Object.keys(TRACKS).flatMap(t=>TRACKS[t].nodes.map(n=>({...n,_track:t}))):trackNodes(currentTrack).map(n=>({...n,_track:currentTrack}));
  pool.forEach(node=>{
    const hay=(node.title+" "+node.phase+" "+node.learn.join(" ")+" "+node.tags+" "+node.cert+" "+TRACKS[node._track].label).toLowerCase();
    if(q&&!hay.includes(q))return;
    shown++;
    const phaseKey=node._track+"|"+node.phase;
    if(phaseKey!==lastPhase){lastPhase=phaseKey;side=0;
      const h=document.createElement("div");h.className="tree-phase";h.id="phase-"+node._track+"-"+node.phase.toLowerCase().replace(/[^a-z0-9]+/g,"-");
      h.innerHTML='<h3>'+(q?TRACKS[node._track].label+" · ":"")+node.phase+'</h3>';
      wrap.appendChild(h);}
    wrap.appendChild(nodeCard(node,side++%2?"right":"left"));
  });
  if(!shown){const p=document.createElement("p");p.className="no-results";p.textContent="No steps match your search. Try “flow”, “apex” or “certification”.";wrap.appendChild(p);}
  $("#searchCount").textContent=q?shown+" matching step"+(shown===1?"":"s")+" across all tracks":"";
  renderPhaseIndex();
}
function renderDetail(node){
  const el=$("#detailPanel");
  const src=node.sources.map(s=>'<li><a href="'+s[1]+'" target="_blank" rel="noopener">'+s[0]+' ↗</a></li>').join("");
  const learn=node.learn.map(x=>"<li>"+x+"</li>").join("");
  el.innerHTML='<button type="button" class="detail-close" aria-label="Close step details">✕</button>'+
   '<p class="detail-phase">'+TRACKS[currentTrack].label+' · '+node.phase+' · '+node.time+'</p><h3>'+node.title+'</h3>'+
   (node.id==="adm-foundations-cert"?'<p class="my-note">Where Omar is now: Trailhead Explorer (14 badges, 3,050 points), preparing for Platform Foundations.</p>':"")+
   '<h4>What to learn</h4><ul>'+learn+'</ul>'+
   '<h4>Why it matters</h4><p>'+node.why+'</p>'+
   '<h4>Free sources</h4><ul class="source-list">'+src+'</ul>'+
   '<h4>Certification milestone</h4><p>'+node.cert+'</p>'+
   '<h4>Project to build</h4><p>'+node.project+'</p>'+
   '<h4>Checkpoint — move on when</h4><p>'+node.checkpoint+'</p>'+
   '<label class="detail-check"><input type="checkbox" id="detailDone" '+(progress[node.id]?"checked":"")+'> Mark this step complete</label>';
  el.querySelector(".detail-close").addEventListener("click",closeDetail);
  el.querySelector("#detailDone").addEventListener("change",e=>{
    if(e.target.checked)progress[node.id]=true;else delete progress[node.id];
    save();renderTabs();renderProgress();renderNodes();renderDetail(node);
  });
}
function openNode(node,track,focusEl){
  if(track&&track!==currentTrack){currentTrack=track;renderTabs();renderProgress();}
  selectedId=node.id;lastFocus=focusEl||document.activeElement;
  renderNodes();renderDetail(node);
  detailOpen=true;
  document.body.classList.add("detail-open");
  $("#detailOverlay").hidden=false;
  const panel=$("#detailPanel");panel.hidden=false;
  requestAnimationFrame(()=>panel.classList.add("open"));
  panel.scrollTop=0;
  const close=panel.querySelector(".detail-close");if(close)close.focus({preventScroll:true});
}
function closeDetail(){
  detailOpen=false;
  const panel=$("#detailPanel");
  panel.classList.remove("open");
  document.body.classList.remove("detail-open");
  $("#detailOverlay").hidden=true;
  setTimeout(()=>{if(!detailOpen)panel.hidden=true;},300);
  if(lastFocus&&document.contains(lastFocus))lastFocus.focus({preventScroll:true});
}
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&detailOpen)closeDetail();});
function selectTrack(t,scroll){
  currentTrack=t;const first=trackNodes(t).find(n=>!progress[n.id])||trackNodes(t)[0];
  selectedId=first.id;renderTabs();renderProgress();renderNodes();renderDetail(first);
  if(scroll)($("#tree")||$("#nodeMap")).scrollIntoView({behavior:"smooth",block:"start"});
}
$("#nodeSearch").addEventListener("input",renderNodes);
$("#resetProgress").addEventListener("click",()=>{
  if(!confirm("Reset progress for the "+TRACKS[currentTrack].label+" track?"))return;
  trackNodes(currentTrack).forEach(n=>delete progress[n.id]);save();selectTrack(currentTrack,false);
});
const copyBtn=$("#copyLink");
if(copyBtn)copyBtn.addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText("https://omargabo83.github.io/roadmap/");copyBtn.textContent="Copied ✓";}
  catch(e){copyBtn.textContent="Copy failed — use the address bar";}
  setTimeout(()=>copyBtn.textContent="Copy link",2200);
});
function renderCareers(){
  const grid=$("#careerGrid");if(!grid)return;grid.innerHTML="";
  CAREERS.forEach(c=>{
    const a=document.createElement("article");a.className="career-card";
    a.innerHTML="<h3>"+c.role+"</h3><p>"+c.does+'</p><p class="cc-label">First certification</p><p>'+c.first+'</p><p class="cc-label">Salary in USD (sourced)</p><p class="cc-salary">'+c.salary+'</p><p class="cc-links"><a href="'+c.src[1]+'" target="_blank" rel="noopener">Salary source: '+c.src[0]+' ↗</a><br><a href="'+c.official[1]+'" target="_blank" rel="noopener">'+c.official[0]+' ↗</a></p><button type="button" class="cc-track-btn">Open '+TRACKS[c.track].label+' track →</button>';
    a.querySelector(".cc-track-btn").addEventListener("click",()=>selectTrack(c.track,true));
    grid.appendChild(a);
  });
}
$("#detailOverlay").addEventListener("click",closeDetail);
buildTabs();renderCareers();
selectTrack("administrator",false);

/* Landscape chips + timeline table */
(function(){
  const chips=$("#landscapeChips");
  if(chips){Object.keys(TRACKS).forEach(t=>{
    const b=document.createElement("button");b.type="button";b.className="ls-chip";b.textContent=TRACKS[t].label;
    b.addEventListener("click",()=>selectTrack(t,true));chips.appendChild(b);
  });}
  const tb=$("#timelineBody");
  if(tb){Object.keys(TRACKS).forEach(t=>{
    const tr=document.createElement("tr");
    tr.innerHTML="<td>"+TRACKS[t].label+"</td><td>"+(TRACKS[t].timeline||"")+"</td>";
    tb.appendChild(tr);
  });}
})();

/* --- P0: phase jump index + progress export/import --- */
function renderPhaseIndex(){
  const nav=$("#phaseIndex");if(!nav)return;nav.innerHTML="";
  const phases=[];trackNodes(currentTrack).forEach(n=>{if(!phases.includes(n.phase))phases.push(n.phase);});
  const lab=document.createElement("span");lab.className="pi-label";lab.textContent="Jump to";nav.appendChild(lab);
  phases.forEach(ph=>{
    const b=document.createElement("button");b.type="button";b.className="phase-chip";b.textContent=ph;
    b.addEventListener("click",()=>{
      const id="phase-"+currentTrack+"-"+ph.toLowerCase().replace(/[^a-z0-9]+/g,"-");
      const el=document.getElementById(id);
      if(el)el.scrollIntoView({behavior:"smooth",block:"start"});
    });
    nav.appendChild(b);
  });
}
function progressMsg(t){const el=$("#progressMsg");if(el){el.textContent=t;setTimeout(()=>{if(el.textContent===t)el.textContent="";},4000);}}
function allNodeIds(){const s=new Set();Object.values(TRACKS).forEach(t=>t.nodes.forEach(n=>s.add(n.id)));return s;}
function exportPayload(){return {app:"salesforce-roadmap",version:1,exported:new Date().toISOString(),progress:progress};}
function applyImport(obj){
  const raw=(obj&&obj.progress&&typeof obj.progress==="object")?obj.progress:obj;
  if(!raw||typeof raw!=="object"||Array.isArray(raw))throw new Error("bad format");
  const valid=allNodeIds();const next={};let kept=0;
  Object.keys(raw).forEach(k=>{if(valid.has(k)&&raw[k]){next[k]=true;kept++;}});
  progress=next;save();renderTabs();renderProgress();renderNodes();
  progressMsg("Imported "+kept+" completed step"+(kept===1?"":"s")+" ✓");
}
(function(){
  const ex=$("#exportProgress"),cp=$("#copyProgress"),im=$("#importProgress"),pa=$("#pasteProgress"),file=$("#importFile");
  if(ex)ex.addEventListener("click",()=>{
    const blob=new Blob([JSON.stringify(exportPayload(),null,2)],{type:"application/json"});
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);
    a.download="salesforce-roadmap-progress.json";document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),2000);progressMsg("Progress exported ✓");
  });
  if(cp)cp.addEventListener("click",async()=>{
    const code=btoa(unescape(encodeURIComponent(JSON.stringify(exportPayload()))));
    try{await navigator.clipboard.writeText(code);progressMsg("Progress code copied ✓");}
    catch(e){prompt("Copy your progress code:",code);}
  });
  if(im&&file){im.addEventListener("click",()=>file.click());
    file.addEventListener("change",()=>{
      const f=file.files[0];if(!f)return;
      f.text().then(t=>{try{applyImport(JSON.parse(t));}catch(e){progressMsg("Import failed — not a roadmap progress file.");}});
      file.value="";
    });}
  if(pa)pa.addEventListener("click",()=>{
    const code=prompt("Paste your progress code:");if(!code)return;
    try{applyImport(JSON.parse(decodeURIComponent(escape(atob(code.trim())))));}
    catch(e){try{applyImport(JSON.parse(code));}catch(e2){progressMsg("Import failed — check the code.");}}
  });
  renderPhaseIndex();
})();

/* Deep links: #salesforce-administrator-roadmap etc. + static guide buttons */
(function(){
  var map={"salesforce-administrator-roadmap":"administrator","salesforce-developer-roadmap":"developer","salesforce-consultant-roadmap":"consultant","salesforce-business-analyst-roadmap":"analyst","salesforce-architect-roadmap":"architect","salesforce-marketing-cloud-roadmap":"marketing","salesforce-revenue-cpq-roadmap":"revenue","salesforce-data-ai-roadmap":"dataai","salesforce-integration-roadmap":"integration","salesforce-qa-tester-roadmap":"qa","salesforce-project-manager-roadmap":"delivery","salesforce-pre-sales-roadmap":"presales"};
  function go(track){ if(TRACKS[track] && typeof selectTrack==="function"){ selectTrack(track); var el=document.querySelector("#tree")||document.querySelector("#trackTabs"); if(el) el.scrollIntoView({behavior:"smooth",block:"start"}); } }
  document.querySelectorAll("[data-open-track]").forEach(function(a){ a.addEventListener("click",function(ev){ ev.preventDefault(); go(a.getAttribute("data-open-track")); history.replaceState(null,"","#"+a.getAttribute("data-anchor")); }); });
  var h=(location.hash||"").slice(1); if(map[h]){ setTimeout(function(){ go(map[h]); },50); }
})();

/* --- v9: find-your-path quiz + sticky mini-nav current section --- */
(function(){
  const form=document.querySelector("#pathQuiz");
  const result=document.querySelector("#quizResult");
  const error=document.querySelector("#quizError");
  const reasons={
    administrator:"The clearest first job path: configure Salesforce, automate with Flow, and build reports — no code required to start.",
    developer:"You want to build. This path turns foundations into Apex, Lightning Web Components, testing and integrations.",
    consultant:"You like people and problem-solving. Consultants discover what clients need and implement Salesforce around it.",
    analyst:"You think in processes. Business Analysts turn messy needs into requirements, user stories and adopted solutions.",
    marketing:"You lean creative and customer-focused. Marketing Cloud is about journeys, segmentation and campaigns powered by CRM data.",
    dataai:"You want the future-facing edge: unified customer data, Agentforce agents, guardrails and measurable AI quality.",
    revenue:"You like commercial systems. Revenue/CPQ specialists own pricing, quoting, orders and the quote-to-cash flow.",
    integration:"You like connecting systems. Integration specialists make Salesforce talk to billing, ERP and every other platform.",
    qa:"You are detail-first. QA specialists protect releases with test design, permission scenarios and automation.",
    delivery:"You like organizing people and deadlines. Delivery leads run scope, sprints, migration, training and go-live.",
    presales:"You combine business and communication. Solution Engineers win trust through discovery, design and memorable demos."
  };
  function recommend(a){
    const score={administrator:0,developer:0,consultant:0,analyst:0,marketing:0,dataai:0,revenue:0,integration:0,qa:0,delivery:0,presales:0};
    const add=(t,n)=>{score[t]+=n};
    if(a.coding==="love"){add("developer",5);add("integration",3);add("dataai",1)}
    if(a.coding==="some"){add("administrator",3);add("consultant",2);add("dataai",2);add("qa",1)}
    if(a.coding==="none"){add("administrator",3);add("analyst",3);add("consultant",2);add("delivery",1)}
    if(a.work==="people"){add("consultant",5);add("presales",4);add("analyst",1)}
    if(a.work==="process"){add("analyst",5);add("administrator",3);add("delivery",3);add("qa",1)}
    if(a.work==="systems"){add("developer",3);add("integration",4);add("dataai",3);add("administrator",1)}
    if(a.work==="creative"){add("marketing",6);add("presales",2);add("dataai",1)}
    if(a.goal==="fast"){add("administrator",5);add("analyst",3);add("qa",1)}
    if(a.goal==="pay"){add("developer",3);add("consultant",2);add("integration",2);add("revenue",2)}
    if(a.goal==="future"){add("dataai",6);add("developer",1);add("marketing",1)}
    if(a.goal==="business"){add("consultant",3);add("presales",3);add("revenue",3);add("analyst",1)}
    // Architect is intentionally never a first recommendation: it is a destination, not a first job.
    return Object.keys(score).sort((x,y)=>score[y]-score[x])[0];
  }
  if(form&&result){
    form.addEventListener("submit",e=>{
      e.preventDefault();
      const data=new FormData(form);
      const answers={coding:data.get("coding"),work:data.get("work"),goal:data.get("goal")};
      if(!answers.coding||!answers.work||!answers.goal){
        if(error)error.textContent="Answer all 3 questions, then we will pick one path for you.";
        return;
      }
      if(error)error.textContent="";
      const track=recommend(answers);
      result.hidden=false;
      result.innerHTML='<p class="result-label">Your recommended path</p><h3>'+TRACKS[track].label+'</h3><p>'+reasons[track]+'</p>'+
        '<div class="quiz-actions"><button type="button" class="quiz-open" id="quizOpen">Open my '+TRACKS[track].label+' roadmap →</button>'+
        '<button type="button" class="quiz-retake" id="quizRetake">Retake</button></div>';
      result.querySelector("#quizOpen").addEventListener("click",()=>selectTrack(track,true));
      result.querySelector("#quizRetake").addEventListener("click",()=>{
        form.reset();result.hidden=true;result.innerHTML="";
        document.querySelector("#find-path").scrollIntoView({behavior:"smooth",block:"start"});
      });
      result.scrollIntoView({behavior:"smooth",block:"center"});
    });
  }

  const links=[...document.querySelectorAll(".rm-mini-nav a[data-nav-section]")];
  const sections=links.map(a=>document.getElementById(a.dataset.navSection)).filter(Boolean);
  function setActive(id){links.forEach(a=>a.classList.toggle("active",a.dataset.navSection===id))}
  let ticking=false;
  function updateActive(){
    ticking=false;
    const marker=window.innerHeight*0.42;
    let current=sections[0];
    sections.forEach(sec=>{if(sec.getBoundingClientRect().top<=marker)current=sec});
    if(current)setActive(current.id);
  }
  window.addEventListener("scroll",()=>{if(!ticking){ticking=true;requestAnimationFrame(updateActive)}},{passive:true});
  window.addEventListener("resize",updateActive);
  setActive("start");
})();
