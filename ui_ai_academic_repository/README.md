# AI-Powered Academic Repository System - Frontend

A React + TypeScript + Vite frontend application for the AI-Powered Academic Repository System at Addis Ababa University.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:5173
```

## ✨ Features

- ✅ **Dark & Light Mode** - Academic-friendly color scheme (light mode default)
- ✅ **Mobile Responsive** - Fully responsive design for all screen sizes
- ✅ **13 Process Flows Implemented** - All major workflows from process flow diagrams
- ✅ **Role-Based Access Control** - Student, Faculty, and Admin roles with different permissions
- ✅ **Floating AI Chat** - Always-available AI assistant with side panel and fullscreen modes
- ✅ **Interactive Landing Page** - Engaging homepage with animations, icons, and stats
- ✅ **Mock Data** - Complete mock data service for demonstration
- ✅ **Academic Design** - IEEE/Springer-inspired design with proper typography
- ✅ **TypeScript** - Full type safety
- ✅ **Tailwind CSS** - Utility-first CSS framework

## 📋 Process Flows Implemented

1. **User Authentication (Login)** - `/login`
   - Credential validation
   - Rate limiting (5 attempts)
   - Account verification checks
   - JWT token management

2. **Role-Based Access Control** - Throughout app
   - Token validation
   - Role-based UI rendering
   - Permission checks

3. **Project Upload & Processing** - `/upload`
   - File format validation (PDF only)
   - Size limit checks (10MB)
   - AI processing simulation
   - Status tracking

4. **Project Status Transition** - `/projects/:id`
   - Review-based status changes
   - Approval threshold logic (4.0+ with 2+ reviews)
   - Admin escalation

5. **Semantic Search** - `/search`
   - Query validation
   - Semantic/Keyword search toggle
   - Fallback mechanisms
   - Result ranking

6. **RAG-Based Chatbot** - `/chat`
   - Context retrieval
   - LLM response generation
   - Citation attachment
   - Error handling

7. **Peer Review Submission** - `/reviews/:id`
   - Reviewer authorization
   - Duplicate review prevention
   - Concurrent update handling

8. **Comment & Discussion** - `/projects/:id`
   - Authentication checks
   - Content validation
   - Threaded comments

9. **Plagiarism Detection** - `/projects/:id`
   - Report generation
   - Similarity scoring
   - Access control

10. **Project Download** - `/projects/:id`
    - Permission validation
    - File existence checks
    - Presigned URL generation (simulated)

11. **Admin Moderation** - `/admin`
    - Action validation
    - Concurrent change detection
    - Audit logging

12. **Token Refresh** - Handled automatically
    - Token expiry detection
    - Refresh token validation
    - Session continuation

13. **System Failure & Recovery** - Error boundaries
    - Service availability checks
    - Retry mechanisms
    - Fallback UI

## 🎨 Design System

### Colors

- **Primary**: `#1F3A5F` (Academic Blue)
- **Primary Dark Mode**: `#8BB4E8`
- **Accent**: `#3A3F9E` (Research Indigo)
- **Light Background**: `#FAFAFA`
- **Dark Background**: `#0F172A` (Deep Slate)

### Typography

- **Font Family**: Inter (UI), Source Serif 4 (Long text)
- **Page Title**: 30px
- **Section Header**: 22px
- **Body Text**: 16.5px
- **Abstract Text**: 17px
- **Metadata**: 14px

### Layout

- **Max Width**: 1200px
- **Line Length**: 60-75 characters
- **Line Height**: 1.65

## 📁 Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── Layout.tsx
│   ├── ThemeToggle.tsx
│   ├── ProjectCard.tsx
│   └── Button.tsx
├── contexts/         # React contexts
│   └── ThemeContext.tsx
├── pages/            # Page components
│   ├── HomePage.tsx
│   ├── LoginPage.tsx
│   ├── DashboardPage.tsx
│   ├── ProjectsPage.tsx
│   ├── ProjectDetailPage.tsx
│   ├── UploadPage.tsx
│   ├── SearchPage.tsx
│   ├── ChatPage.tsx
│   ├── ReviewPage.tsx
│   ├── AdminPage.tsx
│   └── ErrorPage.tsx
├── services/         # Mock data and services
│   └── mockData.ts
├── types/            # TypeScript types
│   └── index.ts
├── App.tsx           # Main app with routing
└── main.tsx          # Entry point
```

## 🧪 Demo Credentials

### Role-Based Login

- **Student:** `student@aau.edu.et` / `student123`
- **Faculty:** `faculty@aau.edu.et` / `faculty123`
- **Admin:** `admin@aau.edu.et` / `admin123`

Each role has different access levels and dashboard views. See `CREDENTIALS.md` for details.

## 🛠️ Technologies

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS 4** - Styling
- **React Router 7** - Routing
- **Lucide React** - Icons
- **React Hook Form** - Form handling
- **Zod** - Validation

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔄 Next Steps

When the backend is ready:

1. Replace mock services in `src/services/mockData.ts` with actual API calls
2. Update authentication to use real JWT tokens
3. Connect to real backend endpoints
4. Implement real file uploads
5. Connect to actual AI services

## 📄 License

Academic use - Addis Ababa University
