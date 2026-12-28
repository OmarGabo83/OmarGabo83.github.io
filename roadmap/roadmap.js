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
  egyptReport:["Salesforce Companies in Egypt — research report","https://omargabo83.github.io/Salesforce-Companies-Egypt/"]
};
function N(id,phase,title,time,learn,why,sources,cert,project,checkpoint,tags){
  return {id,phase,title,time,learn,why,sources:sources.map(k=>S[k]),cert,project,checkpoint,tags:tags||""};
}
const FOUNDATION = (p)=>[
 N(p+"-crm","Phase 1 · Foundations","CRM & Salesforce Platform Basics","1 week",
   ["What CRM is and why companies buy it","Sales Cloud vs Service Cloud vs the platform underneath","Navigating Lightning Experience and Setup","Standard objects: Account, Contact, Lead, Opportunity, Case"],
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
   ["Profiles and permission sets","Organization-wide defaults (OWD)","Role hierarchy and sharing rules","Field-level security"],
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
    ["Leads, lead conversion and assignment rules","Opportunity stages, Path and Kanban","Products, price books and quotes basics","Forecasting"],
    "Sales Cloud is the most widely used Salesforce product in Egypt (21 mentions in Omar's 45-company research). Admins who speak pipeline get hired.",
    ["adminTrail","egyptReport"],"Feeds Platform Administrator (Sales & Marketing Applications domain).",
    "Build a full sales pipeline for a fictional company: lead capture → conversion → stages → forecast dashboard.",
    "A sales manager could run their week from your org without asking you anything.","sales cloud leads opportunities pipeline forecast"),
  N("adm-service","Phase 2 · Core Clouds","Service Cloud Essentials","2 weeks",
    ["Cases, queues and assignment rules","Escalation rules and auto-response","Service Console basics","Knowledge articles"],
    "Service Cloud is the second most used product in Egypt (19 mentions). Support processes are where admins prove business value fast.",
    ["adminTrail","egyptReport"],"Feeds Platform Administrator (Service & Support Applications domain).",
    "Build a support process: case intake, priority queues, escalation after 4 hours, and a workload report.",
    "A support agent can pick up, work and close a case entirely inside your setup.","service cloud cases support console"),
  N("adm-flow","Phase 3 · Automation","Flow Builder Automation","2–3 weeks",
    ["Record-triggered flows (before/after save)","Screen flows for guided processes","Scheduled flows and subflows","Flow fault handling and debugging"],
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
    ["lexCustom","adminOverview"],"Salesforce Certified Platform App Builder.",
    "Ship one complete custom app (e.g. property management) with pages, automation and reports.",
    "Someone else can use your app without a manual.","app builder declarative lightning pages"),
  N("adm-agentforce","Phase 5 · Grow","Agentforce & Data 360 Awareness","2–3 weeks",
    ["What Agentforce agents do and where they fit","Agent permissions and guardrails","Data 360 (formerly Data Cloud) concepts","AI use cases in sales and service"],
    "Agentforce is now inside the Administrator exam and is where Salesforce is investing. Early fluency is a differentiator in Egypt and the Gulf.",
    ["certAdmin","consultantRoles"],"Agentforce Specialist is the dedicated credential when ready.",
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
    "Senior developers design systems, not just classes. Developer II and integration depth open architect and Gulf contract roles.",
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
    ["consultantRoles","egyptReport"],"No exam — this is the craft behind every consultant credential.",
    "Write a solution design document for a fictional Egyptian real-estate company moving to Salesforce.",
    "A developer could build from your document without asking what the business wants.","discovery requirements solution design workshops"),
  N("con-sales","Phase 4 · Specialize","Agentforce Sales Consultant","4–6 weeks",
    ["Sales process design: leads, opportunities, forecasting","Products, price books and quoting basics","Sales productivity and Agentforce for sales","Reporting for sales leadership"],
    "Formerly Sales Cloud Consultant, renamed under Agentforce branding. Sales implementations are the most common consulting work in Egypt and the Gulf.",
    ["certSales","consultantRoles"],"Salesforce Certified Agentforce Sales Consultant (requires Platform Administrator).",
    "Implement a full sales cycle for a sample company, including agent use cases and a forecast dashboard.",
    "You can demo the whole lead-to-cash story and explain every design trade-off.","sales cloud consultant agentforce sales"),
  N("con-service","Phase 4 · Specialize","Agentforce Service Consultant","4–6 weeks",
    ["Service process design: cases, entitlements, SLAs","Omni-Channel routing and Service Console","Knowledge and self-service","Agentforce for service"],
    "Formerly Service Cloud Consultant. Service transformations are high-value, sticky consulting work.",
    ["consultantRoles","certOverview"],"Salesforce Certified Agentforce Service Consultant (requires Platform Administrator).",
    "Design a support operation with SLAs, routing and a deflection strategy; build it in a demo org.",
    "You can show how response time and resolution time improve in your design.","service cloud consultant agentforce service sla"),
  N("con-data-agent","Phase 5 · Differentiate","Data 360 & Agentforce Specialist","3–5 weeks",
    ["Data 360 concepts: ingestion, identity, activation","Agent design, actions and guardrails","Data quality prerequisites for AI","Measuring agent impact"],
    "Data + agents is Salesforce's growth story. Consultants fluent here are scarce in MENA — scarcity pays.",
    ["consultantRoles","certOverview"],"Data 360 Consultant and/or Agentforce Specialist credentials.",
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
    ["certOverview","egyptReport"],"Feeds the Business Analyst certification.",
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
    ["certOverview","consultantRoles"],"Salesforce Certified Business Analyst.",
    "Publish an anonymized case study: problem, process maps, requirements, outcome metrics.",
    "Two practice exams at 80%+ and artifacts you can show in interviews.","certification business analyst exam"),
  N("ba-grow","Phase 5 · Grow","Consultant or Product Path","Ongoing",
    ["Deeper cloud specialization (Sales or Service)","Agentforce and Data 360 literacy","Roadmapping and stakeholder management","Optional: Platform Administrator → Consultant certs"],
    "Experienced BAs grow into consultants, product owners, or solution leads — all high-demand in Gulf transformation programs.",
    ["consultantRoles","certSales"],"Agentforce Sales/Service Consultant when ready.",
    "Own a quarterly roadmap for a demo org with prioritized, costed initiatives.",
    "Leadership trusts your roadmap enough to fund it.","consultant product owner roadmap growth")
 ]}
};
const CAREERS=[
 {role:"Salesforce Administrator",track:"administrator",does:"Configures the org, manages users/security, builds flows and reports, keeps data clean, enables users.",first:"Platform Foundations → Platform Administrator",us:"$81k–$125k total pay band, ~$100k median (Glassdoor via ForceFolks, Oct 2026)"},
 {role:"Salesforce Developer",track:"developer",does:"Writes Apex and LWC, builds integrations, tests and deploys custom functionality.",first:"Platform Developer (admin basics first)",us:"$108k–$160k total pay band, ~$131k median (Glassdoor via ForceFolks, Oct 2026)"},
 {role:"Salesforce Consultant",track:"consultant",does:"Runs discovery, designs Sales/Service solutions, configures implementations for clients.",first:"Platform Administrator → Agentforce Sales/Service Consultant",us:"$95k–$152k total pay band, ~$120k median (Glassdoor via ForceFolks, Oct 2026)"},
 {role:"Salesforce Business Analyst",track:"analyst",does:"Maps processes, writes requirements and user stories, runs UAT, drives adoption.",first:"Business Analyst (Platform Administrator helps)",us:"$93k–$143k total pay band, ~$115k median (Glassdoor via ForceFolks, Oct 2026)"},
 {role:"Salesforce Architect",track:"consultant",does:"Designs multi-cloud, integration, data and security architecture for enterprises.",first:"App Builder + Platform Developer → domain architect certs",us:"Senior/principal bands well above consultant medians; see salary sources below"}
];

