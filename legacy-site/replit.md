# Innate Bookkeeping Website

## Overview

This is a professional website for Innate Bookkeeping, a UK-based AAT licensed bookkeeping practice. The application is a full-stack web application built with React on the frontend and Express on the backend, featuring a marketing site with blog functionality. The business provides bookkeeping services, VAT returns, and Xero training for small and medium-sized businesses.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18+** with TypeScript for type safety and developer experience
- **Vite** as the build tool and development server for fast hot module replacement
- **Wouter** for client-side routing (lightweight alternative to React Router)

**UI Component Strategy**
- **shadcn/ui** component library built on Radix UI primitives for accessible, unstyled components
- **Tailwind CSS** for utility-first styling with a custom design system
- Components follow the "New York" style variant from shadcn/ui
- Custom theme system with CSS variables for colors, supporting both light and dark modes

**Design System**
- Typography uses Inter for headers/UI and Source Serif 4 for body text (Google Fonts)
- Spacing system based on Tailwind's 8-point grid (2, 4, 6, 8, 12, 16, 20, 24, 32)
- Responsive breakpoints: mobile-first approach with md (768px) and lg (1024px+) breakpoints
- Professional SaaS-inspired aesthetic balancing trust and modernity

**State Management**
- **TanStack Query (React Query)** for server state management and data fetching
- Local component state with React hooks for UI state
- Custom query client configuration with disabled refetching for stable data

**Page Structure**
- Home page with hero, services, about, testimonials, FAQ, and CTA sections
- Blog listing page with category filtering
- Individual blog post pages with rich content display
- 404 not found page

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript for the API server
- Custom middleware for request logging with response time tracking
- JSON body parsing with raw body preservation for webhook support

**Development & Production**
- Vite middleware integration for development with HMR
- Static file serving for production builds
- Custom error overlay for development (Replit-specific)
- Separate development and production modes with environment-based configuration

**API Design**
- RESTful API pattern with `/api` prefix for all application routes
- Storage interface pattern for data access abstraction
- Placeholder route registration system ready for endpoint implementation

**Module System**
- ESM (ES Modules) throughout the application
- Path aliases configured for clean imports (@, @shared, @assets)
- Shared schema definitions between client and server

### Data Storage Solutions

**Database**
- **PostgreSQL** as the primary database (via Neon serverless driver)
- **Drizzle ORM** for type-safe database queries and schema management
- Schema-first approach with TypeScript inference

**Data Models**
- **Users table**: Basic authentication with username/password, UUID primary keys
- **Blog posts table**: Complete blog system with title, slug, excerpt, content, category, author, read time, published date, and featured images
- Zod validation schemas generated from Drizzle schemas for runtime type safety

**Current Implementation**
- In-memory storage implementation (MemStorage class) for development/testing
- Interface-based design (IStorage) allowing easy swap to database implementation
- CRUD operations defined: getUser, getUserByUsername, createUser

**Migration Strategy**
- Drizzle Kit configured for schema migrations
- Migration files stored in `/migrations` directory
- Database push command available via npm scripts

### External Dependencies

**UI & Styling**
- **Radix UI** component primitives (accordion, dialog, dropdown, popover, tabs, toast, etc.)
- **Tailwind CSS** with PostCSS and Autoprefixer
- **class-variance-authority** for component variant management
- **clsx** and **tailwind-merge** for conditional class composition
- **Lucide React** for icons
- **embla-carousel-react** for carousel/slider functionality

**Forms & Validation**
- **react-hook-form** for form state management
- **@hookform/resolvers** for validation resolver integration
- **zod** for schema validation
- **drizzle-zod** for automatic Zod schema generation from database schemas

**Database & ORM**
- **@neondatabase/serverless** for PostgreSQL connection
- **drizzle-orm** for database operations
- **drizzle-kit** for migrations and schema management

**Utilities**
- **date-fns** for date manipulation and formatting
- **nanoid** for unique ID generation
- **cmdk** for command menu functionality

**Development Tools**
- **tsx** for TypeScript execution in development
- **esbuild** for production server bundling
- **@replit/vite-plugin-runtime-error-modal** for development error overlays
- **@replit/vite-plugin-cartographer** and **@replit/vite-plugin-dev-banner** for Replit-specific development features

**Assets & Content**
- Google Fonts (Inter, Source Serif 4, Architects Daughter, DM Sans, Fira Code, Geist Mono)
- Static images stored in `attached_assets` directory
- Generated lifestyle images for blog posts and marketing sections

**Third-Party Services**
- **Calendly** integration for consultation booking (external link)
- Social media presence on Facebook and Instagram
- **Notion CMS**: Blog content management system integrated via Replit Connector
  - Allows independent blog post management without coding
  - Blog posts pulled from Notion database and displayed on website
  - See NOTION_SETUP.md for complete setup instructions
- **Gmail SMTP**: Email delivery for contact form submissions
  - Uses nodemailer with Gmail service
  - Credentials stored as environment secrets (GMAIL_USER, GMAIL_APP_PASSWORD)
  - Sends formatted HTML emails with customer enquiries to business inbox

**Email & Communication**
- **nodemailer** for sending transactional emails
- Contact form submissions delivered directly to business email
- No third-party email service required (uses Gmail SMTP)

## Recent Changes (November 14, 2025)

### Contact Form Email Integration
- Implemented direct email delivery for contact form submissions
- Contact forms now send enquiries directly to contact@innatebookkeeping.com via Gmail SMTP
- Added proper validation with Zod schemas
- Implemented success/error toast notifications for user feedback
- Added loading states during form submission
- Email template includes all form data with professional HTML formatting
- No external email service subscription required - uses Gmail with app password

### Design Updates
- Updated Hero section to use brand color scheme (sage green, cream, gold)
- Replaced hardcoded colors with design system tokens (primary, secondary, accent, etc.)
- Ensured consistent brand colors across all components

### Previous Changes (October 30, 2025)

#### Notion CMS Integration
- Integrated Notion as a headless CMS for blog content management
- Created API endpoints: `/api/blog-posts` and `/api/blog-posts/:slug`
- Updated Blog page to fetch posts from Notion in real-time
- User can now add/edit blog posts in Notion without coding
- Backend handles Notion authentication via Replit Connector
- Blog automatically displays all published posts from Notion database