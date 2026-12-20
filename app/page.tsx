import Script from "next/script";
import VisitorCounter from "./VisitorCounter";
import { ArrowDownToLine, ArrowUpRight, BarChart3, BrainCircuit, Cloud, Database, Github, Linkedin, Mail, MapPin, Phone, Workflow, Award, Layers3, Code2, ShieldCheck } from "lucide-react";

const skills = [
  { icon: <BarChart3 />, title: "Business Intelligence", desc: "Power BI, Power BI Service, Advanced DAX, Power Query (M), semantic models, KPI reporting, Tableau and dashboard performance optimization." },
  { icon: <Database />, title: "Data Engineering & Warehousing", desc: "Snowflake, SQL, data warehousing, ETL/ELT, data integration, AWS Glue, Amazon S3 and data pipeline concepts." },
  { icon: <Workflow />, title: "Analytics Engineering", desc: "dbt, SQL transformations, data modeling, reusable models, data testing, validation and workflow orchestration with Apache Airflow." },
  { icon: <Code2 />, title: "Programming & Automation", desc: "Python, Advanced SQL, Power Automate, REST APIs, workflow automation and data quality checks." },
  { icon: <Cloud />, title: "Cloud & Modern Analytics", desc: "Microsoft Fabric, Dataflows Gen2, Lakehouse, Azure, AWS and enterprise data platforms." },
  { icon: <ShieldCheck />, title: "Governance & Delivery", desc: "RLS, OLS, data governance, reconciliation, deployment coordination, troubleshooting and root cause analysis." }
];

const coreStack = [
  { name: "Power BI", src: "/logos/power-bi.svg", tone: "#F2C811" },
  { name: "Python", src: "/logos/python.svg", tone: "#3776AB" },
  { name: "MS Fabric", src: "/logos/ms-fabric.svg", tone: "#22aa15" },
  { name: "Snowflake", src: "/logos/snowflake.svg", tone: "#29B5E8" },
  { name: "AWS", src: "/logos/aws.svg", tone: "#232F3E" },
  { name: "dbt", src: "/logos/dbt.svg", tone: "#FF694B" },
];