const LS_KEY="sf-roadmap-progress-v1";
let progress={};
try{progress=JSON.parse(localStorage.getItem(LS_KEY)||"{}")}catch(e){progress={}}
let currentTrack="administrator", selectedId=null;
const $=s=>document.querySelector(s);
function save(){try{localStorage.setItem(LS_KEY,JSON.stringify(progress))}catch(e){}}
function trackNodes(t){return TRACKS[t].nodes}
function pct(t){const n=trackNodes(t);const d=n.filter(x=>progress[x.id]).length;return n.length?Math.round(d/n.length*100):0}
function renderTabs(){
  document.querySelectorAll(".track-tab").forEach(b=>{
    const t=b.dataset.track,active=t===currentTrack;
    b.classList.toggle("active",active);b.setAttribute("aria-selected",active?"true":"false");
    const el=b.querySelector(".tab-pct"); if(el) el.textContent=pct(t)+"%";
  });
  $("#trackTagline").textContent=TRACKS[currentTrack].tagline;
}
function renderProgress(){
  const n=trackNodes(currentTrack),d=n.filter(x=>progress[x.id]).length,p=pct(currentTrack);
  $("#progressFill").style.width=p+"%";
  $("#progressText").textContent=d+" of "+n.length+" steps complete · "+p+"%";
  $("#progressBar").setAttribute("aria-valuenow",p);
}
function renderNodes(){
  const q=($("#nodeSearch").value||"").trim().toLowerCase();
  const wrap=$("#nodeMap");wrap.innerHTML="";let lastPhase="",shown=0;
  trackNodes(currentTrack).forEach(node=>{
    const hay=(node.title+" "+node.phase+" "+node.learn.join(" ")+" "+node.tags+" "+node.cert).toLowerCase();
    if(q&&!hay.includes(q))return;
    shown++;
    if(node.phase!==lastPhase){lastPhase=node.phase;
      const h=document.createElement("h3");h.className="phase-title";h.textContent=node.phase;wrap.appendChild(h);}
    const row=document.createElement("div");row.className="node-row"+(progress[node.id]?" done":"")+(selectedId===node.id?" selected":"");
    const mine=node.id==="adm-foundations-cert"?' <span class="my-step">My current step</span>':"";
    row.innerHTML='<label class="node-check" title="Mark complete"><input type="checkbox" '+(progress[node.id]?"checked":"")+' aria-label="Mark '+node.title+' complete"><span></span></label>'+
      '<button type="button" class="node-btn" aria-pressed="'+(selectedId===node.id)+'"><span class="node-dot" aria-hidden="true"></span><span class="node-main"><strong>'+node.title+mine+'</strong><small>'+node.time+(node.cert&&node.cert!=="None yet — this is pre-certification groundwork."?" · "+node.cert.split("(")[0].trim():"")+'</small></span><span class="node-arrow" aria-hidden="true">→</span></button>';
    row.querySelector("input").addEventListener("change",e=>{
      if(e.target.checked)progress[node.id]=true;else delete progress[node.id];
      save();renderTabs();renderProgress();renderNodes();if(selectedId===node.id)renderDetail(node);
    });
    row.querySelector(".node-btn").addEventListener("click",()=>{selectedId=node.id;renderNodes();renderDetail(node);
      if(window.innerWidth<980)$("#detailPanel").scrollIntoView({behavior:"smooth",block:"start"});});
    wrap.appendChild(row);
  });
  if(!shown){const p=document.createElement("p");p.className="no-results";p.textContent="No steps match your search in this track. Try “flow”, “apex” or “certification”.";wrap.appendChild(p);}
  $("#searchCount").textContent=q?shown+" matching step"+(shown===1?"":"s"):"";
}
function renderDetail(node){
  const el=$("#detailPanel");
  const src=node.sources.map(s=>'<li><a href="'+s[1]+'" target="_blank" rel="noopener">'+s[0]+' ↗</a></li>').join("");
  const learn=node.learn.map(x=>"<li>"+x+"</li>").join("");
  el.innerHTML='<p class="detail-phase">'+node.phase+' · '+node.time+'</p><h3>'+node.title+'</h3>'+
   (node.id==="adm-foundations-cert"?'<p class="my-note">Where Omar is now: Trailhead Explorer (14 badges, 3,050 points), preparing for Platform Foundations.</p>':"")+
   '<h4>What to learn</h4><ul>'+learn+'</ul>'+
   '<h4>Why it matters</h4><p>'+node.why+'</p>'+
   '<h4>Free sources</h4><ul class="source-list">'+src+'</ul>'+
   '<h4>Certification milestone</h4><p>'+node.cert+'</p>'+
   '<h4>Project to build</h4><p>'+node.project+'</p>'+
   '<h4>Checkpoint — move on when</h4><p>'+node.checkpoint+'</p>'+
   '<label class="detail-check"><input type="checkbox" id="detailDone" '+(progress[node.id]?"checked":"")+'> Mark this step complete</label>';
  el.querySelector("#detailDone").addEventListener("change",e=>{
    if(e.target.checked)progress[node.id]=true;else delete progress[node.id];
    save();renderTabs();renderProgress();renderNodes();renderDetail(node);
  });
}
function selectTrack(t){
  currentTrack=t;const first=trackNodes(t).find(n=>!progress[n.id])||trackNodes(t)[0];
  selectedId=first.id;renderTabs();renderProgress();renderNodes();renderDetail(first);
}
document.querySelectorAll(".track-tab").forEach(b=>b.addEventListener("click",()=>selectTrack(b.dataset.track)));
$("#nodeSearch").addEventListener("input",renderNodes);
$("#resetProgress").addEventListener("click",()=>{
  if(!confirm("Reset progress for the "+TRACKS[currentTrack].label+" track?"))return;
  trackNodes(currentTrack).forEach(n=>delete progress[n.id]);save();selectTrack(currentTrack);
});
const copyBtn=$("#copyLink");
if(copyBtn)copyBtn.addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText("https://omargabo83.github.io/roadmap/");copyBtn.textContent="Copied ✓";}
  catch(e){copyBtn.textContent="Copy failed — use the address bar";}
  setTimeout(()=>copyBtn.textContent="Copy link",2200);
});
selectTrack("administrator");
