# Demo Credentials

## Role-Based Login Credentials

The application supports three different user roles with specific credentials:

### 👨‍🎓 Student
- **Email:** `student@aau.edu.et`
- **Password:** `student123`
- **Access:** 
  - View projects
  - Upload projects
  - Comment on projects
  - Use search and AI chat

### 👨‍🏫 Faculty
- **Email:** `faculty@aau.edu.et`
- **Password:** `faculty123`
- **Access:**
  - All Student permissions
  - Review projects
  - Submit peer reviews
  - Access review dashboard

### 👨‍💼 Admin
- **Email:** `admin@aau.edu.et`
- **Password:** `admin123`
- **Access:**
  - All Faculty permissions
  - Admin moderation panel
  - System management
  - Full access to all features

## Testing Different Roles

1. Log out if you're currently logged in
2. Go to `/login`
3. Use the credentials above for the role you want to test
4. The dashboard and available features will change based on your role

## Role-Based Features

### Student Dashboard
- My Projects count
- Under Review count
- Published count

### Faculty Dashboard
- Pending Reviews
- Completed Reviews
- Total Projects

### Admin Dashboard
- Total Users
- Pending Moderation
- Total Projects
- System Health

## Protected Routes

- `/upload` - Requires login (all roles)
- `/reviews/:id` - Requires Faculty or Admin role
- `/admin` - Requires Admin role only
- `/dashboard` - Requires login (all roles)

