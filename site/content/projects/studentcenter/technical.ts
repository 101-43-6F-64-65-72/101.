import type { EvidenceStatus } from "@/content/projects/studentcenter/evidence";

export type ExplorerNode = {
  id: string;
  label: string;
  summary: string;
  responsibility: string;
  technologies: string[];
  examples: string[];
  connectsTo: string[];
  status: EvidenceStatus;
  source: string;
  primaryKey?: string | null;
};

export type ApiEndpoint = {
  id: string;
  group: string;
  method: string;
  path: string;
  controller: string | null;
  purpose: string;
  authentication: string | null;
  role: string | null;
  requestDto: string | null;
  responseDto: string | null;
  status: EvidenceStatus;
  source: string;
};

export type ApiGroup = { name: string; status: EvidenceStatus; endpoints: ApiEndpoint[] };
export type Workflow = { title: string; steps: string[]; status: EvidenceStatus; source: string };
export type TechGroup = { name: string; items: string[]; status: EvidenceStatus };

const DOC = "content/projects/studentcenter/documentation/DOKUMENTASI-SISTEM-DAN-INFRASTRUKTUR-STUDENT-CENTER.md";


const node = (id: string, label: string, summary: string, responsibility: string, technologies: string[], examples: string[], connectsTo: string[]): ExplorerNode => ({ id, label, summary, responsibility, technologies, examples, connectsTo, status: "documented", source: DOC });

export const architectureNodes: ExplorerNode[] = [
  node("user", "User", "Students, teachers, OSIS management, and admin community members use the web experience.", "Initiates product workflows.", ["Browser"], ["Academic access", "Pemilos voting", "OSIS recruitment"], ["Next.js"]),
  node("next", "Next.js", "The frontend presents the application and requests API data.", "Route, render, and coordinate client experience.", ["Next.js 16", "React 19", "Tailwind CSS", "Framer Motion"], ["Web application"], ["REST API"]),
  node("api", "REST API", "The contract between frontend and backend services.", "Exposes product capabilities through HTTP endpoints.", ["REST", "JWT"], ["Authentication", "Pemilos FSM", "OSIS recruitment", "Uploads"], ["ASP.NET Core"]),
  node("aspnet", "ASP.NET Core", "The backend host for API and application workflows.", "Handles requests, authorization, and orchestration.", ["ASP.NET Core 9", "C#"], ["REST API", "JWT-backed access control", "Middleware guard"], ["Application"]),
  node("application", "Application", "Coordinates use cases without owning infrastructure concerns.", "Services, DTOs, and interfaces.", ["C#"], ["ElectionService", "OsisRecruitmentService", "Upload workflows"], ["Domain", "Infrastructure"]),
  node("domain", "Domain", "Represents core business concepts and rules.", "Entities, enums, and value objects.", ["C#"], ["User", "CandidatePair", "OsisCabinetHistory"], ["Infrastructure"]),
  node("infrastructure", "Infrastructure", "Connects domain and application to persistent and external services.", "Persistence, EF Core DbContext, and storage adapters.", ["EF Core 9", "Npgsql", "Cloudinary", "Supabase Storage"], ["EF Core persistence", "Cloudinary image storage", "Supabase PDF storage"], ["PostgreSQL / Supabase / Cloudinary"]),
  node("data", "PostgreSQL / Supabase / Cloudinary", "The data and file services used by the product.", "Store relational records, PDFs, and images.", ["PostgreSQL", "Supabase Storage", "Cloudinary"], ["Relational schema (48 tables)", "PDF proposals", "Images"], []),
];

export const frontendNodes: ExplorerNode[] = [
  node("next", "Next.js", "Framework entry point for the web application.", "Hosts routes and rendering.", ["Next.js 16"], ["Web application"], ["App Router", "Components"]),
  node("router", "App Router", "Organizes UI by route segments.", "Route-level composition.", ["Next.js"], ["Route segments"], ["Components", "UI"]),
  node("components", "Components", "Reusable interface building blocks.", "Present product features consistently.", ["React 19"], [], ["Context", "Hooks", "UI"]),
  node("context", "Context", "Shares client-wide interface state when appropriate.", "Coordinate common state.", ["React"], [], ["UI"]),
  node("hooks", "Hooks", "Encapsulate reusable client behavior.", "Keep interaction logic close to its use.", ["React"], ["useState", "useEffect"], ["Services", "React Query"]),
  node("services", "Services", "Centralize calls to the backend contract.", "Provide API-facing functions.", ["Custom API Client (frontend/src/lib/api.js)"], ["API client"], ["Axios"]),
  node("query", "React Query", "Caches and refreshes server state on the client.", "Coordinate fetching, mutations, and invalidation.", ["React Query"], ["Background refetch", "invalidateQueries"], ["Services", "UI"]),
  node("axios", "Axios", "Makes HTTP calls and applies request interception.", "Attach authenticated request behavior.", ["Axios"], ["Authorization: Bearer TOKEN"], ["Services"]),
  node("ui", "UI", "The visible product surface for students, teachers, and admins.", "Make workflows understandable and accessible.", ["Tailwind CSS", "Framer Motion", "Recharts / HTML5 Canvas"], ["Academic", "Pemilos Live Results", "Mading", "OSIS Tree View"], []),
];

