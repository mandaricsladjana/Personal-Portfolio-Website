/*
|--------------------------------------------------------------------------
| EXPERIENCE TIMELINE DATA
|--------------------------------------------------------------------------
|
| Each entry is one card on the Experience timeline, in display order.
| To add an experience, add an entry here; no component needs editing.
|
| side          "left" starts a new timeline row; a following "right" entry
|               joins that row. A "right" entry with no open row gets a row
|               of its own (and widens across the full timeline when opened).
| period, role, company, description   shown on the card
| technologies  tool chips under the description
| skills        extra tool chips added to that row when the card is
|               opened (duplicates of technologies are skipped)
| current       shows the "Current" badge and the pulsing timeline dot
| learning      shows the "Learning" badge and uses the learning layout
|
| Professional experience (expanded card):
| summary       one sentence at the top
| overview      short paragraph under the summary
| keyAchievements  measurable results (max 4); figures are highlighted
| highlights    key contributions (max 6, one sentence each)
| images        optional photos, max 2: [{ src, alt }]
| detail        full case-study window content:
|                 layout         optional: "continental" | "logistics" | "standard"
|                                adds a "Full case study" button
|                 tagline, overview, achievements, gallery, skillGroups
|
| Learning entries (learning: true):
| summary       one sentence at the top
| learned       learning focus (max 4, one sentence each)
| whyItMatters  how it supports the analytics / BI career goal
| metrics       optional, where it was applied (with metricsLabel)
|
| path          related /experience/... page (used by the window footer link)
|--------------------------------------------------------------------------
*/

