<div align="center">
  <img src="assets/animated-banner.svg" width="100%" alt="Enterprise ERP &amp; UAE Tax Platform" />
</div>

# Enterprise ERP Solutions & Corporate Web Platform

[![Live Site](https://img.shields.io/badge/Live-Corporate_Portal-2563eb?style=for-the-badge&logo=googlechrome&logoColor=white)](https://www.penieltech.com/)
[![Frontend](https://img.shields.io/badge/Frontend-React_19_•_TypeScript_•_Tailwind_CSS-38bdf8?style=for-the-badge&logo=react&logoColor=white)](https://github.com/rahaman1721)
[![Domain](https://img.shields.io/badge/Domain-Enterprise_ERP_•_UAE_FinTech-059669?style=for-the-badge)](https://www.penieltech.com/)
[![Location](https://img.shields.io/badge/Region-Dubai_•_UAE-ea580c?style=for-the-badge)](https://www.penieltech.com/)

> [!NOTE]
> **Enterprise NDA Notice:** This repository represents public architectural specifications, system design workflows, and case studies. In strict compliance with client non-disclosure agreements (NDA), proprietary commercial source code, enterprise client databases, and internal enterprise portal credentials have been strictly omitted.

## Overview

Comprehensive enterprise web platform and digital solutions portal for a premier authorized business software dealer, ERP implementation partner, and IT Annual Maintenance Contract (AMC) solutions provider headquartered in **Dubai, United Arab Emirates**.

The platform is engineered to support corporate enterprise clients across the Middle East, delivering real-time solution matrices, certified partner ecosystems, interactive tax assessment engines, and direct consulting consultation funnels.

🌍 **[Launch Live Corporate Web Platform](https://www.penieltech.com/)**

---

## 📸 Live Corporate Platform Preview

<div align="center">
  <img src="docs/screenshots/01-penieltech-portal.png" alt="Penieltech Live Enterprise Portal (Dubai, UAE)" width="820" />
  <p><sub><b>Peniel Technology LLC Live Corporate Portal</b> — Enterprise Accounting, ERP &amp; UAE E-Invoicing Solutions across Dubai, UAE &amp; MENA</sub></p>
</div>

---

## 🏛️ Platform Architecture & Legacy SEO Routing

```mermaid
flowchart TD
    Visitor["Enterprise Client / Search Engine"] --> Edge["Cloudflare Edge (SSL/TLS + Caching)"]
    Edge --> Router["React 19 SPA + Legacy Route Adapter"]

    Router -->|"Clean Routes (/erp, /vat)"| CoreModules
    Router -->|"Legacy .php URLs (/contact.php, /careers.php)"| SEOBridge["Zero-404 SEO Authority Preserver"]
    SEOBridge --> CoreModules

    subgraph CoreModules["Interactive Enterprise Modules"]
        TaxEngines["UAE VAT (5%) & Corporate Tax (Law No. 47) Calculators"]
        ERPMatrix["Tier-1 / Mid-Market / SME ERP Comparison Switcher"]
        PartnerGrid["Certified Partner & IT AMC Infrastructure Grid"]
        I18n["Bilingual English / Arabic Switcher"]
    end

    CoreModules --> Funnel["Consultation & Demo Booking Funnels"]
```

---

## 🧮 UAE Tax Computation Engine Flow

Algorithmic implementation conforming to **UAE Federal Decree-Law No. 47** and **5% Value Added Tax** regulations:

```mermaid
flowchart LR
    Input["Enter Profit / Invoice Amount (AED)"] --> Mode{"Select Tax Mode"}
    Mode -->|"UAE VAT (5%)"| VatType{"Inclusive or Exclusive?"}
    VatType -->|"Exclusive"| VatAdd["Tax = Amount * 0.05"]
    VatType -->|"Inclusive"| VatExtract["Tax = Amount - (Amount / 1.05)"]

    Mode -->|"UAE Corporate Tax"| Threshold{"Taxable Profit <= AED 375,000?"}
    Threshold -->|"Yes"| ZeroRate["0% Tax (AED 0)"]
    Threshold -->|"No"| NinePercent["9% on (Profit - 375,000)"]
```

---

## 🚀 Key Engineering & Architecture Highlights

### 1. Modern Frontend Architecture & Legacy SEO Preservation
- **Tech Stack:** Engineered with **React 19**, **TypeScript**, and **Tailwind CSS** for ultra-responsive rendering, strict type-safety, and modular component boundaries.
- **Legacy Route Preservation:** Implemented specialized routing adapters ensuring legacy `.php` URL structures (e.g., `/careers.php`, `/contact.php`) resolve without breaking Google search authority, backlinks, or historical organic indexing.

### 2. Interactive Financial & Tax Calculators
- **Live UAE VAT Calculator:** Interactive tax computation engine processing 5% Value Added Tax across inclusive and exclusive transaction amounts.
- **UAE Corporate Tax Calculator:** Algorithmic calculation conforming to UAE Federal Decree-Law No. 47 (`0%` threshold up to `AED 375,000`, `9%` standard corporate tax on taxable profits exceeding `AED 375,000`).

### 3. ERP Solution Switching Matrix
- Dynamic interactive product comparison switcher covering:

| Segment | Supported Enterprise Software | Target Focus |
|:--|:--|:--|
| **Tier-1 Enterprise** | Oracle Fusion, Microsoft Dynamics 365, SAP Business One, Oracle NetSuite | Multi-entity governance, supply chain, global finance |
| **Mid-Market & Cloud** | Elate ERP, ERPNext, Odoo, Zoho ERP | Modular operations, custom workflows, cloud scaling |
| **SME Accounting & e-Invoicing** | TallyPrime ERP, Intuit QuickBooks, Sage 50 | FTA PEPPOL & PINT-AE e-Invoicing compliance |

### 4. Certified Partner Ecosystem & IT AMC Support Grid
- Automated marquee showcasing certified partner accreditations (Intuit QuickBooks Premier Reseller, Tally 5-Star Partner, Microsoft, Sage, Oracle, Fortinet, 3CX).
- Detailed IT Infrastructure and AMC matrices covering structured cabling, server administration, biometric attendance hardware, and firewall configurations.

### 5. Multilingual Localization & Accessibility
- Seamless **Arabic (عربي)** and **English** interface architecture.
- WCAG AA contrast compliance, fast responsive layouts, and interactive consultation scheduling modals.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|:--|:--|
| **Frontend Framework** | React 19, TypeScript, Vite |
| **Styling & Design** | Tailwind CSS, PostCSS, Responsive 12-Column Grid |
| **Enterprise Integrations** | ERP Product Matrices, Live Tax Computation Engines, Lead Capture Funnels |
| **Routing & SEO** | Dual Clean & Legacy Route Handlers, JSON-LD Structured Data Schema |
| **Deployment & Edge** | Cloudflare Edge Optimization, SSL/TLS Encryption |

---

---

## 👨‍💻 Author, Engineering Scope & Hiring Availability

**Obaidhur Rahaman** — **Enterprise Frontend & UAE Tax Platform Developer (React 19 · TypeScript · Tailwind · Dubai)**  
**Education:** B.E. ECE (Anna University Regional Campus Madurai) · Diploma CSE · Webflow & UI/UX Certified  
**Languages:** Tamil · English · Hindi  

- **Project Verified Impact (`penieltech-enterprise-platform`):** Delivered Dubai corporate ERP & tax portal (Peniel Technology LLC) with interactive UAE 5% VAT & Federal Decree-Law No. 47 Corporate Tax calculators, ERP matrices & legacy .php SEO preservation.
- **Career Transition — Immediate Joining (Currently Working):** Seeking a stronger **career growth opportunity** and ready for an **immediate / fast-track transition** across full-time, hybrid, on-site, or remote roles:
  - **Priority 1 (India):** **Chennai · Madurai · Coimbatore · Tamil Nadu · Bengaluru**
  - **Priority 2 (APAC):** **Singapore** *(Open to relocation / remote)*
  - **Priority 3 (GCC):** **Dubai (UAE) · Abu Dhabi · Saudi Arabia (Riyadh / Jeddah / KSA)**

<div align="center">

[![Career Switch](https://img.shields.io/badge/Career_Switch-Immediate_Transition-10B981?style=for-the-badge&logo=checkmarx&logoColor=white)](mailto:rahaman171920@gmail.com)
[![Portfolio](https://img.shields.io/badge/Portfolio-rahaman1721.framer.website-6366F1?style=for-the-badge&logo=framer&logoColor=white)](https://rahaman1721.framer.website)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-obaidhur--rahaman--1721z-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/obaidhur-rahaman-1721z)
[![Email](https://img.shields.io/badge/Email-rahaman171920@gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:rahaman171920@gmail.com)

<br/>

[![GitHub Profile](https://img.shields.io/badge/Explore_All_Repositories-github.com%2Frahaman1721-0F172A?style=for-the-badge&logo=github&logoColor=white)](https://github.com/rahaman1721)

</div>

<!-- Technical & Role Keywords: FullStackDeveloper, React19, TypeScript, EnterpriseERP, UAEVAT, DubaiTech, UAEJobs, SaudiArabiaJobs, GCCJobs, ChennaiJobs, SingaporeJobs, ImmediateJoiner -->

<div align="center">
  <sub>Designed, Engineered & Security-Verified by Obaidhur Rahaman © 2026</sub>
</div>