export const backendNodes: ExplorerNode[] = architectureNodes.filter((item) => ["aspnet", "application", "domain", "infrastructure"].includes(item.id)).map((item) => ({ ...item, label: item.id === "aspnet" ? "API" : item.label }));

export const databaseTables: ExplorerNode[] = [
  {
    "id": "__efmigrationshistory",
    "label": "__EFMigrationsHistory",
    "summary": "Entity Framework Core migration history tracking table.",
    "responsibility": "Stores documented relational records for __EFMigrationsHistory.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "MigrationId"
  },
  {
    "id": "users",
    "label": "Users",
    "summary": "Identity, authentication hash, NIS/NIP, profile photo, and role records.",
    "responsibility": "Stores documented relational records for Users.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "SchoolClasses"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "announcements",
    "label": "Announcements",
    "summary": "School-wide announcement titles, content, categories, and cover images.",
    "responsibility": "Stores documented relational records for Announcements.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "materials",
    "label": "Materials",
    "summary": "Learning materials, grade levels, and document download URLs.",
    "responsibility": "Stores documented relational records for Materials.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "assignments",
    "label": "Assignments",
    "summary": "Academic assignment specifications, due dates, penalty options, and class attachments.",
    "responsibility": "Stores documented relational records for Assignments.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "ClassSubjects",
      "Schedules",
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "submissions",
    "label": "Submissions",
    "summary": "Student assignment submissions, attached file URLs, scores, and grading notes.",
    "responsibility": "Stores documented relational records for Submissions.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Users",
      "Assignments"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "calendarevents",
    "label": "CalendarEvents",
    "summary": "School academic events, dates, locations, categories, and visibility targets.",
    "responsibility": "Stores documented relational records for CalendarEvents.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "announcementcomments",
    "label": "AnnouncementComments",
    "summary": "Threaded user comments attached to published announcements.",
    "responsibility": "Stores documented relational records for AnnouncementComments.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Announcements",
      "Users",
      "AnnouncementComments"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "announcementreactions",
    "label": "AnnouncementReactions",
    "summary": "Emoji reactions linked to announcements and user profiles.",
    "responsibility": "Stores documented relational records for AnnouncementReactions.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Users",
      "Announcements"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "notifications",
    "label": "Notifications",
    "summary": "In-app user notifications, unread status, priorities, and action links.",
    "responsibility": "Stores documented relational records for Notifications.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "facilities",
    "label": "Facilities",
    "summary": "Campus facility directory, room capacities, locations, and supervisor teacher assignments.",
    "responsibility": "Stores documented relational records for Facilities.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "facilitybookings",
    "label": "FacilityBookings",
    "summary": "Facility reservation requests, booking date/time ranges, status, and rejection reasons.",
    "responsibility": "Stores documented relational records for FacilityBookings.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Facilities",
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "proposals",
    "label": "Proposals",
    "summary": "OSIS and student organization event proposals with PDF URLs and multi-level reviews.",
    "responsibility": "Stores documented relational records for Proposals.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "extracurriculars",
    "label": "Extracurriculars",
    "summary": "Extracurricular organization master data, capacity, practice schedule, and advisors.",
    "responsibility": "Stores documented relational records for Extracurriculars.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "extracurricularmembers",
    "label": "ExtracurricularMembers",
    "summary": "Student membership records for extracurricular clubs and leadership positions.",
    "responsibility": "Stores documented relational records for ExtracurricularMembers.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Extracurriculars",
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "attendances",
    "label": "Attendances",
    "summary": "Class session attendance logs, check-in timestamps, and attendance statuses.",
    "responsibility": "Stores documented relational records for Attendances.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Users",
      "AttendanceSessions"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "extracurricularadvisors",
    "label": "ExtracurricularAdvisors",
    "summary": "Teacher assignments for supervising specific extracurricular clubs.",
    "responsibility": "Stores documented relational records for ExtracurricularAdvisors.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Extracurriculars",
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "academicyears",
    "label": "AcademicYears",
    "summary": "School academic year periods (e.g. 2025/2026) and active indicators.",
    "responsibility": "Stores documented relational records for AcademicYears.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "departments",
    "label": "Departments",
    "summary": "School academic departments and vocational major codes.",
    "responsibility": "Stores documented relational records for Departments.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "semesters",
    "label": "Semesters",
    "summary": "Academic semester divisions (Odd/Even) per academic year.",
    "responsibility": "Stores documented relational records for Semesters.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "AcademicYears"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "schoolclasses",
    "label": "SchoolClasses",
    "summary": "Classroom definitions, grade levels, capacities, and homeroom teacher assignments.",
    "responsibility": "Stores documented relational records for SchoolClasses.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "AcademicYears",
      "Departments",
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "academicevents",
    "label": "AcademicEvents",
    "summary": "Academic calendar events targeted to specific student classes or school-wide.",
    "responsibility": "Stores documented relational records for AcademicEvents.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "SchoolClasses"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "subjects",
    "label": "Subjects",
    "summary": "Master catalog of academic subjects taught at school.",
    "responsibility": "Stores documented relational records for Subjects.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "teachersubjects",
    "label": "TeacherSubjects",
    "summary": "Subject assignment mappings to individual teaching staff.",
    "responsibility": "Stores documented relational records for TeacherSubjects.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Subjects",
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "classsubjects",
    "label": "ClassSubjects",
    "summary": "Subject assignments mapped to specific school classes and teachers.",
    "responsibility": "Stores documented relational records for ClassSubjects.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "SchoolClasses",
      "TeacherSubjects"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "schedules",
    "label": "Schedules",
    "summary": "Weekly class schedule slots, days of week, start/end times, and rooms.",
    "responsibility": "Stores documented relational records for Schedules.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "ClassSubjects",
      "Semesters"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "attendancesessions",
    "label": "AttendanceSessions",
    "summary": "Individual classroom attendance session instances and open/close timestamps.",
    "responsibility": "Stores documented relational records for AttendanceSessions.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "ClassSubjects",
      "Schedules",
      "Semesters",
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "gradecategories",
    "label": "GradeCategories",
    "summary": "Weighting categories for academic evaluation (e.g. Exam, Assignment, Quiz).",
    "responsibility": "Stores documented relational records for GradeCategories.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "gradescales",
    "label": "GradeScales",
    "summary": "Letter grade scale boundaries, minimum/maximum scores, and predicate labels.",
    "responsibility": "Stores documented relational records for GradeScales.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "lessonmaterials",
    "label": "LessonMaterials",
    "summary": "Subject lesson materials, file attachments, and video tutorial links.",
    "responsibility": "Stores documented relational records for LessonMaterials.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "ClassSubjects"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "submissionrevisions",
    "label": "SubmissionRevisions",
    "summary": "Historical revisions and text/file versioning for student assignment submissions.",
    "responsibility": "Stores documented relational records for SubmissionRevisions.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Submissions"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "assessments",
    "label": "Assessments",
    "summary": "Academic evaluation items, maximum scores, due dates, and publishing flags.",
    "responsibility": "Stores documented relational records for Assessments.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Assignments",
      "ClassSubjects",
      "GradeCategories",
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "studentgrades",
    "label": "StudentGrades",
    "summary": "Individual student raw/final scores, letter grades, and grader ID.",
    "responsibility": "Stores documented relational records for StudentGrades.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Assessments",
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "discussionthreads",
    "label": "DiscussionThreads",
    "summary": "Subject forum discussion threads, lock status, and reply counts.",
    "responsibility": "Stores documented relational records for DiscussionThreads.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "ClassSubjects",
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "discussionreplies",
    "label": "DiscussionReplies",
    "summary": "Threaded replies on discussion topics with optional file attachments.",
    "responsibility": "Stores documented relational records for DiscussionReplies.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "DiscussionReplies",
      "DiscussionThreads",
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "conversationmembers",
    "label": "ConversationMembers",
    "summary": "User membership records for direct messaging conversations.",
    "responsibility": "Stores documented relational records for ConversationMembers.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Users",
      "Conversations"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "conversations",
    "label": "Conversations",
    "summary": "Direct messaging conversation threads, activity timestamps, and last message IDs.",
    "responsibility": "Stores documented relational records for Conversations.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Users",
      "Messages"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "messages",
    "label": "Messages",
    "summary": "Direct text messages, sender IDs, and read receipts.",
    "responsibility": "Stores documented relational records for Messages.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Conversations",
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "messageattachments",
    "label": "MessageAttachments",
    "summary": "File attachments linked to direct messages.",
    "responsibility": "Stores documented relational records for MessageAttachments.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Messages"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "elections",
    "label": "Elections",
    "summary": "Pemilos election sessions, start/end dates, FSM status, and cabinet structure JSON.",
    "responsibility": "Stores documented relational records for Elections.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "electioncandidates",
    "label": "ElectionCandidates",
    "summary": "Individual election candidates, visions, missions, and candidate numbers.",
    "responsibility": "Stores documented relational records for ElectionCandidates.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Elections",
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "votes",
    "label": "Votes",
    "summary": "Individual ballot votes cast during general student elections.",
    "responsibility": "Stores documented relational records for Votes.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "ElectionCandidates",
      "Elections",
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "candidatepairs",
    "label": "CandidatePairs",
    "summary": "Pemilos candidate pairs (Chairman + Vice), visions, missions, and approval status.",
    "responsibility": "Stores documented relational records for CandidatePairs.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Elections",
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "osiscabinethistories",
    "label": "OsisCabinetHistories",
    "summary": "Active and archived OSIS cabinet leadership assignments per academic year.",
    "responsibility": "Stores documented relational records for OsisCabinetHistories.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "AcademicYears",
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "osispositions",
    "label": "OsisPositions",
    "summary": "Recruitment formations for OSIS cabinet positions and recruitment flags.",
    "responsibility": "Stores documented relational records for OsisPositions.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "AcademicYears"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "candidatepairvotes",
    "label": "CandidatePairVotes",
    "summary": "Recorded Pemilos ballot votes cast for specific candidate pairs.",
    "responsibility": "Stores documented relational records for CandidatePairVotes.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "CandidatePairs",
      "Elections",
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "osisapplications",
    "label": "OsisApplications",
    "summary": "Student recruitment application files, motivations, and 3-level review notes.",
    "responsibility": "Stores documented relational records for OsisApplications.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "OsisPositions",
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  },
  {
    "id": "passwordresetrequests",
    "label": "PasswordResetRequests",
    "summary": "Password reset request tickets, expiration timestamps, and admin review notes.",
    "responsibility": "Stores documented relational records for PasswordResetRequests.",
    "technologies": [
      "PostgreSQL",
      "EF Core 9"
    ],
    "examples": [
      "Relational schema entity"
    ],
    "connectsTo": [
      "Users"
    ],
    "status": "verified",
    "source": "content/projects/studentcenter/database/schema.sql",
    "primaryKey": "Id"
  }
];