export default function Home() {
  return <main>
    <header className="nav"><div className="container nav-inner">
      <a className="brand" href="#home">K. SHREEKAR PATRA<span className="gradient">.</span></a>
      <nav className="nav-links">
        <a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#certifications">Certifications</a><a href="#achievements">Awards</a><a href="#resume">Resume</a><a href="#contact">Contact</a>
      </nav>

                <div className="nav-actions">
            <div className="visitor-counter">
              <span className="visitor-eye">◉</span>
              <VisitorCounter />
            </div>

            <a
              className="btn btn-outline"
              href="/Shreekar_Patra_Resume.pdf"
              download
            >
              Resume <ArrowDownToLine size={14} />
            </a>
          </div>
      </div>
    </header>

    <section className="hero" id="home"><div className="container hero-grid">
      <div className="hero-copy">
        <div className="hero-profile">
          <div className="profile-photo-wrap"><img src="/images/shreekar-profile.png" alt="Professional portrait of K. Shreekar Patra" className="profile-photo" /></div>
          <div className="profile-caption"><span className="profile-name">K. Shreekar Patra</span><span className="profile-role">BI Developer · Analytics</span><span className="profile-location">Bengaluru, India</span></div>
        </div>
        <div className="eyebrow">DATA · ENGINEERING · ANALYTICS</div>
        <h1>Building Data Solutions That <span className="gradient">Drive Business Impact.</span></h1>
        <p className="lead">BI Developer | Analytics Engineer | Data Engineer. I build enterprise reporting solutions, data models and analytics workflows — connecting data engineering foundations with business intelligence.</p>
        <div className="chips">{["Power BI","Snowflake","dbt","AWS","SQL","Python","Microsoft Fabric"].map(x=><span className="chip" key={x}>{x}</span>)}</div>
        <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
          <a className="btn btn-primary" href="#projects">Explore Projects <ArrowUpRight size={15}/></a>
          <a className="btn btn-outline" href="/Shreekar_Patra_Resume.pdf" download>Download Resume <ArrowDownToLine size={15}/></a>
        </div>
      </div>
      <div className="visual">
        <div className="visual-top"><span>POWER BI · SAMPLE VISUAL</span><span>ILLUSTRATIVE DATA</span></div>
        <div className="visual-title">Sales performance</div><div className="sample-subtitle">A clean view of revenue by business segment</div>
        <div className="sales-summary"><div><span className="sample-label">TOTAL SALES</span><strong>₹ 8.42 Cr</strong><small>+12.8% vs. previous period</small></div><div className="sample-period">FY 2026</div></div>
        <div className="sales-chart"><div className="chart-axis"><span>3.0</span><span>2.0</span><span>1.0</span><span>0</span></div><div className="sales-bars">{[["North",76],["South",92],["East",55],["West",68]].map(([label,height])=><div className="sales-bar-group" key={label}><div className="sales-bar" style={{height:`${height}%`}}/><span>{label}</span></div>)}</div></div>
        <div className="chart-legend"><span/><span>Sales by region · Sample values for design demonstration</span></div>
      </div>
    </div>
</section>

    <section className="stack-strip" aria-label="Core technology stack"><div className="container"><div className="stack-heading"><span className="eyebrow">CORE TECHNOLOGY STACK</span><span>Tools I work with across analytics and data</span></div><div className="stack-logos">{coreStack.map(item=><div className="stack-logo" key={item.name}><span className="stack-logo-mark"><img src={item.src} alt={`${item.name} logo`} loading="lazy" /></span><strong>{item.name}</strong></div>)}</div></div></section>

    <section className="section" id="about"><div className="container">
      <div className="section-head"><div><div className="eyebrow">01 / ABOUT</div><h2>Data professional. Business mindset.</h2></div></div>
      <p className="lead">I’m a Power BI Developer and Analytics Engineer with 3+ years of experience in business intelligence, analytics development and enterprise reporting. My work spans dashboard development, advanced data modeling, data transformation, automation and modern data platforms.</p>
      <p className="sub">I enjoy connecting the full analytics lifecycle — from integrating and preparing enterprise data to building reusable models and delivering clear, actionable reporting experiences. I have worked across Pharma and CRM domains and collaborated with business stakeholders across global regions.</p>
      <div className="grid-3" style={{marginTop:25}}>
        <div className="card"><div className="iconbox"><Layers3/></div><h3>BI & Reporting</h3><p>Production dashboards, KPI reporting, semantic models and report optimization.</p></div>
        <div className="card"><div className="iconbox"><Database/></div><h3>Data Foundations</h3><p>SQL, Snowflake, data integration, ETL/ELT and transformation workflows.</p></div>
        <div className="card"><div className="iconbox"><BrainCircuit/></div><h3>Modern Analytics</h3><p>Python automation, Microsoft Fabric, data quality and workflow orchestration.</p></div>
      </div>
      <div className="card" style={{marginTop:16}}><div className="tagline">EDUCATION</div><h3 style={{marginBottom:4}}>Bachelor of Technology — Computer Science & Engineering</h3><p>Specialization: Data Science · GIET University · CGPA: 8.6</p></div>
    </div></section>

    <section className="section" id="skills"><div className="container">
      <div className="section-head"><div><div className="eyebrow">02 / TECHNICAL SKILLS</div><h2>Tools across the data lifecycle.</h2><p className="sub">A practical mix of business intelligence, data engineering and analytics engineering technologies.</p></div></div>
      <div className="skills-logo-grid">{coreStack.map(item=><div className="skill-logo-card" key={item.name}><span className="skill-logo-mark"><img src={item.src} alt={`${item.name} logo`} loading="lazy" /></span><strong>{item.name}</strong></div>)}</div>
      <div className="grid-3 skills-category-grid">{skills.map(s=><div className="card" key={s.title}><div className="iconbox">{s.icon}</div><h3>{s.title}</h3><p>{s.desc}</p></div>)}</div>
    </div></section>

    <section className="section" id="projects"><div className="container">
      <div className="section-head"><div><div className="eyebrow">03 / SELECTED WORK</div><h2>Projects & technical work.</h2><p className="sub">Professional project experience alongside clearly labelled personal demonstrations.</p></div></div>
      <div className="client-project-grid">
        <article className="card client-project"><div className="project-kicker">PHARMACEUTICAL ANALYTICS · US & CHINA</div><div className="client-project-title"><span className="client-monogram bi">BI</span><div><h3>Boehringer Ingelheim</h3><p>Global Pharma Analytics</p></div></div><p>Enterprise reporting and analytics delivery supporting global pharmaceutical business teams. Contributions include Power BI reporting, data modelling, data validation and ETL automation.</p><div className="project-capabilities"><span>Power BI reporting</span><span>ETL automation</span><span>Data integration</span><span>Data quality</span></div><div className="etl-flow"><div><Database/><b>Source</b><small>Enterprise data</small></div><i>→</i><div><Workflow/><b>ETL</b><small>Extract & transform</small></div><i>→</i><div><ShieldCheck/><b>Validate</b><small>Quality checks</small></div><i>→</i><div><Layers3/><b>Deliver</b><small>Analytics-ready data</small></div></div><div className="project-tech">Power BI · SQL · Python · Snowflake · ETL</div></article>
        <article className="card client-project"><div className="project-kicker">CRM ANALYTICS · US</div><div className="client-project-title"><span className="client-monogram ed">E</span><div><h3>Edelman</h3><p>CRM Analytics</p></div></div><p>CRM analytics and enterprise reporting experience, translating business reporting requirements into structured insights and stakeholder-ready Power BI solutions.</p><div className="project-capabilities"><span>CRM reporting</span><span>KPI metrics</span><span>Data modelling</span><span>Stakeholder reporting</span></div><div className="project-mini-visual"><div className="mini-bars"><i style={{height:"42%"}}/><i style={{height:"70%"}}/><i style={{height:"55%"}}/><i style={{height:"88%"}}/><i style={{height:"64%"}}/></div><span>Illustrative CRM reporting visual</span></div><div className="project-tech">Power BI · SQL · Data modelling · KPI reporting</div></article>
        <article className="card client-project"><div className="project-kicker">PHARMACEUTICAL ANALYTICS · INDIA</div><div className="client-project-title"><span className="client-monogram mp">M</span><div><h3>Mankind Pharma</h3><p>Pharma Analytics</p></div></div><p>Pharmaceutical analytics project experience focused on business reporting, KPI visibility and dependable data-driven insights for business stakeholders.</p><div className="project-capabilities"><span>Pharma analytics</span><span>Business KPIs</span><span>Power BI</span><span>Reporting solutions</span></div><div className="project-mini-visual"><div className="mini-kpis"><div><b>KPIs</b><small>Business metrics</small></div><div><b>Insights</b><small>Decision support</small></div></div><span>Illustrative analytics concept</span></div><div className="project-tech">Power BI · DAX · SQL · Data visualization</div></article>
      </div>
      <p className="project-disclaimer">Project summaries describe areas of professional experience. Visual elements are illustrative and do not display confidential client data.</p>
    </div></section>

    <section className="section" id="experience"><div className="container">
      <div className="section-head"><div><div className="eyebrow">04 / EXPERIENCE</div><h2>Professional journey.</h2></div></div>
      <div className="card"><div className="timeline"><div className="timeline-item"><div className="tagline">NOVEMBER 2023 — PRESENT</div><h3>Power BI Developer — Reporting & KPI Metrics</h3><strong>SmartERP Consulting Pvt. Ltd.</strong><p>Project exposure: Boehringer Ingelheim (US & China), Edelman (US) and Mankind Pharma (India).</p><ul><li>Developed and maintained Power BI reporting solutions aligned with business KPIs and stakeholder requirements.</li><li>Designed data models, relationships, measures and calculated columns using DAX best practices.</li><li>Integrated analytics solutions with Snowflake, Salesforce, SAP, Exasol and Microsoft Fabric.</li><li>Built Power Automate workflows and used Python for data processing and quality checks.</li><li>Worked with Dataflows Gen2 and Lakehouse; supported RLS, OLS, deployment and production troubleshooting.</li><li>Worked with dbt and Apache Airflow for data transformation and workflow orchestration.</li></ul></div></div></div>
    </div></section>

    <section className="section" id="certifications"><div className="container">
      <div className="section-head"><div><div className="eyebrow">05 / CERTIFICATIONS</div><h2>Learning & credentials.</h2></div></div>
      <div className="grid-3">
        {[["PL-300","Microsoft Certified: Power BI Data Analyst Associate"],["DP-600","Microsoft Certified: Fabric Analytics Engineer Associate"],["Snowflake","Data Warehouse Badge"],["Snowflake","Data Engineering Badge"],["Google","Google Data Analytics Professional Certificate with Tableau"]].map(([a,b])=><div className="card" key={a+b}><div className="iconbox"><Award/></div><div className="tagline">{a}</div><h3>{b}</h3></div>)}
      </div>
    </div></section>

    <section className="section" id="achievements"><div className="container">
      <div className="section-head"><div><div className="eyebrow">06 / RECOGNITION</div><h2>Milestones that matter.</h2></div></div>
      <div className="grid-2">
        <div className="card"><div className="iconbox"><Award/></div><h3>Rising Star Award</h3><p>SmartERP Consulting Pvt. Ltd. · 2025</p></div>
      </div>
    </div></section>

    <section className="section resume-section" id="resume"><div className="container">
      <div className="resume-panel">
        <div className="resume-copy"><div className="eyebrow">07 / RESUME</div><h2>Experience, skills & credentials — in one place.</h2><p className="sub">Explore my professional background in Power BI, analytics development and modern data platforms. Download the latest resume as a PDF.</p><a className="btn btn-primary" href="/Shreekar_Patra_Resume.pdf" download="K-Shreekar-Patra-Resume.pdf">Download Resume <ArrowDownToLine size={16}/></a><span className="resume-format">PDF DOCUMENT · UPDATED DECEMBER 2026</span></div>
        <div className="resume-preview"><div className="resume-sheet"><div className="resume-sheet-top"><span>K. SHREEKAR PATRA</span><span>PROFILE</span></div><div className="resume-rule"/><strong>Power BI Developer</strong><p>Analytics · Data Engineering · Business Intelligence</p><div className="resume-lines"><i/><i/><i/><i/><i/></div><div className="resume-mini-grid"><span>POWER BI</span><span>SQL</span><span>SNOWFLAKE</span><span>PYTHON</span></div></div><div className="resume-download-mark"><ArrowDownToLine size={20}/></div></div>
      </div>
    </div></section>
    <section className="section" id="contact"><div className="container">
      <div className="section-head"><div><div className="eyebrow">08 / CONTACT</div><h2>Let’s build something meaningful.</h2><p className="sub">Open to conversations about Business Intelligence, Analytics Engineering and Data Engineering opportunities.</p></div></div>
      <div className="contact-grid">
        <a className="contact-item" href="mailto:k.shreekarpatra@gmail.com"><Mail color="#7ab7ff"/><div><small>EMAIL</small><strong>k.shreekarpatra@gmail.com</strong></div><ArrowUpRight size={15}/></a>
        <a className="contact-item" href="tel:+919337672077"><Phone color="#7ab7ff"/><div><small>PHONE</small><strong>+91 9337672077</strong></div><ArrowUpRight size={15}/></a>
        <div className="contact-item"><MapPin color="#7ab7ff"/><div><small>LOCATION</small><strong>Bengaluru, Karnataka, India</strong></div></div>
        <a className="contact-item" href="https://www.linkedin.com/in/k-shreekar-patra/" target="_blank" rel="noreferrer"><Linkedin color="#1769d2"/><div><small>LINKEDIN</small><strong>linkedin.com/in/k-shreekar-patra</strong></div><ArrowUpRight size={15}/></a>
        <a className="contact-item" href="https://github.com/shreekar015" target="_blank" rel="noreferrer"><Github color="#1769d2"/><div><small>GITHUB</small><strong>github.com/shreekar015</strong></div><ArrowUpRight size={15}/></a>
      </div>
    </div></section>

    <footer className="footer"><div className="container" style={{display:"flex",justifyContent:"space-between",gap:16,flexWrap:"wrap"}}><div><strong style={{color:"#20334d"}}>K. SHREEKAR PATRA</strong><div style={{marginTop:5}}>BI Developer · Analytics Engineer · Data Engineer</div></div><div>© 2026 K. Shreekar Patra. All rights reserved.</div></div></footer>
  
  
  {/* <Script
  src="https://gc.zgo.at/count.js"
  data-goatcounter="https://shreekar2001.goatcounter.com/count"
  strategy="afterInteractive"
/> */}
  

<Script
  src="https://gc.zgo.at/count.js"
  data-goatcounter="https://shreekar2001.goatcounter.com/count"
  data-goatcounter-settings='{"allow_local":true}'
  strategy="afterInteractive"
/>


  </main>;
}