import type { CaseStudyDetail, ProjectSummary } from '../types/portfolio';

export const PROJECTS_LIST: ProjectSummary[] = [
  {
    slug: 'trackflow-ai',
    index: '01',
    title: 'TrackFlow AI',
    category: 'AI-Powered Multi-Tenant Logistics SaaS',
    year: '2026',
    projectType: 'Flagship Engineering',
    status: 'Full-Stack Architecture & Case Study',
    shortDescription:
      'An AI-powered multi-tenant logistics management platform designed to help logistics companies manage employees, orders, operational workflows, and delivery tracking through an isolated tenant architecture.',
    highlights: [
      'Schema-based PostgreSQL multi-tenancy via django-tenants with subdomain tenant resolution',
      'Tenant-aware JWT authentication, Twilio Verify phone OTP, MFA, and 4-tier RBAC',
      'Separate FastAPI AI microservice with RAG, pgvector similarity search, and Gemini LLM',
      'Real-time WebSockets (Django Channels), Celery + Celery Beat via AWS SQS, Stripe billing & private S3',
    ],
    techStack: [
      'Python',
      'Django',
      'DRF',
      'React',
      'PostgreSQL',
      'pgvector',
      'FastAPI',
      'Django Channels',
      'Celery',
      'AWS SQS',
      'Stripe',
      'Docker',
      'Gemini',
      'AWS',
    ],
    hasCaseStudy: true,
    caseStudyPath: '/projects/trackflow-ai',
    previewType: 'architecture-trackflow',
  },
  {
    slug: 'forme',
    index: '02',
    title: 'FORME',
    category: 'Professional E-Commerce Platform',
    year: '2026',
    projectType: 'Company Project',
    status: 'In Development · Al Biruni Technologies',
    shortDescription:
      'A UK-focused fashion e-commerce platform featuring a responsive customer storefront and a dedicated administrative dashboard engineered in a Next.js + TypeScript monorepo.',
    highlights: [
      'Customer storefront: browsing, nested categories, colour variants, sizes, guest & account bag, wishlist, checkout, and OTP/order flows',
      'Admin dashboard: analytics interface plus product, category, variant, inventory, customer, order, review, and banner management',
      'Monorepo architecture with Redux Toolkit state management, Zod form validation, hydration fixes, and unit/white-box testing',
    ],
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Redux Toolkit',
      'Zod',
      'Git',
      'GitHub',
    ],
    hasCaseStudy: true,
    caseStudyPath: '/projects/forme',
    confidentialityNote:
      'Company project at Al Biruni Technologies. Private repository URLs, internal screenshots, and proprietary code are withheld.',
    previewType: 'confidential-forme',
  },
  {
    slug: 'v-perfume',
    index: '03',
    title: 'V-Perfume',
    category: 'Full-Stack E-Commerce Platform',
    year: '2026',
    projectType: 'Full-Stack Project',
    status: 'Completed · Deployed Architecture',
    shortDescription:
      'A full-stack perfume e-commerce application featuring a customer storefront, Django REST API backend, administrative dashboard, Razorpay payment integration, and cloud media storage.',
    highlights: [
      'JWT authentication, email verification, password reset, and Google OAuth login',
      'Product catalogue, search, category filtering, reviews, shopping cart, and wishlist',
      'Razorpay online payment integration, order management, and admin CRUD dashboards',
      'Cloudinary media storage, PostgreSQL database, Gunicorn + AWS EC2 backend, and Vercel frontend',
    ],
    techStack: [
      'Python',
      'Django',
      'Django REST Framework',
      'React',
      'Redux Toolkit',
      'PostgreSQL',
      'Razorpay',
      'Cloudinary',
      'Gunicorn',
      'AWS EC2',
      'Vercel',
    ],
    hasCaseStudy: true,
    caseStudyPath: '/projects/v-perfume',
    previewType: 'architecture-vperfume',
  },
  {
    slug: 'gawdee',
    index: '04',
    title: 'Gawdee',
    category: 'Professional Website Contribution',
    year: '2026',
    projectType: 'Professional Contribution',
    status: 'Verified Client Contribution · Al Biruni Technologies',
    shortDescription:
      'Contributed to website content and visual asset updates as part of professional development work at Al Biruni Technologies.',
    highlights: [
      'Performed targeted website content updates and visual asset replacements cleanly',
      'Collaborated within team Git workflows to verify visual presentation before release',
    ],
    techStack: ['HTML/CSS', 'Visual Assets', 'Git', 'GitHub'],
    hasCaseStudy: false,
    confidentialityNote:
      'Listed strictly as a scoped team contribution rather than an independently developed full-stack build.',
    previewType: 'contribution-gawdee',
  },
];