export const authNodes: ExplorerNode[] = [
  ["Login", "Student/User submits credentials (email/username + password).", "Browser"],
  ["POST /api/auth/login", "Authentication request reaches AuthController backend.", "REST API"],
  ["Backend validation", "Credentials checked by UserService via BCrypt hash & IsActive status.", "ASP.NET Core"],
  ["JWT issued", "SymmetricSecurityKey generates signed JWT Bearer Token.", "JWT"],
  ["Frontend stores token", "Client retains JWT token for authenticated requests.", "Frontend"],
  ["Axios interceptor", "Requests automatically attach Authorization: Bearer token header.", "Axios"],
  ["Authorization: Bearer TOKEN", "Token travels with protected requests.", "HTTP"],
  ["[Authorize(Roles = '...')]", "Protected endpoint checks authorization and RBAC role claims.", "ASP.NET Core"],
  ["Role validation", "Access constrained by assigned role (Admin, Teacher, Student, OSIS).", "RBAC"],
  ["API response", "Authorized result returns wrapped in ApiResponse.", "REST API"],
].map(([label, summary, technology]) => ({ id: label.toLowerCase().replaceAll(/[^a-z]+/g, "-"), label, summary, responsibility: summary, technologies: [technology], examples: [], connectsTo: [], status: "documented" as const, source: DOC }));

