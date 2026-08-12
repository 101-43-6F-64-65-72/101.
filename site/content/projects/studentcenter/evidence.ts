export type EvidenceStatus = "verified" | "documented" | "pending";
export type EvidenceItem = { label: string; status: EvidenceStatus; detail: string; source: string };
export const studentCenterEvidence: EvidenceItem[] = [
  { label: "Portfolio delivery", status: "verified", detail: "The 101 portfolio is statically built with Next.js and its StudentCenter routes compile successfully.", source: "site build validation" },
  { label: "Technology and architecture notes", status: "documented", detail: "Next.js, ASP.NET Core, PostgreSQL, Supabase, Cloudinary, JWT, and 4-layer Clean Architecture descriptions are present in the supplied project documentation.", source: "content/projects/studentcenter/documentation/DOKUMENTASI-SISTEM-DAN-INFRASTRUKTUR-STUDENT-CENTER.md" },
  { label: "API endpoint inventory", status: "documented", detail: "38 documented REST API endpoints across Auth, Pemilos, OSIS Recruitment, Notifications, and Upload modules are recorded in system documentation.", source: "content/projects/studentcenter/documentation/DOKUMENTASI-SISTEM-DAN-INFRASTRUKTUR-STUDENT-CENTER.md" },
  { label: "Database schema evidence", status: "verified", detail: "PostgreSQL DDL schema.sql provides verified source artifact evidence for 48 relational tables, primary keys, and foreign key constraints.", source: "content/projects/studentcenter/database/schema.sql" },
  { label: "Backend source inventory", status: "documented", detail: "4-layer Clean Architecture (Api, Application, Infrastructure, Domain), service interfaces, and controller definitions are recorded in system documentation.", source: "content/projects/studentcenter/documentation/DOKUMENTASI-SISTEM-DAN-INFRASTRUKTUR-STUDENT-CENTER.md" },
  { label: "Production deployment", status: "pending", detail: "No verified live frontend, backend, or database deployment URLs have been provided.", source: "Not provided yet" },
  { label: "StudentCenter test results", status: "pending", detail: "No StudentCenter automated unit or integration test suites were provided. Only portfolio ESLint and Next.js build validation are verified.", source: "Not provided yet" },
  { label: "Team and gallery", status: "verified", detail: "24 verified project UI screenshots covering student, teacher, OSIS, and admin modules are registered in the visual gallery.", source: "content/projects/studentcenter/screenshots/" },
];

export type DeploymentTarget = { area: "Frontend" | "Backend" | "Database" | "Storage"; target: string; status: "Verified" | "Configured" | "Not provided"; evidence: string };
export const deploymentEvidence: DeploymentTarget[] = [
  { area: "Frontend", target: "Vercel", status: "Configured", evidence: "Documented as the target platform for the Next.js frontend. No live URL has been verified." },
  { area: "Backend", target: "Render", status: "Configured", evidence: "Documented as the target host for the ASP.NET Core API. No live URL has been verified." },
  { area: "Database", target: "PostgreSQL (Supabase)", status: "Configured", evidence: "PostgreSQL schema DDL is verified; live connection string is not provided yet." },
  { area: "Storage", target: "Cloudinary / Supabase Storage", status: "Configured", evidence: "Documented for image and PDF storage respectively with local fallback handling." },
];

export type TestEvidence = { label: string; status: EvidenceStatus; detail: string; source: string };
export const testingEvidence: TestEvidence[] = [
  { label: "Static analysis — ESLint", status: "verified", detail: "npm run lint -- --max-warnings=0 passes on the 101 portfolio.", source: "site build validation" },
  { label: "Production build — Next.js", status: "verified", detail: "npm run build completes successfully for the 101 portfolio.", source: "site build validation" },
  { label: "Unit tests", status: "pending", detail: "No unit test suite or results have been provided yet.", source: "Not provided yet" },
  { label: "Integration tests", status: "pending", detail: "No integration test suite or results have been provided yet.", source: "Not provided yet" },
  { label: "End-to-end (Playwright)", status: "pending", detail: "No end-to-end suite or results have been provided yet.", source: "Not provided yet" },
  { label: "Coverage", status: "pending", detail: "No coverage number is claimed without a test run.", source: "Not provided yet" },
];

export type BeforeAfterSection = { workflow: string; before: string; after: string; status: EvidenceStatus; source: string };
export const beforeAfterSections: BeforeAfterSection[] = [
  { workflow: "Pemilos voting", before: "Manual paper ballot voting prone to double-voting and delayed manual vote counting.", after: "FSM-controlled digital voting with real-time live results and auto-assignment to OSIS Cabinet.", status: "documented", source: "content/projects/studentcenter/documentation/DOKUMENTASI-SISTEM-DAN-INFRASTRUKTUR-STUDENT-CENTER.md" },
  { workflow: "File upload & Storage", before: "Unstructured file handling without access policies or document expiration.", after: "Cloud-native handling: Cloudinary CDN for images and Supabase Storage with Signed URLs for PDF proposals.", status: "documented", source: "content/projects/studentcenter/documentation/DOKUMENTASI-SISTEM-DAN-INFRASTRUKTUR-STUDENT-CENTER.md" },
];

