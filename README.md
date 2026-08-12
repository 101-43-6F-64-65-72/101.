# 101 — Software Engineering Portfolio & Technical Documentation Platform

A modern, static-first **Software Engineering Portfolio & Technical Documentation Platform** built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS.

This platform showcases software engineering projects, system architecture, database design, and evidence-driven technical documentation.

---

## 🌟 Featured Project: StudentCenter

**StudentCenter** is an integrated student services and campus communication platform designed for academic tracking, Pemilos (student council elections), digital bulletin board (Mading), OSIS organizational hierarchy, facility booking, and proposal workflows.

### 📊 Technical Inventory & Metrics
- **User Roles (RBAC)**: 4 Documented Roles (`Admin`, `Teacher`, `Student`, `OSIS`)
- **Database Schema**: 48 Relational Tables (Verified from PostgreSQL DDL export `schema.sql`)
- **API Inventory**: 38 Documented REST API Endpoints across 5 Controller Groups (`Auth`, `Pemilos`, `OSIS Recruitment`, `Notifications`, `Upload`)
- **Architecture**: 4-Layer Clean Architecture (`StudentCenter.Api`, `StudentCenter.Application`, `StudentCenter.Infrastructure`, `StudentCenter.Domain`)
- **Visual Evidence**: 24 Verified Real Project UI Screenshots registered in the visual gallery

---

## 🛡️ Evidence-Driven Integrity Model

The portfolio classifies all claims into three strict evidence levels:

| Level | Badge | Definition |
| :--- | :---: | :--- |
| **Verified** | `VERIFIED` | Directly supported by actual source artifacts in this workspace (e.g. 24 real UI screenshots, DDL `schema.sql`, Next.js build compilation). |
| **Documented** | `DOCUMENTED` | Explicitly documented in project specifications (e.g. REST API endpoints, 4-layer Clean Architecture), pending raw C# backend repository verification. |
| **Pending** | `PENDING` | Target feature or metric without a raw source artifact (e.g. live production URLs, automated test suite runs). |

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, SSG static-first)
- **Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) & Vanilla CSS variables
- **Icons & Motion**: Lucide React & Framer Motion
- **Build System**: Next.js Turbopack

---

## 📁 Repository Structure

```text
101/
├── README.md
├── LICENSE
├── .gitignore
└── site/
    ├── app/                      # Next.js App Router routes & pages
    ├── components/               # React UI & evidence showcase components
    ├── content/
    │   └── projects/
    │       └── studentcenter/
    │           ├── database/
    │           │   └── schema.sql # Authoritative 48-table DDL schema
    │           ├── documentation/ # Authoritative system & API specs
    │           ├── screenshots/   # 24 raw source screenshot PNGs
    │           ├── assets/        # Asset registry & metadata
    │           ├── docs/          # 36 documentation topics
    │           ├── evidence.ts    # Evidence classification model
    │           ├── project.ts     # Project metadata & metrics
    │           └── technical.ts   # Database schema & API endpoint inventory
    ├── public/
    │   └── projects/
    │       └── studentcenter/
    │           └── screenshots/  # 24 web-accessible runtime screenshots
    ├── package.json
    └── next.config.ts
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or 20+
- npm 9+

### Installation & Local Development

1. Navigate to the `site` directory:
   ```bash
   cd site
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Verification & Build Commands

Run static code analysis and production SSG build validation:

```bash
# ESLint check (0 warnings allowed)
npm run lint -- --max-warnings=0

# Next.js static production export build
npm run build
```

The build compiles **53 static HTML pages** prerendered with static-site generation (SSG).

---

## 📄 License & Disclaimers

- **Software Codebase**: Distributed under the [MIT License](LICENSE).
- **Project Artifacts**: StudentCenter database DDL (`schema.sql`), system specifications, and UI screenshots are included as ground-truth evidence artifacts for educational and portfolio demonstration purposes.