export const workflows: Workflow[] = [
  { title: "Pemilos FSM & Auto-Assign", steps: ["Draft (Register & 3-Tier Review)", "Open Sesi Pemilos & Broadcast", "Student Voting (Double Vote Prevented)", "Stop Pemilos & Winner Calculation", "Archive Old Cabinet & Auto-Assign New OSIS BPH"], status: "documented", source: DOC },
  { title: "Dual Storage Upload", steps: ["Client POST /api/upload", "Backend MIME & Extension Validation (Max 10MB)", "PDF -> Supabase Storage (Signed URL)", "Images -> Cloudinary API (Signed SHA-1 Upload)", "URL Saved to Database"], status: "documented", source: DOC },
  { title: "OSIS Recruitment & 5-Level Tree", steps: ["Student Application", "Teacher Review", "OSIS Chairman Review", "Admin Approval", "Unassigned Pool (Level 5)", "Assign Division & Hierarchy Tree (Level 1-4)"], status: "documented", source: DOC },
];

export const techGroups: TechGroup[] = [
  { name: "Frontend", items: ["Next.js 16", "React 19", "Tailwind CSS", "Framer Motion", "React Query", "Axios", "Recharts / HTML5 Canvas", "Lucide React"], status: "documented" },
  { name: "Backend", items: ["ASP.NET Core 9", "C#", "Entity Framework Core 9", "Npgsql Driver", "JwtBearer Auth", "Swashbuckle OpenAPI"], status: "documented" },
  { name: "Database", items: ["PostgreSQL (Supabase Hosted)", "48 Relational Tables (schema.sql DDL)"], status: "verified" },
  { name: "Storage", items: ["Cloudinary API (Images)", "Supabase Storage (PDF Documents)", "Local wwwroot/uploads Fallback"], status: "documented" },
  { name: "Authentication", items: ["JWT Bearer Token", "4-Role RBAC (Admin, Teacher, Student, OSIS)"], status: "documented" },
  { name: "Deployment", items: ["Vercel (Frontend Target)", "Render (Backend API Target)"], status: "pending" },
  { name: "Testing", items: ["ESLint & Next.js Build Validated", "StudentCenter Test Suite Pending Source"], status: "pending" },
];