export const CASE_STUDIES: Record<string, CaseStudyDetail> = {
  'trackflow-ai': {
    slug: 'trackflow-ai',
    title: 'TrackFlow AI',
    subtitle: 'AI-Powered Multi-Tenant Logistics SaaS Platform',
    category: 'AI-Powered Multi-Tenant Logistics SaaS',
    year: '2026',
    status: 'Completed System Architecture',
    projectType: 'Flagship Full-Stack & AI Engineering Project',
    overview:
      'TrackFlow AI is a multi-tenant logistics operations platform engineered to enable independent logistics companies to run isolated workspaces for order tracking, employee dispatch, real-time operational updates, subscription billing, and AI-assisted document querying.',
    problemStatement:
      'Growing logistics operators often rely on fragmented spreadsheets, manual phone updates, and generic single-tenant tools that mix customer records or lack fast contextual search over SOPs, shipping policies, and operational records.',
    objectives: [
      'Provide strict tenant isolation at the database schema and subdomain routing layers.',
      'Support role-scoped access across Super Admin, Company Admin, Operations Manager, and Employee workflows.',
      'Enable secure authentication with JWT rotation, Twilio Verify phone OTP, and multi-factor verification.',
      'Deliver real-time order status updates alongside asynchronous background jobs and an isolated RAG AI assistant.',
    ],
    roleAndResponsibilities: [
      'Architected schema-based multi-tenancy using django-tenants and subdomain resolution middleware.',
      'Designed and built RESTful APIs in Django REST Framework with role-based permissions and tenant-aware auth.',
      'Implemented JWT access/refresh token flows, Twilio Verify OTP verification, and MFA checks.',
      'Built the separate FastAPI AI microservice powering document chunking, embeddings, pgvector similarity search, and Gemini LLM responses.',
      'Configured real-time channels with Django Channels/WebSockets, async tasks with Celery/Celery Beat + AWS SQS, Stripe tenant billing, and private Amazon S3 signed URL access.',
      'Containerized services with Docker / Docker Compose and configured AWS EC2, ECR, RDS, S3, Caddy, and Vercel deployment pipelines.',
    ],
    techStack: [
      { group: 'Backend & Real-Time', items: ['Python', 'Django', 'Django REST Framework', 'Django Channels', 'Daphne', 'WebSockets'] },
      { group: 'AI Microservice & Vector Search', items: ['FastAPI', 'Gemini LLM', 'Document Chunking', 'Embeddings', 'PostgreSQL pgvector'] },
      { group: 'Frontend', items: ['React', 'Tailwind CSS', 'Vercel'] },
      { group: 'Async, Billing & Auth', items: ['Celery', 'Celery Beat', 'AWS SQS', 'JWT', 'Twilio Verify OTP', 'MFA', 'RBAC', 'Stripe'] },
      { group: 'Cloud & Infrastructure', items: ['PostgreSQL', 'Docker', 'Docker Compose', 'AWS EC2', 'AWS ECR', 'AWS RDS', 'AWS S3 (IAM Signed URLs)', 'Caddy'] },
    ],
    architectureSections: [
      {
        id: 'topology',
        title: 'Multi-Tenant & Cloud Deployment Architecture',
        summary:
          'Subdomain requests route through Caddy with automatic HTTPS to Django (REST) and Daphne (WebSockets), backed by PostgreSQL schema isolation on AWS RDS, private S3 assets, SQS-backed Celery workers, and a decoupled FastAPI AI service.',
        diagramKey: 'trackflow-topology',
      },
      {
        id: 'auth-rag',
        title: 'Tenant-Aware Auth, Order Lifecycle & RAG Pipeline',
        summary:
          'Authentication enforces tenant boundary resolution, Twilio OTP, MFA, and RBAC before issuing JWTs, while the FastAPI microservice performs tenant-scoped chunk embedding and pgvector retrieval into Gemini.',
        diagramKey: 'trackflow-auth-rag',
      },
    ],
    deepDiveSections: [
      {
        heading: 'Multi-Tenant Architecture & Tenant Isolation',
        points: [
          'Uses django-tenants over PostgreSQL so shared global metadata (plans, super-admin registry, domain mappings) lives in the public schema while each logistics company operates inside its own dedicated PostgreSQL schema.',
          'Incoming HTTP/WebSocket requests resolve the tenant dynamically from the request subdomain (e.g., company.trackflow.domain), binding the database search_path before view execution.',
        ],
      },
      {
        heading: 'User Roles, Permissions & Authentication Flow',
        points: [
          'Four structured role tiers: Super Admin (platform governance), Company Admin (tenant settings, Stripe billing, team invites), Operations Manager (order lifecycle & employee dispatch), and Employee (assigned deliveries & live status updates).',
          'Authentication combines password/credential checks, Twilio Verify phone OTP, MFA challenge handling, and short-lived JWT access/refresh tokens tagged with tenant and role claims.',
        ],
      },
      {
        heading: 'Order Lifecycle & Real-Time Communication',
        points: [
          'Orders transition through creation, validation, employee assignment, active transit, and delivery completion with auditability per tenant.',
          'Django Channels over Daphne pushes WebSocket notifications so dispatch managers and assigned employees see state changes without polling.',
        ],
      },
      {
        heading: 'FastAPI AI Service & RAG Pipeline',
        points: [
          'Decoupled FastAPI service handles uploaded operational documents stored privately on Amazon S3 via IAM-scoped signed URLs.',
          'Documents are parsed, split into overlapping chunks, embedded, and indexed inside PostgreSQL pgvector with explicit tenant identifiers so similarity queries retrieve only that tenant’s context before calling Gemini.',
        ],
      },
      {
        heading: 'Asynchronous Processing & Cloud Infrastructure',
        points: [
          'Celery workers and Celery Beat consume tasks from AWS SQS in production to handle email/SMS dispatch, document indexing jobs, and scheduled tenant checks.',
          'Docker images are built and pushed via AWS ECR to EC2 behind Caddy reverse proxy, paired with AWS RDS PostgreSQL and Vercel-hosted React frontend.',
        ],
      },
    ],
    challengesAndSolutions: [
      {
        challenge: 'Preventing cross-tenant data leakage across REST endpoints, WebSockets, async workers, and RAG vector queries.',
        solution:
          'Enforced schema switching at subdomain middleware entry, passed explicit tenant context into Celery/SQS task payloads, and scoped pgvector similarity queries strictly to tenant-partitioned records.',
      },
      {
        challenge: 'Heavy document chunking and LLM embedding latency blocking main Django API threads.',
        solution:
          'Offloaded ingestion jobs through AWS SQS + Celery and separated AI inference/retrieval into an asynchronous FastAPI microservice.',
      },
      {
        challenge: 'Protecting tenant-uploaded operational files from public bucket exposure.',
        solution:
          'Stored objects in a private Amazon S3 bucket accessed strictly through short-lived IAM-signed URLs validated against user permissions.',
      },
    ],
    screenshotNotice:
      'Application UI screenshots are not currently included in this repository. The interactive architectural diagrams above document the implemented system topology and data flows accurately.',
    learningOutcomes: [
      'Deepened practical command of PostgreSQL schema-based multi-tenancy and tenant-aware request lifecycles.',
      'Learned how to decouple CPU/network-heavy AI retrieval pipelines into FastAPI alongside a primary Django REST core.',
      'Gained hands-on deployment experience connecting EC2, ECR, RDS, private S3, SQS, Caddy, and Vercel.',
    ],
    relatedSlugs: ['forme', 'v-perfume'],
  },
  forme: {
    slug: 'forme',
    title: 'FORME',
    subtitle: 'UK-Focused Fashion E-Commerce Storefront & Admin Monorepo',
    category: 'Professional E-Commerce Platform',
    year: '2026',
    status: 'In Development · Company Project',
    projectType: 'Company Project — Al Biruni Technologies',
    confidentialityNotice:
      'Confidentiality Notice: FORME is an active commercial project at Al Biruni Technologies. Private repository links, proprietary source code, internal screenshots, customer records, and confidential business logic are intentionally omitted. Capabilities below strictly distinguish implemented frontend architecture from pending backend/production integrations.',
    overview:
      'FORME is a UK fashion e-commerce platform structured as a monorepo separating the customer-facing storefront and internal administrative dashboard, built with Next.js, React, TypeScript, Tailwind CSS, Redux Toolkit, and Zod.',
    problemStatement:
      'Fashion retail platforms require distinct workflows for customers (colour variants, size availability, guest-to-account bag persistence, multi-level categories) and operations teams (catalogue, inventory, orders, reviews, and banners) without duplicating TypeScript contracts or UI patterns.',
    objectives: [
      'Deliver a cohesive, mobile-responsive UK fashion storefront and dedicated admin dashboard in one monorepo.',
      'Maintain strict TypeScript safety and Zod form validation across customer checkout and admin CRUD workflows.',
      'Resolve SSR/Next.js hydration edge cases and establish unit and white-box testing practices.',
    ],
    roleAndResponsibilities: [
      'Restructured the storefront and administrative applications into a clean monorepo architecture.',
      'Developed customer storefront pages: landing, product listing with search/sort/filters, product details, nested category navigation, colour variants, and size selection.',
      'Built guest shopping bag, account shopping bag, wishlist, login/OTP UI, checkout UI, customer profile, address management, order history, and invoice interfaces.',
      'Built administrative interfaces for analytics overview, products, categories/subcategories, colour variants, inventory, customers, orders, reviews, and category-specific banners.',
      'Implemented Redux Toolkit state slices, Zod validation schemas, hydration issue fixes, unit/white-box tests, and documentation via Git feature-branch workflows.',
    ],
    techStack: [
      { group: 'Core Framework & UI', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
      { group: 'State & Validation', items: ['Redux Toolkit', 'Zod'] },
      { group: 'Quality & Workflow', items: ['Unit Testing', 'White-Box Testing', 'Hydration Debugging', 'Git', 'GitHub'] },
    ],
    implementedVsPlanned: {
      implementedFrontend: [
        'Monorepo separation for Customer Storefront and Administrative Dashboard applications',
        'Responsive landing page, product listing, product detail view, search, sorting, and filtering UI',
        'Nested category & subcategory navigation plus category-specific promotional banners',
        'Product colour variant switching and size selection UI',
        'Guest shopping bag, account-synced bag UI structure, wishlist, login & OTP UI, checkout interface, profile/addresses, order history, and invoice views',
        'Admin dashboard views for analytics, products, categories, colour variants, inventory, customers, orders, reviews, and banners',
        'Redux Toolkit state management, Zod form validation, unit & white-box tests, and Next.js hydration resolution',
      ],
      plannedBackendAndProduction: [
        'Live production payment gateway processing and webhook settlement',
        'Production backend authentication token issuance and live SMS/OTP verification service',
        'Persistent production database sync for live inventory, orders, and customer records',
      ],
    },
    architectureSections: [
      {
        id: 'monorepo',
        title: 'Monorepo Storefront & Admin Architecture',
        summary:
          'Conceptual overview of how the customer storefront and administrative dashboard share TypeScript types, Zod schemas, and UI primitives while maintaining clean app boundaries.',
        diagramKey: 'forme-monorepo',
      },
    ],
    deepDiveSections: [
      {
        heading: 'Storefront User Experience & State Continuity',
        points: [
          'Supports guest browsing, wishlist updates, and shopping bag state via Redux Toolkit alongside structured UI flows for OTP login, address book updates, checkout, and invoice views.',
          'Handles variant-aware product selection (colour variants and garment sizes) across responsive desktop and mobile navigation drawers.',
        ],
      },
      {
        heading: 'Administrative Dashboard Capabilities',
        points: [
          'Provides operational interfaces for catalog management (products, nested categories, colour variants), stock/inventory views, customer/order management, review moderation, and storefront banner configuration.',
          'Every administrative form enforces typed Zod validation before state updates or API requests.',
        ],
      },
    ],
    challengesAndSolutions: [
      {
        challenge: 'Next.js hydration mismatches caused by client-only storage state (guest bag/theme) rendering differently from SSR markup.',
        solution:
          'Deferred client-dependent storage reads cleanly to post-mount effects and synchronized initial server/client state rendering.',
      },
      {
        challenge: 'Duplicated interfaces and validation logic between storefront checkout and admin product forms.',
        solution:
          'Consolidated storefront and admin applications into a monorepo structure with shared TypeScript contracts and Zod schemas.',
      },
    ],
    screenshotNotice:
      'Internal application screenshots are intentionally omitted because FORME is a proprietary company project under active development at Al Biruni Technologies.',
    learningOutcomes: [
      'Gained production experience organizing multi-app Next.js monorepos with strict TypeScript and Redux Toolkit.',
      'Improved skills in resolving Next.js SSR hydration pitfalls and enforcing Zod validation across complex nested variant forms.',
    ],
    relatedSlugs: ['trackflow-ai', 'v-perfume'],
  },
  'v-perfume': {
    slug: 'v-perfume',
    title: 'V-Perfume',
    subtitle: 'Full-Stack Perfume E-Commerce Storefront, REST API & Razorpay Platform',
    category: 'Full-Stack E-Commerce Platform',
    year: '2026',
    status: 'Completed Full-Stack Project',
    projectType: 'End-to-End Full-Stack E-Commerce Implementation',
    overview:
      'V-Perfume is an end-to-end e-commerce web application built with React and Redux Toolkit on the frontend and Python, Django REST Framework, and PostgreSQL on the backend, integrating Razorpay payments and Cloudinary media management.',
    problemStatement:
      'Standard static storefronts lack real user authentication, verified reviews, server-validated inventory/orders, and secure online payment confirmation.',
    objectives: [
      'Implement full-stack customer authentication including email verification, password reset, JWT sessions, and Google OAuth.',
      'Build complete shopping flows: product discovery, filtering, reviews, cart, wishlist, and Razorpay checkout.',
      'Provide an administrative dashboard for managing products, users, and order fulfillment across cloud infrastructure.',
    ],
    roleAndResponsibilities: [
      'Built the React + Redux Toolkit customer storefront and admin management interfaces.',
      'Designed PostgreSQL database models and built RESTful APIs using Django and Django REST Framework.',
      'Implemented JWT authentication, email verification, password reset flows, and Google OAuth login.',
      'Integrated Razorpay payment checkout and server-side signature verification for order confirmation.',
      'Configured Cloudinary image uploads and deployed backend via Gunicorn on AWS EC2 with frontend deployed on Vercel.',
    ],
    techStack: [
      { group: 'Backend & Auth', items: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'JWT', 'Google OAuth'] },
      { group: 'Frontend', items: ['React', 'Redux Toolkit', 'Vercel'] },
      { group: 'Payments, Media & Cloud', items: ['Razorpay', 'Cloudinary', 'Gunicorn', 'AWS EC2'] },
    ],
    architectureSections: [
      {
        id: 'vperfume-arch',
        title: 'Full-Stack E-Commerce & Payment Verification Architecture',
        summary:
          'Vercel-hosted React SPA communicates over HTTPS with Django REST Framework running behind Gunicorn on AWS EC2, persisting relational data in PostgreSQL, media in Cloudinary, and payments via Razorpay verification.',
        diagramKey: 'vperfume-system',
      },
    ],
    deepDiveSections: [
      {
        heading: 'Authentication & Security Flows',
        points: [
          'Supports email/password registration with email verification, password reset tokens, Google OAuth sign-in, and JWT-authenticated protected routes.',
          'Separates customer storefront capabilities from administrative endpoints via role-based permission checks.',
        ],
      },
      {
        heading: 'Order Workflow & Razorpay Integration',
        points: [
          'Cart and wishlist items flow into order creation where the backend calculates authoritative totals, initiates a Razorpay order, and verifies payment signatures on completion before updating order status.',
          'Admin panels manage product catalogue CRUD, user accounts, and order fulfillment status transitions.',
        ],
      },
      {
        heading: 'Database Structure & Deployment',
        points: [
          'PostgreSQL relational schema organizes users, products, categories, reviews, carts, wishlists, orders, order items, and payment records.',
          'Product imagery is hosted on Cloudinary CDN while Django runs under Gunicorn on AWS EC2 serving the Vercel-hosted React frontend.',
        ],
      },
    ],
    challengesAndSolutions: [
      {
        challenge: 'Ensuring order payment state cannot be spoofed from client-side checkout callbacks.',
        solution:
          'Implemented server-side Razorpay signature verification in Django REST Framework before marking orders paid.',
      },
      {
        challenge: 'Keeping product media delivery fast without storing uploads directly on ephemeral EC2 disk.',
        solution:
          'Offloaded product asset storage and delivery to Cloudinary with optimized URLs stored in PostgreSQL.',
      },
    ],
    screenshotNotice:
      'Project UI screenshots are not stored in this repository. The architecture diagram above details the full-stack request, payment, and deployment pipeline.',
    learningOutcomes: [
      'Mastered end-to-end REST API integration between React/Redux Toolkit and Django REST Framework.',
      'Implemented secure online payment verification with Razorpay alongside OAuth and JWT authentication.',
      'Gained practical experience deploying split frontend/backend cloud stacks across Vercel, AWS EC2, Gunicorn, and PostgreSQL.',
    ],
    relatedSlugs: ['trackflow-ai', 'forme'],
  },
};
