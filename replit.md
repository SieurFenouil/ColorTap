# replit.md

## Overview

This is a full-stack web application built with React, Express, and PostgreSQL. The project follows a monorepo structure with separate client and server directories, using modern tools like Vite for frontend bundling, Drizzle ORM for database management, and shadcn/ui for UI components. The application currently features a simple color-tap interactive game as its main functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Bundler**: Vite with custom configuration
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query (React Query) for server state
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **Build Tool**: ESBuild for production builds

### Backend Architecture
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database ORM**: Drizzle ORM with PostgreSQL
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Session Management**: PostgreSQL-backed sessions with connect-pg-simple
- **Development**: tsx for TypeScript execution in development

### Project Structure
```
├── client/          # Frontend React application
├── server/          # Backend Express application
├── shared/          # Shared types and schemas
├── migrations/      # Database migration files
└── dist/           # Production build output
```

## Key Components

### Database Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Centralized in `shared/schema.ts` with Zod validation
- **Tables**: Users table with UUID primary keys, unique usernames, and password fields
- **Migrations**: Managed through `drizzle.config.ts` with output to `./migrations`

### API Layer
- **Structure**: RESTful API with `/api` prefix
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development
- **Error Handling**: Centralized error middleware with structured JSON responses
- **Logging**: Request/response logging with duration tracking

### Frontend Components
- **UI System**: Comprehensive component library based on shadcn/ui
- **Forms**: React Hook Form with Zod resolvers for validation
- **Notifications**: Toast system for user feedback
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints

### Authentication System
- **User Model**: Username/password based authentication
- **Storage**: Database-backed user storage with unique constraints
- **Session Management**: PostgreSQL sessions for persistence

## Data Flow

1. **Client Requests**: React components make API calls using TanStack Query
2. **API Processing**: Express routes handle requests through the storage interface
3. **Database Operations**: Drizzle ORM translates operations to PostgreSQL queries
4. **Response Handling**: Structured JSON responses with error handling
5. **State Management**: TanStack Query manages client-side caching and synchronization

## External Dependencies

### Production Dependencies
- **Database**: Neon Database (serverless PostgreSQL)
- **UI Components**: Radix UI primitives for accessibility
- **Validation**: Zod for runtime type checking
- **Date Handling**: date-fns for date utilities
- **Carousel**: Embla Carousel for component interactions

### Development Dependencies
- **Build Tools**: Vite, ESBuild, TypeScript
- **Styling**: Tailwind CSS, PostCSS, Autoprefixer
- **Development**: tsx for TypeScript execution
- **Replit Integration**: Custom plugins for development environment

## Deployment Strategy

### Development Environment
- **Frontend**: Vite dev server with HMR
- **Backend**: tsx with nodemon-like functionality
- **Database**: Environment variable `DATABASE_URL` for connection
- **Build Process**: Separate client and server build processes

### Production Build
- **Frontend**: Vite builds to `dist/public`
- **Backend**: ESBuild bundles server to `dist/index.js`
- **Database**: Drizzle migrations applied via `db:push` script
- **Serving**: Express serves static frontend files

### Environment Configuration
- **Database**: PostgreSQL connection via `DATABASE_URL`
- **Development**: `NODE_ENV=development` for dev features
- **Production**: `NODE_ENV=production` for optimized builds

### Key Architectural Decisions

1. **Monorepo Structure**: Chosen for shared types and simplified development workflow
2. **Drizzle ORM**: Selected for type-safe database operations and PostgreSQL compatibility
3. **TanStack Query**: Implements robust client-side state management with caching
4. **shadcn/ui**: Provides consistent, accessible UI components with Tailwind integration
5. **Neon Database**: Serverless PostgreSQL for scalable, managed database hosting
6. **Express + Vite**: Combines backend API flexibility with modern frontend tooling