export const apiEndpoints: ApiEndpoint[] = [
  // AUTH
  { id: "auth-login", group: "AUTH", method: "POST", path: "/api/auth/login", controller: "AuthController", purpose: "Authenticate user credentials (email/username & password) and issue JWT Token.", authentication: null, role: null, requestDto: "LoginRequest", responseDto: "ApiResponse<AuthResponse>", status: "documented", source: DOC },
  { id: "auth-me", group: "AUTH", method: "GET", path: "/api/auth/me", controller: "AuthController", purpose: "Fetch authenticated user profile.", authentication: "JWT", role: "All Roles", requestDto: null, responseDto: "ApiResponse<UserProfile>", status: "documented", source: DOC },

  // PEMILOS
  { id: "elections-list", group: "PEMILOS", method: "GET", path: "/api/elections", controller: "ElectionsController", purpose: "Fetch paginated election sessions list.", authentication: null, role: null, requestDto: null, responseDto: "ApiResponse<PagedList<ElectionDto>>", status: "documented", source: DOC },
  { id: "elections-detail", group: "PEMILOS", method: "GET", path: "/api/elections/{id}", controller: "ElectionsController", purpose: "Fetch details of election session & candidate list.", authentication: null, role: null, requestDto: null, responseDto: "ApiResponse<ElectionDetailDto>", status: "documented", source: DOC },
  { id: "elections-create", group: "PEMILOS", method: "POST", path: "/api/elections", controller: "ElectionsController", purpose: "Create new election session.", authentication: "JWT", role: "Admin", requestDto: "CreateElectionDto", responseDto: "ApiResponse<ElectionDto>", status: "documented", source: DOC },
  { id: "elections-edit", group: "PEMILOS", method: "PUT", path: "/api/elections/{id}", controller: "ElectionsController", purpose: "Edit election session.", authentication: "JWT", role: "Admin", requestDto: "UpdateElectionDto", responseDto: "ApiResponse<ElectionDto>", status: "documented", source: DOC },
  { id: "elections-delete", group: "PEMILOS", method: "DELETE", path: "/api/elections/{id}", controller: "ElectionsController", purpose: "Delete election session.", authentication: "JWT", role: "Admin", requestDto: null, responseDto: "ApiResponse<bool>", status: "documented", source: DOC },
  { id: "elections-open", group: "PEMILOS", method: "POST", path: "/api/elections/{id}/open", controller: "ElectionsController", purpose: "Open election session for voting.", authentication: "JWT", role: "Admin", requestDto: null, responseDto: "ApiResponse<bool>", status: "documented", source: DOC },
  { id: "elections-close", group: "PEMILOS", method: "POST", path: "/api/elections/{id}/close", controller: "ElectionsController", purpose: "Close election session.", authentication: "JWT", role: "Admin", requestDto: null, responseDto: "ApiResponse<bool>", status: "documented", source: DOC },
  { id: "elections-publish", group: "PEMILOS", method: "POST", path: "/api/elections/{id}/publish", controller: "ElectionsController", purpose: "Publish final election results.", authentication: "JWT", role: "Admin", requestDto: null, responseDto: "ApiResponse<bool>", status: "documented", source: DOC },
  { id: "elections-start-pemilos", group: "PEMILOS", method: "POST", path: "/api/elections/{id}/start-pemilos", controller: "ElectionsController", purpose: "Start Pemilos FSM session and set duration.", authentication: "JWT", role: "Teacher, Admin", requestDto: null, responseDto: "ApiResponse<bool>", status: "documented", source: DOC },
  { id: "elections-stop-pemilos", group: "PEMILOS", method: "POST", path: "/api/elections/{id}/stop-pemilos", controller: "ElectionsController", purpose: "Stop Pemilos session, calculate winner & auto-assign to OSIS Cabinet.", authentication: "JWT", role: "Teacher, Admin", requestDto: null, responseDto: "ApiResponse<bool>", status: "documented", source: DOC },
  { id: "elections-reset-pemilos", group: "PEMILOS", method: "POST", path: "/api/elections/{id}/reset-pemilos", controller: "ElectionsController", purpose: "Reset Pemilos to Draft state & archive old cabinet.", authentication: "JWT", role: "Teacher, Admin", requestDto: null, responseDto: "ApiResponse<bool>", status: "documented", source: DOC },
  { id: "candidate-pairs-eligible-vices", group: "PEMILOS", method: "GET", path: "/api/candidate-pairs/eligible-vices", controller: "CandidatePairsController", purpose: "Fetch list of eligible students for Vice Chairman position.", authentication: "JWT", role: "Student, Admin, Teacher", requestDto: null, responseDto: "ApiResponse<List<UserDto>>", status: "documented", source: DOC },
  { id: "candidate-pairs-by-election", group: "PEMILOS", method: "GET", path: "/api/candidate-pairs/election/{electionId}", controller: "CandidatePairsController", purpose: "Fetch candidate pairs for an election.", authentication: null, role: null, requestDto: null, responseDto: "ApiResponse<List<CandidatePairDto>>", status: "documented", source: DOC },
  { id: "candidate-pairs-register", group: "PEMILOS", method: "POST", path: "/api/candidate-pairs/register-pair", controller: "CandidatePairsController", purpose: "Independent registration of 1 Candidate Pair (Chairman + Vice).", authentication: "JWT", role: "Student, Admin, Teacher", requestDto: "RegisterPairDto", responseDto: "ApiResponse<CandidatePairDto>", status: "documented", source: DOC },
  { id: "candidate-pairs-apply-vice", group: "PEMILOS", method: "POST", path: "/api/candidate-pairs/{id}/apply-vice", controller: "CandidatePairsController", purpose: "Student application to become Vice Candidate for a Chairman.", authentication: "JWT", role: "Student", requestDto: "ApplyViceDto", responseDto: "ApiResponse<bool>", status: "documented", source: DOC },
  { id: "candidate-pairs-chairman-review", group: "PEMILOS", method: "POST", path: "/api/candidate-pairs/{id}/chairman-review", controller: "CandidatePairsController", purpose: "Chairman candidate approval/rejection of proposed Vice.", authentication: "JWT", role: "Student", requestDto: "ReviewDto", responseDto: "ApiResponse<bool>", status: "documented", source: DOC },
  { id: "candidate-pairs-teacher-review", group: "PEMILOS", method: "POST", path: "/api/candidate-pairs/{id}/teacher-review", controller: "CandidatePairsController", purpose: "Teacher review & recommendation for candidate pair.", authentication: "JWT", role: "Teacher, Admin", requestDto: "ReviewDto", responseDto: "ApiResponse<bool>", status: "documented", source: DOC },
  { id: "candidate-pairs-admin-review", group: "PEMILOS", method: "POST", path: "/api/candidate-pairs/{id}/admin-review", controller: "CandidatePairsController", purpose: "Final Admin approval to publish candidate pair.", authentication: "JWT", role: "Admin", requestDto: "ReviewDto", responseDto: "ApiResponse<bool>", status: "documented", source: DOC },
  { id: "candidate-pairs-vote", group: "PEMILOS", method: "POST", path: "/api/candidate-pairs/election/{electionId}/vote", controller: "CandidatePairsController", purpose: "Record student vote for candidate pair.", authentication: "JWT", role: "Student, Admin, Teacher", requestDto: "VoteDto", responseDto: "ApiResponse<bool>", status: "documented", source: DOC },
  { id: "candidate-pairs-live-results", group: "PEMILOS", method: "GET", path: "/api/candidate-pairs/election/{electionId}/live-results", controller: "CandidatePairsController", purpose: "Fetch real-time live voting results.", authentication: null, role: null, requestDto: null, responseDto: "ApiResponse<LiveResultsDto>", status: "documented", source: DOC },

  // OSIS RECRUITMENT & CABINET
  { id: "osis-positions-get", group: "OSIS", method: "GET", path: "/api/osis/recruitment/positions", controller: "OsisRecruitmentController", purpose: "Fetch open OSIS positions list.", authentication: null, role: null, requestDto: null, responseDto: "ApiResponse<List<OsisPositionDto>>", status: "documented", source: DOC },
  { id: "osis-positions-post", group: "OSIS", method: "POST", path: "/api/osis/recruitment/positions", controller: "OsisRecruitmentController", purpose: "Create new OSIS position.", authentication: "JWT", role: "Admin, Teacher, OSIS", requestDto: "CreatePositionDto", responseDto: "ApiResponse<OsisPositionDto>", status: "documented", source: DOC },
  { id: "osis-positions-delete", group: "OSIS", method: "DELETE", path: "/api/osis/recruitment/positions/{id}", controller: "OsisRecruitmentController", purpose: "Delete OSIS position.", authentication: "JWT", role: "Admin", requestDto: null, responseDto: "ApiResponse<bool>", status: "documented", source: DOC },
  { id: "osis-applications-get", group: "OSIS", method: "GET", path: "/api/osis/recruitment/applications", controller: "OsisRecruitmentController", purpose: "Fetch recruitment applications list.", authentication: "JWT", role: "Admin, Teacher, OSIS", requestDto: null, responseDto: "ApiResponse<List<OsisApplicationDto>>", status: "documented", source: DOC },
  { id: "osis-apply", group: "OSIS", method: "POST", path: "/api/osis/recruitment/apply", controller: "OsisRecruitmentController", purpose: "Student application for OSIS position.", authentication: "JWT", role: "Student", requestDto: "ApplyOsisDto", responseDto: "ApiResponse<OsisApplicationDto>", status: "documented", source: DOC },
  { id: "osis-teacher-review", group: "OSIS", method: "POST", path: "/api/osis/recruitment/applications/{id}/teacher-review", controller: "OsisRecruitmentController", purpose: "Application review by Teacher Advisor.", authentication: "JWT", role: "Teacher, Admin", requestDto: "ReviewDto", responseDto: "ApiResponse<bool>", status: "documented", source: DOC },
  { id: "osis-chairman-review", group: "OSIS", method: "POST", path: "/api/osis/recruitment/applications/{id}/chairman-review", controller: "OsisRecruitmentController", purpose: "Application review & recommendation by OSIS Chairman.", authentication: "JWT", role: "OSIS, Admin", requestDto: "ReviewDto", responseDto: "ApiResponse<bool>", status: "documented", source: DOC },
  { id: "osis-admin-review", group: "OSIS", method: "POST", path: "/api/osis/recruitment/applications/{id}/admin-review", controller: "OsisRecruitmentController", purpose: "Final Admin approval (auto-assign to OSIS Cabinet).", authentication: "JWT", role: "Admin", requestDto: "ReviewDto", responseDto: "ApiResponse<bool>", status: "documented", source: DOC },
  { id: "osis-cabinet-structure-get", group: "OSIS", method: "GET", path: "/api/osis/recruitment/cabinet-structure", controller: "OsisRecruitmentController", purpose: "Fetch active/archived OSIS cabinet hierarchy tree.", authentication: null, role: null, requestDto: null, responseDto: "ApiResponse<CabinetStructureDto>", status: "documented", source: DOC },
  { id: "osis-cabinet-structure-post", group: "OSIS", method: "POST", path: "/api/osis/recruitment/cabinet-structure", controller: "OsisRecruitmentController", purpose: "Assign student to cabinet manually.", authentication: "JWT", role: "Admin, Teacher", requestDto: "AssignCabinetDto", responseDto: "ApiResponse<bool>", status: "documented", source: DOC },
  { id: "osis-cabinet-structure-delete", group: "OSIS", method: "DELETE", path: "/api/osis/recruitment/cabinet-structure/{id}", controller: "OsisRecruitmentController", purpose: "Remove student from cabinet.", authentication: "JWT", role: "Admin, Teacher", requestDto: null, responseDto: "ApiResponse<bool>", status: "documented", source: DOC },

  // NOTIFICATIONS
  { id: "notifications-get", group: "NOTIFICATIONS", method: "GET", path: "/api/notifications", controller: "NotificationsController", purpose: "Fetch personal user notifications.", authentication: "JWT", role: "All Roles", requestDto: null, responseDto: "ApiResponse<List<NotificationDto>>", status: "documented", source: DOC },
  { id: "notifications-summary", group: "NOTIFICATIONS", method: "GET", path: "/api/notifications/summary", controller: "NotificationsController", purpose: "Fetch notification summary & unread count.", authentication: "JWT", role: "All Roles", requestDto: null, responseDto: "ApiResponse<NotificationSummaryDto>", status: "documented", source: DOC },
  { id: "notifications-read", group: "NOTIFICATIONS", method: "PATCH", path: "/api/notifications/{id}/read", controller: "NotificationsController", purpose: "Mark notification as read.", authentication: "JWT", role: "All Roles", requestDto: null, responseDto: "ApiResponse<bool>", status: "documented", source: DOC },
  { id: "notifications-read-all", group: "NOTIFICATIONS", method: "PATCH", path: "/api/notifications/read-all", controller: "NotificationsController", purpose: "Mark all notifications as read.", authentication: "JWT", role: "All Roles", requestDto: null, responseDto: "ApiResponse<bool>", status: "documented", source: DOC },
  { id: "notifications-broadcast-post", group: "NOTIFICATIONS", method: "POST", path: "/api/notifications/broadcast", controller: "NotificationsController", purpose: "Send broadcast notification to target role.", authentication: "JWT", role: "Admin, Teacher", requestDto: "BroadcastNotificationDto", responseDto: "ApiResponse<bool>", status: "documented", source: DOC },
  { id: "notifications-broadcasts-get", group: "NOTIFICATIONS", method: "GET", path: "/api/notifications/broadcasts", controller: "NotificationsController", purpose: "Fetch broadcast notification history.", authentication: "JWT", role: "Admin, Teacher", requestDto: null, responseDto: "ApiResponse<List<BroadcastDto>>", status: "documented", source: DOC },
  { id: "notifications-broadcast-put", group: "NOTIFICATIONS", method: "PUT", path: "/api/notifications/broadcast/{broadcastId}", controller: "NotificationsController", purpose: "Edit broadcast notification.", authentication: "JWT", role: "Admin, Teacher", requestDto: "UpdateBroadcastDto", responseDto: "ApiResponse<bool>", status: "documented", source: DOC },
  { id: "notifications-broadcast-delete", group: "NOTIFICATIONS", method: "DELETE", path: "/api/notifications/broadcast/{broadcastId}", controller: "NotificationsController", purpose: "Delete broadcast notification.", authentication: "JWT", role: "Admin, Teacher", requestDto: null, responseDto: "ApiResponse<bool>", status: "documented", source: DOC },

  // UPLOAD
  { id: "upload-post", group: "UPLOAD", method: "POST", path: "/api/upload", controller: "UploadController", purpose: "Upload file (Cloudinary for images, Supabase Storage for PDFs).", authentication: "JWT", role: "All Roles", requestDto: "FormFile", responseDto: "ApiResponse<UploadResultDto>", status: "documented", source: DOC },
  { id: "upload-signed-url", group: "UPLOAD", method: "GET", path: "/api/upload/signed-url", controller: "UploadController", purpose: "Generate private Supabase Signed URL.", authentication: "JWT", role: "All Roles", requestDto: null, responseDto: "ApiResponse<string>", status: "documented", source: DOC },
];

export const apiGroups: ApiGroup[] = [
  { name: "AUTH", status: "documented", endpoints: apiEndpoints.filter((endpoint) => endpoint.group === "AUTH") },
  { name: "PEMILOS", status: "documented", endpoints: apiEndpoints.filter((endpoint) => endpoint.group === "PEMILOS") },
  { name: "OSIS", status: "documented", endpoints: apiEndpoints.filter((endpoint) => endpoint.group === "OSIS") },
  { name: "NOTIFICATIONS", status: "documented", endpoints: apiEndpoints.filter((endpoint) => endpoint.group === "NOTIFICATIONS") },
  { name: "UPLOAD", status: "documented", endpoints: apiEndpoints.filter((endpoint) => endpoint.group === "UPLOAD") },
  { name: "USERS", status: "pending", endpoints: [] },
  { name: "PROPOSALS", status: "pending", endpoints: [] },
  { name: "ACADEMIC", status: "pending", endpoints: [] },
  { name: "CHAT", status: "pending", endpoints: [] },
];