export const caseStudySections = [
  { title: "Problem", status: "documented" as EvidenceStatus, text: "Student-facing information and workflows can be distributed across disconnected channels; StudentCenter is documented as a unified hub." },
  { title: "Constraints", status: "pending" as EvidenceStatus, text: "Not provided yet. Add scope, school policy, timeline, and platform constraints from the original project record." },
  { title: "Architecture decision", status: "documented" as EvidenceStatus, text: "The documented design separates a Next.js frontend, REST API, ASP.NET Core backend, 4 clean layers, 48 relational tables, and dual cloud storage services." },
  { title: "Implementation", status: "documented" as EvidenceStatus, text: "Academic, Mading, Pemilos, OSIS, Proposal, Chat, Notifications, and Facilities are documented as product areas." },
  { title: "Engineering challenges", status: "pending" as EvidenceStatus, text: "Not provided yet. Add verified decisions, failures, and mitigations from commit history or team notes." },
  { title: "Solution", status: "documented" as EvidenceStatus, text: "The documented approach uses 4-role RBAC, 4-layer clean architecture boundaries, EF Core 9 persistence, and Cloudinary/Supabase storage." },
  { title: "Validation", status: "verified" as EvidenceStatus, text: "The portfolio presentation, 48-table DDL schema, 24 UI screenshots, and documentation routes pass lint and production build validation." },
  { title: "Result", status: "pending" as EvidenceStatus, text: "Not provided yet. Do not add adoption, performance, or impact claims without evidence." },
  { title: "Future improvements", status: "pending" as EvidenceStatus, text: "Not provided yet. Add planned work only after it is agreed and documented by the project team." },
];

export const engineeringDecisions = [
  ["Next.js", "Documented as the frontend framework for the web application.", "The original rationale and trade-offs are not documented yet."],
  ["ASP.NET Core", "Documented as the REST API backend and request coordinator.", "The original rationale and trade-offs are not documented yet."],
  ["PostgreSQL", "Relational persistence verified via 48-table DDL schema export.", "Schema DDL verified; operational hosting details require source evidence."],
  ["Supabase Storage", "Documented for PDF document storage workflows with Signed URLs.", "Configuration and service-level trade-offs require source evidence."],
  ["Cloudinary", "Documented for image storage workflows with signed SHA-1 uploads.", "Configuration and service-level trade-offs require source evidence."],
  ["Clean Architecture", "Documented as the backend layering (Api, Application, Domain, Infrastructure).", "Class-level source implementation requires original repository."],
  ["JWT", "Documented as the authorization approach with 4-role RBAC.", "Token storage and middleware details are documented in system spec."],
] as const;

export const presentationSlides = [
  ["StudentCenter", "01 / Project", "The shared operating system for student life.", "documented"],
  ["Problem", "02 / Context", "A unified student hub is documented as the intended response to fragmented information and workflows.", "documented"],
  ["Solution", "03 / Product", "Academic, participation, organization, communication, and facility modules are documented product areas.", "documented"],
  ["Architecture", "04 / System", "The documented system shape is Next.js -> REST API -> ASP.NET Core -> 4 clean layers -> data and storage.", "documented"],
  ["Frontend", "05 / Experience", "Next.js, React 19, Tailwind CSS, Framer Motion, React Query, and Axios appear in the technical documentation.", "documented"],
  ["Backend", "06 / Clean layers", "Api, Application, Domain, and Infrastructure are documented boundaries; class-level evidence requires the source repository.", "documented"],
  ["Database", "07 / Data", "48 relational tables, primary keys, and foreign keys are verified from schema.sql DDL.", "verified"],
  ["API", "08 / Contract", "38 REST API endpoints are documented in system specifications.", "documented"],
  ["Authentication", "09 / Access", "JWT and 4-role RBAC (Admin, Teacher, Student, OSIS) are documented.", "documented"],
  ["Engineering decisions", "10 / Reasoning", "Technology choices are recorded as documented decisions; original rationale and trade-offs remain to be supplied.", "documented"],
  ["Testing", "11 / Validation", "The 101 portfolio passes lint and production build validation. StudentCenter test-suite evidence was not provided.", "verified"],
  ["Deployment", "12 / Delivery", "Vercel and Render are documented targets; no live URLs were provided.", "pending"],
  ["Team", "13 / People", "No verified StudentCenter member profiles have been supplied yet.", "pending"],
  ["Gallery", "14 / Visual evidence", "24 verified project UI screenshots are registered in the visual gallery.", "verified"],
  ["Conclusion", "15 / Next evidence", "StudentCenter has a documented technical narrative backed by schema DDL and UI visual captures.", "documented"],
] as const;