export const experience = [
  {
    id: "ads-management",
    side: "left",
    period: "Jan 2026 - Present",
    role: "Digital Analyst | Meta & Google Ads Manager",
    company: "Freelance",
    description:
      "Analytics-driven paid advertising: automated performance dashboards, GA4 and GTM tracking, and Meta and Google Ads optimization.",
    summary:
      "Connecting ad performance, website behavior and revenue data in one analytical view.",
    overview:
      "As a freelance digital analyst, I combine Meta and Google Ads management with tracking implementation and performance analysis, so that budget decisions rest on clean, verified data.",
    technologies: ["Meta Ads", "Google Ads", "GA4", "Google Tag Manager"],
    skills: ["Power BI", "Looker Studio", "SQL", "Conversion Rate Optimization", "Campaign Analytics"],
    current: true,
    path: "/experience/ads",
    keyAchievements: [
      "Reduced reporting time by 20% with automated dashboards that combine ad spend, website traffic and revenue in one view.",
      "Improved Return on Ad Spend (ROAS) by reallocating budget to the top-performing Meta and Google Ads channels.",
      "Raised data quality and consistency across reports by verifying tracking accuracy and cleaning API exports with SQL.",
    ],
    highlights: [
      "Designed interactive, automated dashboards in Power BI and Looker Studio to track ad spend, website traffic and revenue metrics.",
      "Implemented GA4 and GTM event-tracking architectures to monitor custom user paths, identify churn points and optimize conversion rates (CRO).",
      "Analyzed Meta and Google Ads performance data to identify top-performing channels and reallocate ad budget.",
      "Ran deep-dive analysis on campaign metrics (CAC, ROAS, CTR) to isolate underperforming ad sets and optimize spend across platforms.",
      "Defined digital KPIs, cleaned API exports with SQL scripts, handled missing data and verified tracking accuracy.",
    ],
    detail: {
      tagline:
        "Maximizing ROI with precise GA4 event tracking and multi-platform campaign tuning.",
      overview:
        "Specialized in performance marketing, crafting tailored ad strategies for Meta and Google, combined with deep GA4 conversion attribution setup.",
      achievements: [
        "Managed performance marketing budgets delivering consistent >3x return on ad spend.",
        "Implemented custom Google Tag Manager tags and server-side tracking.",
        "Executed multi-variant creative testing strategies across demographic segments.",
      ],
      gallery: [
        {
          label: "GA4 Funnel Breakdown",
          placeholder: "Analytics Conversion Path",
        },
        {
          label: "Campaign Performance Overview",
          placeholder: "Ad Spend & ROAS Metrics",
        },
      ],
    },
  },
  {
    id: "web-dev",
    side: "right",
    period: "2026",
    role: "Web Development",
    company: "Independent Learning & Projects",
    description:
      "Learning to create websites through hands-on projects, building responsive pages with modern web technologies.",
    summary:
      "Learning to design and build websites, from responsive page layouts to modern front-end tools.",
    learned: [
      "Structuring responsive website layouts that work across desktop, tablet and mobile.",
      "Building reusable page sections with React components and JavaScript.",
      "Styling clear, consistent interfaces with Tailwind CSS.",
      "Designing and building this portfolio website with React, Tailwind CSS and Vite.",
    ],
    whyItMatters:
      "Web skills complement my analytics and BI work. Knowing how websites are built lets me contribute to the teams that develop internal tools, such as reporting portals, KPI pages and data-collection forms, that make analytics reporting and process optimization more effective.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    skills: ["React", "JavaScript", "Tailwind CSS", "Vite", "Responsive Design"],
    current: false,
    learning: true,
    logos: ["web"],
    detail: {
      tagline:
        "Learning to build clear, responsive websites that support analytics and reporting work.",
      overview:
        "Self-directed learning in front-end web development, focused on responsive layouts, reusable React components and Tailwind CSS styling, applied by designing and building this portfolio website.",
      achievements: [
        "Designed and built this portfolio website with React, Tailwind CSS and Vite.",
        "Created responsive layouts that adapt across desktop, tablet and mobile screens.",
        "Built reusable page sections and consistent styling across the site.",
      ],
      gallery: [
        {
          label: "Portfolio Website Sections",
          placeholder: "React page components",
        },
        {
          label: "Responsive Layout Preview",
          placeholder: "Tailwind CSS styling",
        },
      ],
    },
  },
  {
    id: "quality-engineer",
    side: "left",
    period: "Jan 2025 - Dec 2025",
    role: "Quality Engineer | Data Analyst",
    company: "Continental AG | Novi Sad, Serbia",
    description:
      "Sole engineering analytical support for Production, HR, OHS, Controlling and Quality: KPI dashboards, audits, QMS documentation and corrective-action tracking.",
    summary:
      "Connecting quality engineering, production performance and data analytics to improve operational visibility.",
    overview:
      "At Continental AG in Novi Sad, I was the sole engineering analytical support for Production, HR, OHS, Controlling and Quality, combining automotive quality engineering with automated reporting and 20+ quality and analytical projects.",
    images: [
      { src: "/ProfilePhotos/ContiPlant.webp", alt: "Continental plant in Novi Sad" },
      { src: "/ProfilePhotos/ContiShopfloor.webp", alt: "Continental production shop floor" },
    ],
    technologies: ["Power BI", "Excel", "SQL", "QMS"],
    skills: ["IATF 16949", "VDA 6.3 / 6.5", "ISO 9001", "FMEA", "8D", "SPC"],
    current: false,
    path: "/experience/quality-engineer",
    keyAchievements: [
      "Reduced yearly Cost of Poor Quality (COPQ) by 10–15% through internal audits, non-conformity tracking and audit readiness.",
      "Contributed to an 8–15% scrap reduction within 3–6 months with the Scrap Tracking System and Tool.",
      "Contributed to a 5–12% rework reduction within 3–6 months through the Rework KPI tracking system.",
      "Cut repeat quality failures by 10% through strict follow-up on 30+ corrective actions.",
    ],
    highlights: [
      "Developed automated reports and interactive dashboards in Excel, SQL and Power BI, improving KPI visibility and management decision-making.",
      "Monitored and analyzed critical production quality KPIs (defect, scrap and rework rates and costs, OEE, line efficiency) to pinpoint bottlenecks.",
      "Led internal quality audits and supported external customer and registrar audits under IATF 16949, VDA 6.3/6.5 and ISO 9001.",
      "Authored and revised 15+ SOPs, QMS policies and shop-floor work instructions, supporting 5+ Kaizen initiatives.",
      "Built a Quality Performance KPI dashboard tracking 8–15 KPIs across 10+ lines, 5+ teams and 3+ departments.",
      "Coordinated day-to-day work for 8+ shop-floor quality technicians across 2–3 production shifts.",
    ],
    detail: {
      layout: "continental",
      tagline:
        "Connecting quality engineering, production performance, and data analytics to improve visibility, reliability, and operational decision-making.",
      overview:
        "At Continental in Novi Sad, I worked across quality engineering, data analytics, reporting, and operational support. My responsibilities included KPI monitoring, Power BI reporting, data validation, QMS documentation, audit coordination, competency reporting, and process improvement. I collaborated with quality management, team leaders, and cross-functional stakeholders to support consistent processes and data-informed decisions.",
      achievements: [
        "Developed and monitored key performance indicators (KPIs) to support quality performance monitoring, operational reporting, and data-driven decision-making across quality and production processes.",
        "Designed and maintained reporting solutions, including interactive Power BI dashboards integrating Azure SQL data and automated ETL pipelines, improving reporting efficiency and business visibility.",
        "Monitored data quality across accuracy, completeness, consistency, and duplication, supporting data validation, reconciliation, and alignment across multiple data sources.",
        "Supported Quality Management System (QMS) implementation, maintenance, and continuous improvement in alignment with internal procedures, applicable standards, and operational requirements.",
        "Coordinated audit preparation, tracking, and documentation, including follow-up on audit findings, corrective actions, and implementation of QMS requirements on the production shop floor.",
        "Supported internal and external audits, including smaller production audits, lead auditor activities, and preparation of documentation and materials for customer and supplier audit visits.",
        "Assisted with IATF documentation review, standards alignment, procedure updates, and preparation of quality documentation for audits.",
        "Collaborated with quality management, team leaders, and cross-functional stakeholders on process optimization, performance alignment, workforce planning, and operational priorities.",
        "Supported competency management and training activities, including training planning, skills tracking, competency reporting, and the development and improvement of training applications.",
        "Monitored quality-related budgets, purchase orders, and inventory to support resource allocation, cost visibility, and operational planning.",
        "Analyzed production inventory, quality inventory, and waste management processes to identify inefficiencies, improve material tracking, and support waste reduction initiatives.",
        "Prepared and optimized laboratory reports featuring product quality KPIs to improve visibility into product performance and facilitate quality monitoring.",
        "Supported the implementation of new QMS tools, process standardization, troubleshooting, and continuous improvement initiatives across quality and production operations.",
      ],
      skillGroups: [
        {
          title: "Quality Management & Compliance",
          icon: "quality",
          skills: [
            "Quality Management Systems (QMS)",
            "ISO 9001",
            "IATF 16949 Documentation",
            "Internal Audit Support",
            "Audit Preparation & Findings Tracking",
            "Corrective & Preventive Actions",
            "SOPs & Documentation",
            "Supplier & Customer Audit Support",
            "Data Quality Management",
          ],
        },
        {
          title: "Problem-Solving & Continuous Improvement",
          icon: "improvement",
          skills: [
            "Root Cause Analysis (RCA)",
            "8D Problem Solving",
            "FMEA",
            "5 Whys Analysis",
            "Ishikawa / Fishbone Diagrams",
            "PDCA Cycle",
            "DMAIC",
            "Kaizen",
            "Process Standardization",
            "Waste Reduction",
          ],
        },
        {
          title: "Data Analytics & Business Intelligence",
          icon: "analytics",
          skills: [
            "KPI Development & Monitoring",
            "Power BI Dashboards",
            "SQL Data Analysis",
            "Advanced Excel Analysis",
            "Data Validation & Reconciliation",
            "Automated Reporting",
            "ETL Pipelines",
            "Azure SQL",
            "Statistical Process Control (SPC)",
            "Quality & Competency Reporting",
          ],
        },
        {
          title: "Operations & Supply Chain",
          icon: "operations",
          skills: [
            "Inventory Management",
            "Waste Management",
            "Workforce & Resource Planning",
            "Budget & Purchase Order Tracking",
            "Lean Manufacturing",
            "Just-in-Time (JIT)",
            "Kanban",
            "Value Stream Mapping",
            "Supplier Quality Support",
            "Logistics Process Optimization",
          ],
        },
      ],
      gallery: [
        {
          label: "Business Intelligence & KPI Reporting",
          placeholder: "Power BI dashboards and performance monitoring",
          image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85",
        },
        {
          label: "Automotive Quality Engineering",
          placeholder: "Industrial quality control and manufacturing",
          image:
            "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=85",
        },
        {
          label: "Data Analysis & Reporting",
          placeholder: "Analytical workflows and business insights",
          image:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85",
        },
        {
          label: "Production & Process Improvement",
          placeholder: "Manufacturing operations and process optimization",
          image:
            "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1400&q=85",
        },
      ],
    },
  },
  {
    id: "pbi-sql",
    side: "right",
    period: "2025",
    role: "Power BI & SQL",
    company: "Learned & Applied at Continental",
    description:
      "Developed practical Power BI and SQL skills through quality engineering, data analysis, KPI reporting and process improvement work.",
    summary:
      "Strengthened my Power BI and SQL skills by applying them to real quality and production data at Continental.",
    learned: [
      "Writing DAX measures, including year-over-year KPI comparisons, on dynamic data models.",
      "Querying and joining multi-table SQL data and optimizing view performance.",
      "Connecting SQL views to Power BI with scheduled gateway refreshes and role-based security.",
      "Automating recurring reporting, such as daily email reports for plant operations.",
    ],
    whyItMatters:
      "Power BI and SQL are the foundation of the analytics and BI career I am building. Learning them inside a manufacturing plant tied every report to real quality and production questions, which is where my engineering background adds the most value.",
    technologies: ["Power BI", "SQL", "DAX", "Data Modeling"],
    skills: ["Power BI", "DAX", "SQL", "Data Modeling", "Gateway Refresh", "Row-Level Security"],
    current: false,
    learning: true,
    logos: ["powerbi", "sql"],
    metricsLabel: "Applied in",
    metrics: "15+ production dashboards",
    detail: {
      tagline:
        "Applying database querying, DAX calculations and automated reporting to real manufacturing data.",
      overview:
        "Hands-on Power BI and SQL learning, developed while supporting quality and production reporting at Continental.",
      achievements: [
        "Wrote multi-table SQL joins and optimized view performance.",
        "Built DAX measures for year-over-year KPI comparisons.",
        "Configured scheduled gateway refreshes and user security roles.",
      ],
      gallery: [
        {
          label: "Data Model Relational Schema",
          placeholder: "Power BI Star Schema",
        },
        {
          label: "DAX Measures Workbench",
          placeholder: "SQL Query Optimization Workbench",
        },
      ],
    },
  },
  {
    id: "logistics",
    side: "right",
    period: "Oct 2022 - Dec 2024",
    role: "Supply Chain & Inventory Manager",
    company: "Novus M Plus Trade | Novi Sad, Serbia",
    description:
      "End-to-end supply chain and inventory operations: stock monitoring, purchasing coordination, supplier performance and KPI reporting.",
    summary:
      "Connecting supply chain performance, operational data and continuous process improvement.",
    overview:
      "I managed end-to-end supply chain and inventory operations covering 150–400 SKUs and an inventory value of around €75,000–€250,000, working with 5–15 active suppliers and cross-functional teams.",
    images: [
      { src: "/ProfilePhotos/Inventory1.webp", alt: "Automotive parts inventory warehouse" },
      { src: "/ProfilePhotos/Inventory2.jpg", alt: "Automotive inventory and warehouse operations" },
    ],
    technologies: ["Excel", "Power BI", "SQL", "SAP"],
    skills: ["Inventory Management", "Purchasing", "Supplier Management", "Replenishment Planning", "KPI Reporting"],
    current: false,
    path: "/experience/logistics",
    keyAchievements: [
      "Reduced stockouts by 15–30% by monitoring supplier performance, purchasing activity and delivery timelines.",
      "Improved inventory control by 10–20% through KPI analysis and targeted corrective actions.",
      "Helped reduce purchasing costs by 5–12% through performance analysis, trend identification and standardized reporting.",
    ],
    highlights: [
      "Managed stock monitoring, purchasing coordination, replenishment planning and inventory availability across 150–400 SKUs.",
      "Analyzed inventory levels, purchasing requirements and supply-chain KPIs to identify deviations and implement corrective actions.",
      "Monitored supplier performance, purchasing activities and delivery timelines to support restock planning.",
      "Developed analytical reports on stock levels, supplier performance, purchasing costs and delivery timelines for weekly and monthly reporting.",
      "Coordinated inventory requirements with 5–15 active suppliers and cross-functional teams, resolving supply issues.",
      "Supported management decisions through KPI monitoring, trend identification and standardized operational reporting.",
    ],
    detail: {
      tagline:
        "Connecting supply chain performance, operational data, and continuous process improvement.",
      overview:
        "Managed logistics and supply chain activities with a focus on inventory optimization, shipment coordination, supplier communication, and operational performance. Used SAP and structured reporting to support process visibility, identify inefficiencies, and improve logistics workflows across regional distribution networks.",
      achievements: [
        "Contributed to an 18% reduction in freight costs through distribution and logistics process optimization.",
        "Coordinated inventory tracking and shipment workflows using SAP to improve operational visibility.",
        "Monitored logistics performance indicators to identify delays, bottlenecks, and improvement opportunities.",
        "Supported supplier coordination, customs documentation, and international shipment planning.",
        "Improved workflow consistency through structured tracking, reporting, and cross-functional communication.",
      ],
      gallery: [
        {
          label: "Supply Chain Performance",
          placeholder: "Logistics KPI Dashboard",
        },
        {
          label: "Inventory & Distribution",
          placeholder: "Inventory Optimization View",
        },
      ],
    },
  },
];
