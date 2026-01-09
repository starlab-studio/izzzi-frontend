# IZZZI Frontend

[![Next.js](https://img.shields.io/badge/Next.js-15.5.4-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.18-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

> **Modern Frontend Application** built with Next.js 15, React 19, and TypeScript. A comprehensive platform for collecting real-time student feedback and managing educational content.

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Installation](#installation)
- [Configuration](#configuration)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Key Features](#key-features)
- [Deployment](#deployment)
- [Contributing](#contributing)

---

## Overview

IZZZI Frontend is a modern, responsive web application built with **Next.js 15** and **React 19**, designed to help educational institutions collect real-time feedback from students during classes. The platform enables teachers and administrators to improve their courses based on immediate student responses.

### **Key Features**

- **Real-time Feedback Collection**: Collect student feedback during live classes
- **Dashboard Analytics**: Comprehensive analytics and reporting for feedback data
- **Class & Subject Management**: Organize classes, subjects, and educational content
- **Quiz System**: Create and manage quizzes with automated grading
- **Subscription Management**: Flexible subscription plans with Stripe integration
- **Multi-tenant Support**: Organization-based access control
- **Real-time Notifications**: WebSocket-based notifications
- **Internationalization**: Multi-language support (French/English)

---

## Architecture

### **Project Structure**

```
src/
├── app/                          # Next.js App Router pages
│   ├── (dashboard)/              # Dashboard routes (protected)
│   │   ├── dashboard/            # Main dashboard
│   │   ├── classes/              # Class management
│   │   ├── quizzes/              # Quiz creation
│   │   └── profile/              # User profile
│   ├── (main)/                   # Public routes
│   │   ├── page.tsx              # Landing page
│   │   ├── subscription/         # Pricing page
│   │   ├── contact/              # Contact form
│   │   └── faq/                  # FAQ page
│   ├── (super-admin)/            # Super admin routes
│   ├── auth/                     # Authentication pages
│   ├── quiz/                     # Public quiz pages
│   └── api/                      # API routes (proxies)
├── components/                   # React components
│   ├── ui/                       # UI components (Radix UI)
│   ├── forms/                    # Form components
│   ├── modals/                   # Modal components
│   ├── layouts/                  # Layout components
│   ├── dashboard/                # Dashboard components
│   ├── classes/                   # Class components
│   ├── subscription/             # Subscription components
│   └── ...
├── hooks/                        # Custom React hooks
│   ├── auth/                     # Authentication hooks
│   ├── classes/                   # Class hooks
│   ├── quiz/                     # Quiz hooks
│   ├── subscription/             # Subscription hooks
│   └── ...
├── services/                     # API service layer
│   ├── auth.service.ts
│   ├── class.service.ts
│   ├── quiz.service.ts
│   └── ...
├── store/                        # State management (Zustand)
│   ├── auth.store.ts
│   ├── organization.store.ts
│   └── ...
├── types/                        # TypeScript types
├── utils/                        # Utility functions
├── constants/                     # Constants and config
├── lib/                          # Library configurations
│   ├── axios/                    # Axios configuration
│   ├── tanstack/                 # React Query setup
│   ├── stripe/                   # Stripe integration
│   └── ...
└── messages/                     # i18n translations
    ├── en.json
    └── fr.json
```

### **Architecture Patterns**

- **App Router**: Next.js 15 App Router with route groups
- **Server Components**: React Server Components for optimal performance
- **Client Components**: Interactive components with "use client"
- **API Routes**: Next.js API routes as proxies to backend
- **State Management**: Zustand for global state, React Query for server state
- **Form Management**: React Hook Form with Zod validation
- **Component Library**: Radix UI primitives with custom styling

---

## Features

### **Authentication & Authorization**

- Multi-provider authentication (Email/Password, Google OAuth2)
- Role-based access control (Admin, Learning Manager, Student)
- Organization-based multi-tenancy
- Invitation system for team members
- Password reset and email verification

### **Dashboard & Analytics**

- Real-time feedback dashboard
- Feedback summary and analytics
- Alert system for sensitive feedback
- Subject and class filtering
- Export functionality (PDF, CSV)

### **Class & Subject Management**

- Create and manage classes
- Subject organization within classes
- Archive and restore classes
- Class-based feedback collection
- QR code generation for feedback forms

### **Quiz System**

- Create quizzes with multiple question types
- Assign quizzes to subjects
- Public quiz links with access tokens
- QR code generation for quiz access
- Automated quiz reminders
- Quiz response tracking

### **Subscription & Billing**

- Pricing plans display (IZZZI, Super IZZZI)
- Dynamic pricing calculator
- Stripe Checkout integration
- Billing portal access
- Subscription management
- Trial period management

### **Real-time Features**

- WebSocket connections for live updates
- Real-time notifications
- Connection status indicator
- Live feedback updates

### **Notifications**

- In-app notification system
- Email notifications
- Notification preferences
- Mark as read functionality

### **File Management**

- File upload with presigned URLs
- Avatar upload
- Document export (PDF, CSV)

---

## Technology Stack

| Category             | Technology       | Version | Purpose                         |
| -------------------- | ---------------- | ------- | ------------------------------- |
| **Framework**        | Next.js          | 15.5.4  | React framework with App Router |
| **UI Library**       | React            | 19.1.0  | UI library                      |
| **Language**         | TypeScript       | 5.0     | Type safety                     |
| **Styling**          | Tailwind CSS     | 3.4.18  | Utility-first CSS               |
| **UI Components**    | Radix UI         | Latest  | Accessible component primitives |
| **State Management** | Zustand          | 5.0.8   | Global state management         |
| **Server State**     | TanStack Query   | 5.90.2  | Data fetching and caching       |
| **Forms**            | React Hook Form  | 7.65.0  | Form management                 |
| **Validation**       | Zod              | 4.1.12  | Schema validation               |
| **HTTP Client**      | Axios            | 1.12.2  | API requests                    |
| **WebSocket**        | Socket.io Client | 4.8.3   | Real-time communication         |
| **Payments**         | Stripe           | 8.6.0   | Payment processing              |
| **Analytics**        | PostHog          | 1.313.0 | Product analytics               |
| **i18n**             | next-intl        | 4.4.0   | Internationalization            |
| **Charts**           | Recharts         | 3.6.0   | Data visualization              |
| **PDF Generation**   | jsPDF            | 3.0.4   | PDF export                      |
| **Date Handling**    | date-fns         | 4.1.0   | Date utilities                  |
| **Notifications**    | react-hot-toast  | 2.6.0   | Toast notifications             |

---

## Installation

### **Prerequisites**

- **Node.js** >= 18.0.0
- **npm** >= 8.0.0 (or yarn, pnpm, bun)

### **Install Dependencies**

```bash
# Clone the repository
git clone https://github.com/your-org/izzzi-frontend

# Install dependencies
npm install
# or
yarn install
# or
pnpm install
```

### **Environment Variables**

Create a `.env.local` file at the project root:

```bash
# API Configuration
NEXT_PUBLIC_API_BASE_URL=https://api.smoothbill.fr/api
NEXT_PUBLIC_AI_API_BASE_URL=https://ai.smoothbill.fr/api/v1
NEXT_PUBLIC_API_TIMEOUT=30000

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

# Analytics
NEXT_PUBLIC_POSTHOG_KEY=phc_...
NEXT_PUBLIC_POSTHOG_HOST=https://app.posthog.com

# Environment
NODE_ENV=development
```

---

## Configuration

### **Next.js Configuration**

The project uses Next.js 15 with:

- **App Router**: Modern routing with route groups
- **Standalone Output**: Optimized for Docker deployment
- **Security Headers**: HSTS, X-Frame-Options, CSP, etc.
- **PostHog Proxy**: EU proxy for analytics
- **Internationalization**: next-intl plugin

### **Tailwind CSS**

Custom theme configuration in `tailwind.config.js`:

- Custom color palette (primary, secondary, tertiary)
- Custom fonts (Mochiy Pop One, Poppins, Pecita)
- Custom animations (hashtag floating animations)
- Responsive breakpoints

### **API Configuration**

Axios instance configured in `src/lib/axios/`:

- Base URL from environment variables
- Request/response interceptors
- Error handling
- Token refresh logic

---

## Available Scripts

### **Development**

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### **Code Quality**

```bash
# Run ESLint
npm run lint
```

### **Build & Deployment**

```bash
# Build with Turbopack (faster builds)
npm run build

# The build output is optimized for standalone deployment
```

---

## Project Structure

### **App Router Routes**

#### **Public Routes** `(main)`

- `/` - Landing page
- `/subscription` - Pricing plans
- `/contact` - Contact form
- `/faq` - FAQ page
- `/about` - About page
- `/legal-notice` - Legal notice

#### **Authentication Routes** `auth`

- `/auth/authenticate` - Sign in / Sign up
- `/auth/callback` - OAuth callback
- `/auth/accept-invitation` - Accept organization invitation
- `/auth/forgot-password` - Password recovery
- `/auth/reset-password` - Reset password

#### **Dashboard Routes** `(dashboard)`

- `/dashboard` - Main dashboard
- `/dashboard/admin` - Admin dashboard
- `/dashboard/admin/subscription` - Subscription management
- `/classes` - Class management
- `/classes/[classId]` - Class details
- `/quizzes/create` - Create quiz
- `/profile` - User profile

#### **Super Admin Routes** `(super-admin)`

- `/super-admin` - Super admin dashboard
- `/super-admin/organizations` - Organization management
- `/super-admin/subscriptions` - Subscription management
- `/super-admin/plans` - Plan management
- `/super-admin/contacts` - Contact management

#### **Public Quiz Routes**

- `/quiz/[token]` - Public quiz access

### **Components Organization**

```
components/
├── ui/              # Base UI components (Button, Card, Dialog, etc.)
├── forms/            # Form components with validation
├── modals/           # Modal dialogs
├── layouts/          # Layout components (Sidebar, Header, etc.)
├── dashboard/        # Dashboard-specific components
├── classes/          # Class management components
├── quiz/             # Quiz components
├── subscription/     # Subscription components
└── ...
```

### **Hooks Organization**

Custom hooks organized by feature:

- `hooks/auth/` - Authentication hooks
- `hooks/classes/` - Class management hooks
- `hooks/quiz/` - Quiz hooks
- `hooks/subscription/` - Subscription hooks
- `hooks/feedback/` - Feedback hooks
- `hooks/organization/` - Organization hooks

---

## Key Features

### **Real-time Feedback Collection**

- Collect feedback during live classes
- QR code generation for easy access
- Multiple feedback moments per subject
- Automated reminders
- Real-time feedback updates

### **Dashboard Analytics**

- Feedback summary with AI-generated insights
- Alert system for sensitive feedback
- Subject and class filtering
- Export to PDF/CSV
- Charts and visualizations

### **Quiz Management**

- Create quizzes with various question types
- Assign quizzes to subjects
- Public quiz links with tokens
- QR code generation
- Response tracking and analytics

### **Subscription Management**

- View pricing plans
- Dynamic pricing calculator
- Stripe Checkout integration
- Billing portal access
- Subscription lifecycle management

### **Multi-tenant Architecture**

- Organization-based access control
- Role-based permissions (Admin, Learning Manager)
- Invitation system
- Organization switching

---

## Deployment

### **Docker Deployment**

The application is containerized and deployed via Docker Swarm:

```bash
# Build Docker image
docker build -t izzzi-frontend:latest .

# Run container
docker run -p 3000:3000 izzzi-frontend:latest
```

### **Environment Variables for Production**

Ensure all required environment variables are set:

- `NEXT_PUBLIC_API_BASE_URL`
- `NEXT_PUBLIC_AI_API_BASE_URL`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_POSTHOG_KEY`
- `NEXT_PUBLIC_POSTHOG_HOST`

### **Deployment Process**

The frontend is deployed as part of the IZZZI stack using Ansible. See the [Infrastructure documentation](../izzzi-iac/README.md) for deployment details.

**Deployment Commands:**

```bash
# Deploy with specific image tag
make ansible-deploy-dev-tag TAG=v1.2.3

# Or deploy latest
make ansible-deploy-dev
```

### **Build Optimization**

- **Standalone Output**: Optimized for Docker deployment
- **Turbopack**: Faster builds during development
- **Code Splitting**: Automatic code splitting by Next.js
- **Image Optimization**: Next.js Image component
- **Font Optimization**: next/font for optimized fonts

---

## Development Guidelines

### **Code Style**

- **TypeScript**: Strict mode enabled
- **ESLint**: Next.js ESLint configuration
- **Prettier**: Code formatting (if configured)
- **Conventions**:
  - Use functional components with hooks
  - Prefer Server Components when possible
  - Use "use client" only when necessary

### **Component Guidelines**

- Use Radix UI primitives for accessibility
- Style with Tailwind CSS
- Validate forms with Zod schemas
- Use React Query for server state
- Use Zustand for global client state

### **API Integration**

- All API calls go through service layer (`src/services/`)
- Use React Query hooks for data fetching
- Handle errors consistently
- Implement loading and error states

### **State Management**

- **Server State**: TanStack Query (React Query)
- **Global Client State**: Zustand stores
- **Form State**: React Hook Form
- **URL State**: Next.js router and search params

---

## Contributing

### **Contribution Workflow**

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### **Code Standards**

- **TypeScript**: Strict typing required
- **ESLint**: Must pass linting
- **Components**: Follow existing patterns
- **Tests**: Add tests for new features (if applicable)

### **Conventions**

- **Commits**: Conventional commits format
- **Branches**: `feature/`, `bugfix/`, `hotfix/`
- **Components**: PascalCase for component names
- **Hooks**: camelCase starting with "use"
- **Files**: kebab-case for file names

---

## Documentation

### **API Integration**

The frontend communicates with:

- **Backend API**: `https://api.smoothbill.fr/api`
- **AI API**: `https://ai.smoothbill.fr/api/v1`

### **External Services**

- **Stripe**: Payment processing
- **PostHog**: Product analytics
- **Socket.io**: Real-time communication

### **Related Documentation**

- [Backend API Documentation](../izzzi-backend/README.md)
- [Infrastructure Documentation](../izzzi-iac/README.md)

---

## License

This project is licensed under the MIT License. See the [LICENSE](./LICENSE) file for more details.

---

## Support

For any questions or issues:

- **Email**: support@izzzi.com
- **Issues**: [GitHub Issues](https://github.com/your-org/izzzi-frontend/issues)
- **Documentation**: [Project Wiki](https://github.com/your-org/izzzi-frontend/wiki)

---

## Team

- **Development**: Developed and maintained by the IZZZI Team
- **Architecture**: Next.js App Router, React Server Components
- **Technologies**: Next.js, React, TypeScript, Tailwind CSS

---

<div align="center">

**Built with ❤️ by the IZZZI Team**

[![Next.js](https://img.shields.io/badge/Next.js-15.5.4-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

</div>
