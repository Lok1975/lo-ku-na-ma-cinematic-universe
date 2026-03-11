# Lo KU Na Ma Cinematic Universe

## Current State
Fresh project with core infrastructure, shadcn-ui, and no existing backend or frontend pages.

## Requested Changes (Diff)

### Add
- Full cinematic portfolio platform inspired by Netflix/A24 aesthetic
- Homepage with immersive 3D/cinematic hero section
- Projects catalog: Films, Series, Shows with dynamic detail pages
- Admin dashboard to manage all projects (CRUD)
- Investor Room page with password-protected content
- About/Studio page presenting the Lo KU Na Ma brand
- Contact page
- Role-based access: public visitors vs admin vs investor

### Modify
- Default app shell replaced with cinematic dark-themed layout and navigation

### Remove
- Default starter content

## Implementation Plan
1. Backend: Project entity (id, title, type: Film/Series/Show, year, genre, synopsis, status: Development/Production/Released, coverImage, trailerUrl, featured), InvestorRoom entity (password-protected docs/content), Admin role check
2. Backend APIs: createProject, updateProject, deleteProject, listProjects, getProject, setInvestorRoomPassword, getInvestorContent (password-gated), isAdmin, makeAdmin
3. Frontend pages: Home (cinematic hero + featured projects grid), Projects (filtered catalog), ProjectDetail, AdminDashboard (CRUD), InvestorRoom (password gate), About, Contact
4. Navigation: persistent top nav with logo + links
5. Dark cinematic design with premium typography, film-grain textures, letterbox aesthetic
