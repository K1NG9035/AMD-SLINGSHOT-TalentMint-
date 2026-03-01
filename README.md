# TalentMint - College Placement Management System

## Table of Contents
1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Technology Stack](#technology-stack)
4. [Directory Structure](#directory-structure)
5. [Frontend Components](#frontend-components)
6. [Backend Architecture](#backend-architecture)
7. [State Management](#state-management)
8. [API Endpoints](#api-endpoints)
9. [Authentication & Authorization](#authentication--authorization)
10. [Payment Integration](#payment-integration)
11. [AI Integration](#ai-integration)
12. [Styling System](#styling-system)
13. [Installation & Setup](#installation--setup)
14. [Development Workflow](#development-workflow)
15. [Key Features](#key-features)

---

## Project Overview

**TalentMint** is a comprehensive college placement management platform that facilitates seamless interaction between three user roles: Students, Colleges, and Companies. The platform leverages modern web technologies and AI-powered insights to optimize the placement process.

### Core Purpose
- Enable students to track their placement journey with real-time metrics
- Provide colleges with AI-driven analytics for placement optimization
- Connect companies with qualified talent pools
- Manage premium features through Razorpay payment integration
- Generate intelligent gap analysis using Gemini API

### Current Version
- Frontend: React 18+ with Vite
- Backend: Express.js
- Database: Planned (currently using mock data)
- Deployment: Local development

---

## Architecture

### High-Level Architecture
```
┌─────────────────────────────────────────────────────────────┐
│                      React Frontend                         │
│  (Vite Dev Server @ localhost:5173)                        │
└─────────────────┬───────────────────────────────────────────┘
                  │
                  │ Axios HTTP Client
                  │ (VITE_API_URL env var)
                  ▼
┌─────────────────────────────────────────────────────────────┐
│                    Express Backend                          │
│         (Node.js Server @ localhost:5000)                  │
│                                                             │
│  ├── Auth Routes (/api/auth)                              │
│  ├── Payment Routes (/api/payments)                       │
│  ├── College Routes (/api/college)                        │
│  ├── Student Routes (/api/student)                        │
│  └── AI Routes (/api/college/ai-insights)                │
└─────────────────┬───────────────────────────────────────────┘
                  │
                  │ External Services
                  │
        ┌─────────┼──────────┐
        ▼         ▼          ▼
    Razorpay  Gemini API  localStorage
```

### Frontend Architecture Pattern

**Nested Routing with Layouts:**
- React Router v6 with `<Outlet />` pattern for nested routes
- Protected routes using role-based access control
- Persistent sidebar layout for authenticated users

**Component Hierarchy:**
```
App.jsx (Router Setup)
├── Public Routes
│   ├── /login (Login)
│   └── /register (Register)
├── Protected Student Routes
│   └── /student (StudentDashboard)
├── Protected College Routes
│   └── /college (CollegeLayout)
│       ├── / (CollegeOverview)
│       ├── /students (CollegeStudents)
│       ├── /shortlists (CollegeShortlists)
│       └── /companies (CollegeCompanies)
├── Protected Company Routes
│   └── /company (CompanyShortlist)
└── Error Routes
    └── /unauthorized (Unauthorized)
```

---

## Technology Stack

### Frontend

**Core Framework:**
- **React 18.2+** - UI library with hooks for state management
- **Vite 5+** - Lightning-fast build tool with HMR (Hot Module Replacement)
- **React Router v6** - Client-side routing with nested route support

**Styling:**
- **Tailwind CSS v3** - Utility-first CSS framework
  - Configuration: `tailwind.config.js` with custom orange/brown theme
  - PostCSS: `postcss.config.js` for CSS processing
  - Custom colors: Orange (#ea580c, #f97316), Brown (#92400e)

**UI & Icons:**
- **Lucide React** - Modern SVG icon library
  - Icons used: Users, TrendingUp, Building2, AlertCircle, Crown, Loader, CheckCircle2, X, Sparkles, ArrowRight, MessageSquare, Send

**Data Visualization:**
- **Recharts** - React charting library
  - Components: ResponsiveContainer, PieChart, Pie, Cell, Legend, Tooltip
  - Used for Token Score Distribution donut chart with 4 segments

**HTTP Client:**
- **Axios** - Promise-based HTTP client
  - Base URL: `import.meta.env.VITE_API_URL || 'http://localhost:5000/api'`
  - Default timeout: Not explicitly set (uses Axios defaults)
  - Error handling: Centralized error messages

**State Management:**
- **Zustand** - Lightweight state management
  - Store: `useAuthStore` in `store/useAuthStore.js`
  - Manages: user data, authentication tokens, logout functionality
  - Storage: localStorage for persistence across browser sessions

**Payment Processing:**
- **Razorpay** - Premium payment gateway
  - Script: `<script src="https://checkout.js.razorpay.com/v1/checkout.js"></script>` in `index.html`
  - Key ID: `import.meta.env.VITE_RAZORPAY_KEY_ID`
  - Default amount: ₹5000 (500000 paise)
  - Currency: INR

**External APIs:**
- **Gemini API** - AI-powered insights generation
  - Endpoint: `/api/college/ai-insights`
  - Purpose: Gap analysis between student skills and company requirements

### Backend

**Runtime & Framework:**
- **Node.js** - JavaScript runtime
- **Express.js** - Minimalist web framework
  - Port: 5000 (configurable via .env)
  - Middleware: CORS, helmet, morgan logging

**Middleware Stack:**
- **CORS** (`cors` package) - Cross-origin resource sharing
  - Allows frontend at localhost:5173 to communicate with backend
- **Helmet** - Security HTTP headers
- **Morgan** - HTTP request logger
- **Body Parser** - JSON request body parsing (built into Express)

**Environment Management:**
- **dotenv** - Environment variable loader
  - Files: `.env`, `.env.local` (not committed)

**Additional Dependencies:**
- Likely: `jsonwebtoken` for JWT-based authentication
- Likely: `bcryptjs` for password hashing
- Likely: Razorpay SDK for payment verification

### Development Tools

- **npm** - Package manager
- **Vite** - Development server with fast HMR
- **PostCSS** - CSS transformation tool
- **Tailwind CSS** - Included in PostCSS pipeline

---

## Directory Structure

```
talentmint/
├── index.html                          # Vite entry point (root HTML)
├── main.jsx                            # Root React component
├── package.json                        # Root workspace config
├── vite.config.js                      # Vite build configuration
├── tailwind.config.js                  # Tailwind CSS configuration
├── postcss.config.js                   # PostCSS configuration
│
├── frontend/                           # Client-side application
│   ├── index.html                      # HTML template (compiled)
│   ├── main.jsx                        # Frontend app entry point
│   ├── App.jsx                         # Router & route definitions
│   ├── index.css                       # Global styles
│   ├── package.json                    # Frontend dependencies
│   ├── vite.config.js                  # Frontend-specific Vite config
│   ├── tailwind.config.js              # Frontend Tailwind config
│   ├── postcss.config.js               # Frontend PostCSS config
│   │
│   ├── api/                            # HTTP client setup
│   │   └── axios.js                    # Axios instance with baseURL
│   │
│   ├── components/                     # React components
│   │   ├── Login.jsx                   # Authentication component
│   │   │   ├── Role selection (STUDENT/COLLEGE/COMPANY)
│   │   │   ├── Test credentials display
│   │   │   ├── Form validation
│   │   │   └── Role-based route navigation
│   │   │
│   │   ├── Register.jsx                # User registration form
│   │   │
│   │   ├── ProtectedRoute.jsx          # HOC for role-based access
│   │   │   ├── Checks allowedRoles prop
│   │   │   ├── Validates user.role against allowed roles
│   │   │   └── Redirects to /unauthorized on failure
│   │   │
│   │   ├── Unauthorized.jsx            # 401 error page
│   │   │
│   │   ├── StudentDashboard.jsx        # Student main dashboard
│   │   │   ├── State: showAiChat, leetCodeUsername
│   │   │   ├── KPI Cards (3 columns):
│   │   │   │   ├── Avg Token Score (TrendingUp icon)
│   │   │   │   ├── Companies Visited (Building2 icon)
│   │   │   │   └── Job Offers (Users icon)
│   │   │   ├── Quick Actions section
│   │   │   ├── LeetCode Sync Card (between Token Score and Quick Add)
│   │   │   ├── AI Advisor FAB (Floating Action Button)
│   │   │   │   └── Position: bottom-6 right-6
│   │   │   │   └── Gradient: orange to yellow
│   │   │   │   └── Icon: MessageSquare (Lucide)
│   │   │   ├── AI Chat Modal (slide-over panel)
│   │   │   │   ├── Header with title
│   │   │   │   ├── Scrollable message area
│   │   │   │   ├── Input field with Send button
│   │   │   │   └── Close button
│   │   │   ├── Hero Banner (gradient orange)
│   │   │   └── Premium upgrade handling
│   │   │
│   │   ├── CollegePlacementDashboard.jsx  # Legacy component (deprecated)
│   │   │   └── Being replaced by CollegeLayout + CollegeOverview
│   │   │
│   │   ├── CollegeLayout.jsx           # College routes wrapper
│   │   │   ├── Persistent sidebar navigation
│   │   │   ├── NavLink components:
│   │   │   │   ├── Overview (/college)
│   │   │   │   ├── Students (/college/students)
│   │   │   │   ├── Shortlists (/college/shortlists)
│   │   │   │   └── Companies (/college/companies)
│   │   │   ├── Active link styling (bg-orange-700)
│   │   │   ├── Logout & Sign In buttons (footer)
│   │   │   └── <Outlet /> for nested route rendering
│   │   │
│   │   ├── CollegeOverview.jsx         # College main dashboard
│   │   │   ├── State Management:
│   │   │   │   ├── dashboardData (API response)
│   │   │   │   ├── loading, error (data fetching)
│   │   │   │   ├── isPremium (subscription status)
│   │   │   │   ├── isProcessingPayment (Razorpay flow)
│   │   │   │   ├── isAiLoading (AI insights generation)
│   │   │   │   └── aiInsights (AI response data)
│   │   │   ├── Premium Banner (gradient orange-800 to orange-600)
│   │   │   ├── KPI Cards Grid (3 columns):
│   │   │   │   ├── Total Students
│   │   │   │   ├── Avg Token Score
│   │   │   │   └── Companies Active
│   │   │   ├── Top Performers List (ranked 1-5)
│   │   │   ├── Token Score Distribution Donut Chart
│   │   │   │   ├── Data: [80-100, 60-79, 40-59, <40]
│   │   │   │   ├── Dimensions: innerRadius=80, outerRadius=120
│   │   │   │   ├── paddingAngle=5, colors in orange gradient
│   │   │   │   └── Legend at bottom with height=36
│   │   │   ├── Action Buttons (3 columns):
│   │   │   │   ├── Generate Shortlist (orange bg)
│   │   │   │   ├── AI Gap Analysis (border, with spinner when loading)
│   │   │   │   └── Upgrade to Premium (yellow gradient, disabled if premium)
│   │   │   ├── handlePremiumUpgrade() async function
│   │   │   │   ├── Step 1: Create order via /api/payments/create-order
│   │   │   │   ├── Step 2: Initialize Razorpay with order_id
│   │   │   │   ├── Step 3: Verify payment via /api/payments/verify-payment
│   │   │   │   └── Error handling with payment.failed listener
│   │   │   ├── handleGenerateInsights() async function
│   │   │   │   ├── Makes POST to /api/college/ai-insights
│   │   │   │   ├── Sets isAiLoading state
│   │   │   │   ├── Stores response in aiInsights state
│   │   │   │   └── Shows success/error toast
│   │   │   ├── AI Insights Modal
│   │   │   │   ├── Fixed overlay (inset-0, z-50)
│   │   │   │   ├── Header: Sparkles icon + title
│   │   │   │   ├── Close button (X icon, top-right)
│   │   │   │   ├── Content sections:
│   │   │   │   │   ├── Key Findings (blue highlight)
│   │   │   │   │   ├── Recommendations (numbered list)
│   │   │   │   │   └── Gap Areas (red cards grid)
│   │   │   │   ├── Footer: Close button
│   │   │   │   └── Max height: 80vh with overflow-y-auto
│   │   │   └── Toast Notifications (bottom-right)
│   │   │
│   │   ├── CollegeStudents.jsx         # Student data table
│   │   │   ├── 8 mock student records with:
│   │   │   │   ├── Student Name
│   │   │   │   ├── ID (anonymized)
│   │   │   │   ├── Branch (CSE, ECE, MECH)
│   │   │   │   ├── GPA (3.7-3.9)
│   │   │   │   ├── Token Score (750-950)
│   │   │   │   └── Status (Active/Inactive)
│   │   │   ├── Search functionality (top-right, Search icon)
│   │   │   ├── filteredStudents computed from search term
│   │   │   ├── Status badge coloring (green/gray)
│   │   │   ├── Hover effects on rows
│   │   │   └── Table layout: Full-width responsive
│   │   │
│   │   ├── CollegeShortlists.jsx       # Shortlist cards grid
│   │   │   ├── 6 mock shortlist records with:
│   │   │   │   ├── Company name
│   │   │   │   ├── Date generated
│   │   │   │   ├── Criteria pills (orange-themed)
│   │   │   │   └── "View X Selected Candidates" button
│   │   │   ├── Responsive grid:
│   │   │   │   ├── 1 col on mobile
│   │   │   │   ├── 2 cols on tablet
│   │   │   │   ├── 3 cols on desktop
│   │   │   ├── Card design: White bg, shadow, hover effect
│   │   │   ├── ArrowRight icon on button
│   │   │   └── formatDate utility function
│   │   │
│   │   ├── CollegeCompanies.jsx        # Companies list view
│   │   │   ├── 8 mock company records with:
│   │   │   │   ├── Company name
│   │   │   │   ├── Logo placeholder (emoji)
│   │   │   │   ├── Active roles count
│   │   │   │   └── Match Score (82-94%)
│   │   │   ├── List layout (vertical stack)
│   │   │   ├── Match Score color coding:
│   │   │   │   ├── Green: ≥90%
│   │   │   │   ├── Blue: ≥80%
│   │   │   │   └── Orange: <80%
│   │   │   ├── Summary box with Building2 icon
│   │   │   └── Card design: White bg, shadow, hover effect
│   │   │
│   │   └── CompanyShortlist.jsx        # Company dashboard
│   │       └── Placeholder for company role features
│   │
│   └── store/                          # State management
│       └── useAuthStore.js             # Zustand auth store
│           ├── State:
│           │   ├── user (auth info)
│           │   ├── token (JWT)
│           │   └── isAuthenticated
│           ├── Actions:
│           │   ├── setUser()
│           │   ├── setToken()
│           │   ├── login() - POST /api/auth/login
│           │   ├── register() - POST /api/auth/register
│           │   ├── logout()
│           │   └── hydrate() - Load from localStorage on app init
│           └── Persistence: localStorage key 'auth'
│
├── backend/                            # Server-side application
│   ├── index.js                        # Express server entry point
│   │   ├── Port: 5000
│   │   ├── Middleware:
│   │   │   ├── CORS (allow localhost:5173)
│   │   │   ├── Helmet (security headers)
│   │   │   ├── Morgan (request logging)
│   │   │   └── express.json()
│   │   ├── Routes:
│   │   │   ├── /api/auth (authRoutes)
│   │   │   ├── /api/payments (paymentRoutes)
│   │   │   ├── /api/college (college-specific)
│   │   │   └── /api/student (student-specific)
│   │   └── Error handling middleware
│   │
│   ├── package.json                    # Backend dependencies
│   │   ├── express
│   │   ├── cors
│   │   ├── helmet
│   │   ├── morgan
│   │   ├── dotenv
│   │   ├── jsonwebtoken (JWT)
│   │   ├── bcryptjs (password hashing)
│   │   ├── razorpay (payment SDK)
│   │   └── axios (HTTP calls, for Gemini)
│   │
│   ├── routes/                         # API route handlers
│   │   ├── authRoutes.js               # Authentication endpoints
│   │   │   ├── POST /api/auth/login
│   │   │   │   ├── Body: { email, password, role }
│   │   │   │   ├── Returns: { token, user }
│   │   │   │   └── Mock users: student@, college@, company@
│   │   │   └── POST /api/auth/register
│   │   │       ├── Body: { email, password, role, name }
│   │   │       ├── Hash password with bcryptjs
│   │   │       └── Generate JWT token
│   │   │
│   │   └── paymentRoutes.js            # Payment endpoints
│   │       ├── POST /api/payments/create-order
│   │       │   ├── Body: { amount, collegeName, collegeEmail }
│   │       │   ├── Creates Razorpay order via SDK
│   │       │   └── Returns: { orderId }
│   │       │
│   │       └── POST /api/payments/verify-payment
│   │           ├── Body: { razorpay_order_id, razorpay_payment_id, razorpay_signature }
│   │           ├── Verifies signature using Razorpay SDK
│   │           └── Returns: { success: true/false }
│   │
│   └── .env                            # Environment variables (not committed)
│       ├── PORT=5000
│       ├── RAZORPAY_KEY_ID=xxx
│       ├── RAZORPAY_KEY_SECRET=xxx
│       ├── JWT_SECRET=xxx
│       ├── GEMINI_API_KEY=xxx
│       └── NODE_ENV=development
│
└── .gitignore                          # Git ignore rules
```

---

## Frontend Components

### Authentication Flow

#### Login.jsx
**Purpose:** User authentication and role selection  
**Props:** None  
**State:**
- `selectedRole` - STUDENT | COLLEGE | COMPANY
- `formData` - { email, password }
- `error` - Error message string

**Key Features:**
- Role selection buttons with icons
- Test credentials display for each role
- Form validation (email format, password length)
- Integration with useAuthStore for user storage
- Auto-routing based on selected role:
  - STUDENT → /student
  - COLLEGE → /college
  - COMPANY → /company

**Test Credentials:**
```
STUDENT: student@talentmint.com / password123
COLLEGE: college@talentmint.com / password123
COMPANY: company@talentmint.com / password123
```

---

### Student Dashboard

#### StudentDashboard.jsx
**Purpose:** Main dashboard for student role  
**Props:** None  
**State:**
- `showAiChat` - Boolean for chat modal visibility
- `leetCodeUsername` - String for LeetCode sync feature
- Message state for AI chat

**Layout Structure:**
1. **Hero Banner** - Gradient orange background with title
2. **KPI Cards** (3 columns):
   - Avg Token Score (TrendingUp icon, green bg)
   - Companies Visited (Building2 icon, purple bg)
   - Job Offers (Users icon, blue bg)
3. **Quick Actions** - Buttons for common tasks
4. **LeetCode Sync Card** - Card with LeetCode logo and input field
5. **AI Advisor FAB** - Floating action button (fixed position)
   - Position: `bottom-6 right-6` with `z-50`
   - Gradient: `from-orange-500 to-orange-600`
   - Icon: MessageSquare (Lucide)
6. **AI Chat Modal** - Slide-over panel
   - Header with close button
   - Scrollable message history
   - Input field with Send button
   - Min-height for message area

**Styling Notes:**
- Uses Tailwind's color palette
- Responsive grid: `grid-cols-1 md:grid-cols-3`
- Cards with shadow and hover effects
- FAB uses `group-hover` for enhanced interactivity

---

### College Dashboard

#### CollegeLayout.jsx
**Purpose:** Layout wrapper for all college subroutes  
**Props:** None  
**State:** Uses useAuthStore for user info

**Structure:**
```
┌─────────────────────────────────────┐
│         CollegeLayout               │
├─────────┬───────────────────────────┤
│         │                           │
│ Sidebar │                           │
│         │      <Outlet />           │
│ (h      │      (Dynamic             │
│  full   │       Content)            │
│  flex   │                           │
│  flex   │                           │
│  -col)  │                           │
│         │                           │
└─────────┴───────────────────────────┘
```

**Sidebar Navigation:**
- NavLink to `/college` (Overview)
- NavLink to `/college/students` (Students)
- NavLink to `/college/shortlists` (Shortlists)
- NavLink to `/college/companies` (Companies)
- Active link style: `bg-orange-700 text-white`
- Footer: Logout & Sign In buttons (mt-auto)

**Key Implementation:**
- Uses React Router's Outlet for nested rendering
- Full-height layout with `h-screen w-screen`
- Flex layout: sidebar on left, content on right
- Persistent across all college subroutes

---

#### CollegeOverview.jsx
**Purpose:** Main college dashboard with analytics and premium features  
**Props:** None  
**State:**
- `dashboardData` - API response with metrics
- `loading` - Fetch status
- `error` - Error message
- `isPremium` - Subscription status
- `isProcessingPayment` - Razorpay flow status
- `isAiLoading` - AI insights generation status
- `aiInsights` - AI response data
- `toast` - Notification message

**Data Structures:**

*KPI Data from API:*
```javascript
{
  kpis: [
    { label: 'Total Students', value: 450, icon: 'Users' },
    { label: 'Avg Token Score', value: '745', icon: 'TrendingUp' },
    { label: 'Companies Active', value: 32, icon: 'Building2' }
  ]
}
```

*Top Performers:*
```javascript
{
  rank: 1-5,
  anonymizedId: 'STU001',
  branch: 'CSE',
  year: 3-4,
  totalScore: 950,
  bgColor: 'bg-blue-500' // rotated
}
```

*Token Score Distribution:*
```javascript
const distributionData = [
  { name: '80-100', value: 31, color: '#ea580c' },
  { name: '60-79', value: 89, color: '#f97316' },
  { name: '40-59', value: 98, color: '#fdba74' },
  { name: '<40', value: 30, color: '#ffedd5' }
]
```

**Key Functions:**

`handlePremiumUpgrade()` - Razorpay payment flow
```javascript
// Step 1: Backend creates order
POST /api/payments/create-order {
  amount: 500000, // paise (₹5000)
  collegeName, collegeEmail
}

// Step 2: Razorpay checkout opens
new window.Razorpay(options)

// Step 3: Backend verifies signature
POST /api/payments/verify-payment {
  razorpay_order_id,
  razorpay_payment_id,
  razorpay_signature
}
```

`handleGenerateInsights()` - AI insights generation
```javascript
// Makes POST request
POST /api/college/ai-insights {
  collegeId, collegeName
}

// Stores response in state
setAiInsights(response.data)

// Displays modal with results
```

**UI Sections:**

1. **Premium Banner** (if not premium)
   - Gradient: `from-orange-800 to-orange-600`
   - Button: "Upgrade Now - ₹5000"
   - Hidden if `isPremium === true`

2. **KPI Cards Grid**
   - 3 columns responsive
   - Each card: Icon + label + value
   - Background colors: blue-100, green-100, purple-100

3. **Analytics Row** (2 columns)
   - Left: Top Performers list
     - Ranked 1-5 by token score
     - Avatar with initials
     - Branch & year info
   - Right: Token Score Distribution donut chart
     - Inner radius: 80px
     - Outer radius: 120px
     - Padding angle: 5°
     - Orange color gradient

4. **Action Buttons** (3 columns)
   - Generate Shortlist (orange)
   - AI Gap Analysis (border, with spinner)
   - Upgrade to Premium (yellow gradient, disabled if premium)

5. **AI Insights Modal**
   - Fixed overlay backdrop (black 50% opacity)
   - Max-width: 32rem (512px)
   - Max-height: 80vh with scroll
   - Header: Sparkles icon + "AI Gap Analysis Insights"
   - Close button (X icon, top-right)
   - Content sections:
     - Key Findings (blue highlight)
     - Recommendations (numbered)
     - Areas for Improvement (red cards)
   - Footer: Close button

**Loading States:**
- Loading spinner (spinning border) while data fetches
- Error display with retry button
- AI button shows spinner with "Analyzing Batch..." text

---

#### CollegeStudents.jsx
**Purpose:** Display all students with filtering  
**Props:** None  
**State:**
- `searchTerm` - String for search functionality

**Data Structure:**
```javascript
const students = [
  {
    id: 1,
    name: 'Aditya Kumar',
    studentId: 'STU001',
    branch: 'CSE',
    gpa: 3.9,
    tokenScore: 950,
    status: 'Active' // or 'Inactive'
  }
  // ... 8 total records
]
```

**Key Features:**
- Search bar at top-right with Search icon
- Filters students by name or ID
- Full-width table (responsive)
- 6 columns:
  1. Student Name
  2. Student ID (anonymized)
  3. Branch
  4. GPA (display as 3.9)
  5. Token Score
  6. Status (badge colored green/gray)
- Hover effect on rows (bg-gray-50)
- Active status badge: `bg-green-100 text-green-800`
- Inactive status badge: `bg-gray-100 text-gray-700`

**Styling:**
- Header: `text-2xl font-bold text-orange-900`
- Table: TailwindCSS classes for responsive design
- Cards: White background with shadow

---

#### CollegeShortlists.jsx
**Purpose:** Show generated shortlists  
**Props:** None  
**State:** None

**Data Structure:**
```javascript
const shortlists = [
  {
    id: 1,
    companyName: 'Google',
    dateGenerated: '2025-12-15',
    criteria: ['GPA ≥ 3.5', 'CSE Branch', 'AWS Cert'],
    selectedCount: 24
  }
  // ... 6 total records
]
```

**Key Features:**
- Responsive grid:
  - Grid-cols-1 (mobile)
  - Grid-cols-2 (tablet, md:)
  - Grid-cols-3 (desktop, lg:)
- Card design: White bg, shadow, hover effect
- Company name as heading
- Date generated (formatted)
- Criteria pills:
  - Background: `bg-orange-100`
  - Text: `text-orange-700`
  - Inline display with gap and rounded corners
- Button: "View X Selected Candidates" with ArrowRight icon
- Utility function `formatDate(dateString)` for date formatting

---

#### CollegeCompanies.jsx
**Purpose:** List companies actively hiring  
**Props:** None  
**State:** None

**Data Structure:**
```javascript
const companies = [
  {
    id: 1,
    name: 'Google',
    activeRoles: 5,
    matchScore: 94, // 0-100
    logo: '🔵' // emoji placeholder
  }
  // ... 8 total records
]
```

**Key Features:**
- List view (vertical stack, space-y-4)
- Card design: White bg, shadow, hover effect
- Left side: Logo placeholder + company details
  - Logo: 12x12 flex item with emoji (text-2xl)
  - Company name as h3
  - "X Active Role(s)" text
- Right side: Match Score
  - Display: "94%"
  - Color coding:
    - Green text & bg: ≥90%
    - Blue text & bg: ≥80%
    - Orange text & bg: <80%
  - Background: Lighter shade of color (e.g., green-50)
- Summary box at bottom:
  - Building2 icon
  - Total companies and alignment stats
  - Background: Orange-50

---

### Protected Route Component

#### ProtectedRoute.jsx
**Purpose:** Gate access to routes based on user role  
**Props:**
- `children` - Route element
- `allowedRoles` - Array of allowed role strings

**Implementation:**
```javascript
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user } = useAuthStore();
  
  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }
  
  return children;
}
```

**Usage:**
```jsx
<Route
  path="/college"
  element={
    <ProtectedRoute allowedRoles={['COLLEGE']}>
      <CollegeLayout />
    </ProtectedRoute>
  }
>
```

---

## Backend Architecture

### Express Server Setup (index.js)

**Port:** 5000 (configurable via `process.env.PORT`)

**Middleware Stack (in order):**
1. `helmet()` - Security headers (XSS, clickjacking protection)
2. `cors()` - Allow cross-origin requests from localhost:5173
3. `morgan('dev')` - HTTP request logging
4. `express.json()` - Parse JSON request bodies
5. `express.static('public')` - Serve static files (if exists)

**Route Structure:**
```javascript
app.use('/api/auth', authRoutes);      // Authentication
app.use('/api/payments', paymentRoutes); // Payment gateway
app.use('/api/college', collegeRoutes); // College endpoints
app.use('/api/student', studentRoutes); // Student endpoints
```

**Error Handling:**
```javascript
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    error: err.message,
    status: err.status
  });
});
```

---

### Authentication Routes (authRoutes.js)

#### POST /api/auth/login
**Request Body:**
```javascript
{
  email: string,
  password: string,
  role: 'STUDENT' | 'COLLEGE' | 'COMPANY'
}
```

**Response (200 OK):**
```javascript
{
  token: string, // JWT token
  user: {
    id: string,
    email: string,
    name: string,
    role: string
  }
}
```

**Mock Users:**
```javascript
{
  email: 'student@talentmint.com',
  password: 'password123',
  name: 'Student User',
  role: 'STUDENT'
},
{
  email: 'college@talentmint.com',
  password: 'password123',
  name: 'College Admin',
  role: 'COLLEGE'
},
{
  email: 'company@talentmint.com',
  password: 'password123',
  name: 'Company HR',
  role: 'COMPANY'
}
```

#### POST /api/auth/register
**Request Body:**
```javascript
{
  name: string,
  email: string,
  password: string,
  role: 'STUDENT' | 'COLLEGE' | 'COMPANY'
}
```

**Response (201 Created):**
```javascript
{
  token: string,
  user: { id, email, name, role }
}
```

**Processing:**
1. Validate email format
2. Check if user exists
3. Hash password with bcryptjs (salt rounds: 10)
4. Create user record (in DB or mock store)
5. Generate JWT token
6. Return token + user

---

### Payment Routes (paymentRoutes.js)

#### POST /api/payments/create-order
**Request Body:**
```javascript
{
  amount: number, // in paise (e.g., 500000 for ₹5000)
  collegeName: string,
  collegeEmail: string
}
```

**Response (200 OK):**
```javascript
{
  orderId: string // Razorpay order ID
}
```

**Processing:**
1. Validate amount
2. Create Razorpay order using SDK:
   ```javascript
   const order = await razorpay.orders.create({
     amount: amount,
     currency: 'INR',
     receipt: `receipt_${Date.now()}`,
     notes: { collegeName, collegeEmail }
   });
   ```
3. Return `order.id`

---

#### POST /api/payments/verify-payment
**Request Body:**
```javascript
{
  razorpay_order_id: string,
  razorpay_payment_id: string,
  razorpay_signature: string
}
```

**Response (200 OK):**
```javascript
{
  success: true,
  message: 'Payment verified successfully'
}
```

**Response (400 Bad Request):**
```javascript
{
  success: false,
  message: 'Invalid signature or payment verification failed'
}
```

**Processing:**
1. Concatenate: `orderId|paymentId`
2. Create HMAC-SHA256 hash with secret
3. Compare with provided signature
4. Return success/failure
5. If success, update college's premium status in DB

---

### College Routes (paymentRoutes.js)

#### POST /api/college/ai-insights
**Request Body:**
```javascript
{
  collegeId: number,
  collegeName: string
}
```

**Response (200 OK):**
```javascript
{
  keyInsights: string, // Main AI analysis
  recommendations: string[], // Array of suggestions
  gapAreas: string[] // Areas to improve
}
```

**Processing:**
1. Fetch college data from DB
2. Fetch student data for college
3. Call Gemini API with prompt:
   ```
   "Analyze the gap between our students' skills [skills list] 
    and the requirements of [companies]. Provide:
    1. Key insights about gaps
    2. Recommendations to bridge gaps
    3. Priority areas for improvement"
   ```
4. Parse Gemini response
5. Return structured data

---

## State Management

### useAuthStore (Zustand)

**Store Structure:**
```javascript
const useAuthStore = create((set) => ({
  // State
  user: null,
  token: null,
  isAuthenticated: false,
  
  // Actions
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  setToken: (token) => set({ token }),
  
  login: async (email, password, role) => {
    const response = await axiosInstance.post('/api/auth/login', {
      email, password, role
    });
    const { user, token } = response.data;
    set({ user, token, isAuthenticated: true });
    localStorage.setItem('auth', JSON.stringify({ user, token }));
    return user;
  },
  
  register: async (name, email, password, role) => {
    const response = await axiosInstance.post('/api/auth/register', {
      name, email, password, role
    });
    const { user, token } = response.data;
    set({ user, token, isAuthenticated: true });
    localStorage.setItem('auth', JSON.stringify({ user, token }));
    return user;
  },
  
  logout: () => {
    set({ user: null, token: null, isAuthenticated: false });
    localStorage.removeItem('auth');
  },
  
  hydrate: () => {
    const stored = localStorage.getItem('auth');
    if (stored) {
      const { user, token } = JSON.parse(stored);
      set({ user, token, isAuthenticated: true });
    }
  }
}));
```

**Usage in Components:**
```javascript
const { user, logout, login } = useAuthStore();

// In CovidLayout
const handleLogout = () => {
  useAuthStore.getState().logout();
  navigate('/login');
};
```

---

## API Endpoints

### Authentication

| Method | Endpoint | Body | Response |
|--------|----------|------|----------|
| POST | `/api/auth/login` | email, password, role | token, user |
| POST | `/api/auth/register` | name, email, password, role | token, user |

### Payments

| Method | Endpoint | Body | Response |
|--------|----------|------|----------|
| POST | `/api/payments/create-order` | amount, collegeName, collegeEmail | orderId |
| POST | `/api/payments/verify-payment` | razorpay_order_id, razorpay_payment_id, razorpay_signature | success, message |

### College Features

| Method | Endpoint | Body | Response |
|--------|----------|------|----------|
| GET | `/api/college/dashboard` | - | kpis, topPerformers, scoreDistribution |
| POST | `/api/college/ai-insights` | collegeId, collegeName | keyInsights, recommendations, gapAreas |

### Future Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/college/students` | List all students |
| GET | `/api/college/companies` | List active companies |
| POST | `/api/college/shortlist` | Generate shortlist |

---

## Authentication & Authorization

### JWT Implementation

**Token Structure:**
```javascript
JWT = base64url(header) + '.' + base64url(payload) + '.' + base64url(signature)

Header: {
  "alg": "HS256",
  "typ": "JWT"
}

Payload: {
  "sub": userId,
  "email": email,
  "role": "STUDENT|COLLEGE|COMPANY",
  "iat": issuedAtTime,
  "exp": expirationTime (24h)
}

Signature: HMAC-SHA256(header.payload, JWT_SECRET)
```

**Token Storage:**
- Stored in Zustand store (in-memory)
- Persisted to localStorage as JSON
- Sent in Axios request headers (Authorization: Bearer token)

### Role-Based Access Control (RBAC)

**Roles:**
1. **STUDENT**
   - Access: /student
   - Features: Dashboard, token score tracking, job applications
   - Restrictions: Cannot access /college, /company

2. **COLLEGE**
   - Access: /college
   - Features: Dashboard, student management, shortlists, AI insights
   - Restrictions: Cannot access /student, /company
   - Premium: Unlock feature gate (₹5000)

3. **COMPANY**
   - Access: /company
   - Features: Shortlist reviews, job postings
   - Restrictions: Cannot access /student, /college

**Route Protection:**
```jsx
<ProtectedRoute allowedRoles={['COLLEGE']}>
  <CollegeLayout />
</ProtectedRoute>
```

---

## Payment Integration

### Razorpay Flow

**Razorpay Script:**
```html
<script src="https://checkout.js.razorpay.com/v1/checkout.js"></script>
```

**Integration Steps:**

1. **Client Creates Order:**
   ```javascript
   const orderResponse = await axiosInstance.post(
     '/api/payments/create-order',
     {
       amount: 500000, // ₹5000 in paise
       collegeName: 'XYZ College',
       collegeEmail: 'admin@xyzcollege.edu'
     }
   );
   ```

2. **Razorpay Checkout Opens:**
   ```javascript
   const options = {
     key: import.meta.env.VITE_RAZORPAY_KEY_ID,
     amount: 500000,
     currency: 'INR',
     order_id: orderId,
     name: 'TalentMint',
     description: 'Placement Season Premium Upgrade',
     theme: { color: '#ea580c' },
     handler: async (response) => {
       // Verify payment
     }
   };
   
   const rzp = new window.Razorpay(options);
   rzp.open();
   ```

3. **Payment Verification:**
   ```javascript
   const verifyResponse = await axiosInstance.post(
     '/api/payments/verify-payment',
     {
       razorpay_order_id: response.razorpay_order_id,
       razorpay_payment_id: response.razorpay_payment_id,
       razorpay_signature: response.razorpay_signature
     }
   );
   ```

4. **Status Update:**
   - On success: `setIsPremium(true)`
   - Show toast: "Premium Unlocked!"
   - Update button state

**Amount Details:**
- Standard Upgrade: ₹5000 (500000 paise)
- Currency: INR
- Tax: Not included (can be added)

---

## AI Integration

### Gemini API

**Purpose:** Generate intelligent gap analysis between student skills and company requirements

**Endpoint:** `/api/college/ai-insights`

**Request:**
```javascript
{
  collegeId: number,
  collegeName: string
}
```

**Response:**
```javascript
{
  keyInsights: "Your students are excelling in DSA but lack cloud certifications...",
  recommendations: [
    "Introduce AWS Solutions Architect Associate training",
    "Partner with AWS Academy",
    "Create capstone projects using AWS services"
  ],
  gapAreas: [
    "AWS Certification",
    "System Design",
    "Microservices Architecture"
  ]
}
```

**Modal Display:**
- Key Findings (blue highlight box)
- Recommendations (numbered list with circles)
- Gap Areas (red cards in grid)
- Scrollable container for long content

---

## Styling System

### Tailwind CSS Configuration

**Colors Palette:**
```javascript
// tailwind.config.js
theme: {
  colors: {
    // ... default colors ...
    orange: {
      50: '#fff7ed',
      100: '#ffedd5',
      300: '#fdba74',
      500: '#f97316',
      600: '#ea580c',
      700: '#c2410c',
      900: '#7c2d12'
    },
    // Brown complementary color
    'orange-900': '#92400e'
  }
}
```

**TalentMint Theme:**
- Primary: Orange (#ea580c, #f97316)
- Accent: Brown (#92400e)
- Neutral: Gray scale
- Success: Green (#22c55e, #16a34a)
- Error: Red (#ef4444, #dc2626)
- Info: Blue (#3b82f6, #2563eb)

### Component Styling Patterns

**Buttons:**
```jsx
// Primary (Orange)
className="bg-orange-600 text-white hover:bg-orange-700"

// Secondary (Border)
className="border-2 border-gray-300 bg-white hover:bg-gray-50"

// Loading State
className="bg-gray-100 text-gray-600 cursor-not-allowed"

// Success
className="bg-green-100 text-green-700 border-2 border-green-300"
```

**Cards:**
```jsx
className="rounded-lg bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
```

**Badges/Pills:**
```jsx
className="inline-flex items-center px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-sm font-medium"
```

**Gradients:**
```jsx
// Hero banner
className="bg-gradient-to-r from-orange-500 to-orange-400"

// Premium banner
className="bg-gradient-to-r from-orange-800 to-orange-600"

// Action button
className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600"
```

---

## Installation & Setup

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env.local file
cat > .env.local << EOF
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id_here
EOF

# Start development server (port 5173)
npm run dev

# Or with host exposure
npm run dev -- --host
```

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_key
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
GEMINI_API_KEY=your_gemini_api_key
EOF

# Start server
npm start

# Or with nodemon for development
npm run dev
```

### Environment Variables

**Frontend (.env.local):**
```
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxx
```

**Backend (.env):**
```
PORT=5000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_min_32_chars
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxx
GEMINI_API_KEY=AIzaSy_xxxxxxxxxxxxxxxxxxxxxxx
```

---

## Development Workflow

### File Structure for Development

```
src/
├── components/          # React components (one per file)
├── api/                # HTTP client configuration
├── store/              # Zustand stores
├── assets/             # Images, fonts, static files
├── styles/             # Global CSS (index.css)
└── utils/              # Utility functions
```

### Best Practices

1. **Component Organization:**
   - One component per file
   - Descriptive filenames (PascalCase)
   - Co-locate related styles

2. **State Management:**
   - Use Zustand for global auth state
   - Use React hooks (useState) for local component state
   - Avoid prop drilling with context where needed

3. **API Calls:**
   - Centralize in axiosInstance
   - Handle errors with try/catch
   - Show loading states
   - Display error messages to user

4. **Styling:**
   - Use Tailwind utilities (no inline styles)
   - Responsive design with Tailwind breakpoints
   - Consistent spacing and sizing
   - Create reusable component classes

5. **Code Organization:**
   - Keep functions pure
   - Separate concerns (API, UI, logic)
   - Use semantic HTML
   - Accessibility considerations

### Hot Module Replacement (HMR)

Vite provides instant HMR:
```bash
# Component changes reflect immediately
# State is preserved across reloads (for most cases)
# Fast feedback loop for development
```

---

## Key Features

### 1. Role-Based Dashboard

**Student Dashboard:**
- KPI cards: Token score, companies visited, offers
- AI advisor chatbot
- LeetCode sync feature
- Personal metrics tracking

**College Dashboard:**
- Student analytics (KPI cards)
- Top performers ranking
- Token score distribution chart
- Company management
- Shortlist generation
- Premium subscription ($$$)

**Company Dashboard:**
- Shortlist reviews
- Student filtering
- Communication tools

### 2. Authentication System

- Email/password login
- Role-based registration
- JWT token management
- Persistent sessions (localStorage)
- Protected routes with role validation

### 3. Payment Integration

- Razorpay checkout
- Order creation & verification
- Premium upgrade ($5000)
- Signature validation
- Error handling & retry

### 4. AI-Powered Insights

- Gemini API integration
- Gap analysis generation
- Skill recommendations
- Interactive modal display
- Real-time insights

### 5. Data Management

- Mock data for development
- Responsive tables & grids
- Search & filter functionality
- Data visualization (Recharts)
- Error boundaries & loading states

### 6. UI/UX Features

- Responsive design (mobile-first)
- Tailwind CSS theming
- Lucide React icons
- Toast notifications
- Modal dialogs
- Loading spinners
- Hover effects & transitions

---

## File Sizes & Performance

**Frontend Bundle (estimated):**
- React: ~40KB
- React Router: ~15KB
- Tailwind CSS: ~30KB
- Recharts: ~100KB
- Zustand: ~3KB
- Axios: ~14KB
- Total: ~200KB (gzipped: ~60KB)

**Build Output:**
- HTML: ~5KB
- JS: ~150KB
- CSS: ~50KB
- Assets: Variable

---

## Testing Strategy (Future)

```javascript
// Unit Tests
- useAuthStore actions
- API call handlers
- Utility functions

// Integration Tests
- Login flow
- Payment flow
- Role-based routing

// E2E Tests
- Complete user journeys
- Dashboard interactions
- Payment process
```

---

## Deployment Roadmap

### Phase 1: Local Development ✅
- Frontend: Vite dev server
- Backend: Node.js local server
- Database: Mock data

### Phase 2: Cloud Deployment 🔄
- Frontend: Vercel/Netlify
- Backend: Heroku/Railway/Render
- Database: MongoDB/PostgreSQL

### Phase 3: Production
- CI/CD: GitHub Actions
- Monitoring: Sentry/LogRocket
- Analytics: Google Analytics
- CDN: CloudFlare

---

## Troubleshooting

### Common Issues

**CORS Error:**
```
Error: Access to XMLHttpRequest has been blocked by CORS policy
Solution: Check backend CORS config allows frontend origin
```

**Axios 404 on API calls:**
```
Solution: Verify VITE_API_URL points to correct backend
Check: http://localhost:5000/api is accessible
```

**Razorpay Not Loading:**
```
Solution: Ensure <script> tag in index.html
Verify: VITE_RAZORPAY_KEY_ID is set correctly
Check: Window.Razorpay is available in browser console
```

**State Not Persisting:**
```
Solution: Verify localStorage.setItem() called in store
Check: useAuthStore.getState().hydrate() called on app load
```

---

## Future Enhancements

1. **Database Integration**
   - MongoDB/PostgreSQL connection
   - User data persistence
   - Payment history tracking

2. **Advanced Analytics**
   - Placement rates dashboard
   - Company feedback analytics
   - Student performance trends

3. **Communication Features**
   - Real-time chat (Socket.io)
   - Email notifications
   - SMS alerts

4. **Mobile App**
   - React Native version
   - Push notifications
   - Offline support

5. **Advanced AI**
   - ML-based student matching
   - Predictive placement rates
   - Resume optimization

6. **Admin Panel**
   - User management
   - Analytics export
   - Configuration panel

---

## Contributing Guidelines

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

## License

This project is private and owned by TalentMint Inc.

---

## Contact & Support

- **Project Lead:** [Contact Info]
- **Documentation:** This README
- **Issue Tracking:** GitHub Issues
- **Support Email:** support@talentmint.com

---

## Version History

- **v1.0.0** (March 2026) - Initial release
  - Core authentication system
  - Student & College dashboards
  - Payment integration
  - AI insights generation
  - Role-based access control

---

**Last Updated:** March 1, 2026  
**Status:** Active Development ✅
