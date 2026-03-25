# Resume Builder — Project Reference

## Overview
Full-stack resume builder with a Spring Boot (Java) backend and React TypeScript frontend.
Users can create multiple resumes, edit all fields, and see a live styled CV preview.

## Stack
| Layer | Technology |
|---|---|
| Backend | Spring Boot 3.2.3, Java 25, H2 in-memory DB, JPA/Hibernate |
| Frontend | React 18, TypeScript, Vite 5, Tailwind CSS 3, React Router v6, Axios |
| Color picker | react-colorful |

## Running the App
**Backend** (port 8080):
```bash
cd backend
mvn spring-boot:run
```

**Frontend** (port 5173):
```bash
cd frontend
npm install   # first time only
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api` and `/uploads` to `http://localhost:8080`.

## API Endpoints
| Method | Path | Description |
|---|---|---|
| GET | `/api/resumes` | List all resumes |
| GET | `/api/resumes/{id}` | Get resume by ID |
| POST | `/api/resumes` | Create resume |
| PUT | `/api/resumes/{id}` | Update resume |
| DELETE | `/api/resumes/{id}` | Delete resume |
| POST | `/api/upload` | Upload profile photo → returns `{ url }` |
| GET | `/uploads/{filename}` | Serve uploaded file |

## Project Structure
```
resume/
├── CLAUDE.md
├── backend/
│   ├── pom.xml
│   └── src/main/java/com/resume/app/
│       ├── ResumeApplication.java
│       ├── config/WebConfig.java              — CORS + /uploads static handler
│       ├── controller/ResumeController.java   — REST CRUD
│       ├── controller/FileUploadController.java — multipart photo upload
│       ├── model/Resume.java                  — JPA entity (no Lombok, explicit getters)
│       ├── repository/ResumeRepository.java
│       └── service/ResumeService.java
└── frontend/
    └── src/
        ├── App.tsx                  — Router (/ → Dashboard, /resume/:id → Editor)
        ├── types/resume.ts          — Resume interface + defaultResume
        ├── api/resumeApi.ts         — Axios API calls
        ├── pages/
        │   ├── Dashboard.tsx        — Resume card grid + create/delete
        │   └── Editor.tsx           — Split editor/preview, save status
        └── components/
            ├── ResumePreview.tsx    — Styled two-column CV document
            ├── TagInput.tsx         — Chip input for skills/hobbies
            ├── PhotoUpload.tsx      — Drag-and-drop photo uploader
            └── ColorPicker.tsx      — 12 presets + HexColorPicker
```

## Resume Data Model
```java
Resume {
  id, name, title, email, phone, location,
  summary (TEXT),
  skills      List<String>  @ElementCollection
  hobbies     List<String>  @ElementCollection
  colorIdentity  String     default: "#3B82F6"
  photoUrl    String
  createdAt, updatedAt
}
```

## Key Decisions & Known Issues
- **No Lombok** — Java 25 is incompatible with Lombok annotation processing; all getters/setters are explicit.
- **H2 in-memory DB** — data resets on every backend restart. Switch to a file-based or persistent DB for production.
- **No auth** — all resumes are shared/global. Add Spring Security + user sessions for multi-user support.
- **Photo storage** — files saved to `./uploads/` relative to where the backend is launched; not persisted across deployments.

## Update Log
| Date | Change |
|---|---|
| 2026-03-25 | Initial build — backend + frontend scaffolded and running |
| 2026-03-25 | Fixed Lombok incompatibility with Java 25 (replaced with explicit getters/setters) |
| 2026-03-25 | Added PDF download — html2canvas + jspdf; Download PDF button in Editor topbar |
