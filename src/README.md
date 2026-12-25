# StayMedia Internship Management Portal — Backend API

Backend repository for the **StayMedia Internship Management Portal**, built with Node.js, Express, and MongoDB.

This project provides the server-side foundation and REST API for managing authentication, role-based access control (RBAC), user profiles, and internship tracks through a modular and maintainable architecture.

---

## Technology Stack

| Technology | Purpose |
| :--- | :--- |
| Node.js | JavaScript runtime environment |
| Express.js | Web framework and REST API routing |
| JavaScript (ES Modules) | Application and business logic |
| MongoDB & Mongoose | NoSQL database and schema modeling |
| Zod | Request payload and schema validation |
| JSON Web Tokens (JWT) | Stateless access token and rotating refresh token authentication |
| bcrypt | Secure password hashing |
| cookie-parser | HTTP-only cookie parsing for refresh tokens |
| Git and GitHub | Version control and team collaboration |

---

## Prerequisites

Ensure the following are installed:

- Node.js 24 LTS recommended
- npm
- Git
- Visual Studio Code or another code editor
- Access to the team's MongoDB Atlas cluster (ensure your IP address is whitelisted in Network Access)

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/staymedia-internship/sm-internship-portal-backend.git
```

### 2. Navigate into the project

```bash
cd SM-Internship-Backend
```

### 3. Switch to the `develop` branch

```bash
git checkout develop
```

### 4. Install dependencies

```bash
npm install
```

### 5. Configure environment variables

Copy `.env.example` into a new file named `.env` in the root directory.

```bash
cp .env.example .env
```

Update `.env` with your local configuration:

```env
NODE_ENV=development
PORT=3000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_access_token_secret
JWT_EXPIRES_IN=15m
REFRESH_EXPIRES_IN=7d
```

Never commit `.env` or expose database credentials and JWT secrets in version control.

### 6. Seed the default admin account (Optional)

```bash
node src/utils/seed.js
```

### 7. Start the development server

```bash
npm run dev
```

The API will run locally at `http://localhost:3000`.

---

## Project Structure

```text
SM-Internship-Backend/
├── .env.example
├── .gitignore
├── package.json
├── README.md
├── tests/
└── src/
    ├── config/
    │   └── db.js
    ├── middleware/
    │   ├── authenticate.js
    │   ├── authorize.js
    │   ├── errorHandler.js
    ├── models/
    │   ├── User.js
    │   ├── RefreshToken.js
    │   └── Internship.js
    ├── modules/
    │   ├── admin/
    │   │   ├── admin.controller.js
    │   │   ├── admin.routes.js
    │   │   ├── admin.schemas.js
    │   │   └── admin.service.js
    │   ├── auth/
    │   │   ├── auth.controller.js
    │   │   ├── auth.routes.js
    │   │   ├── auth.schemas.js
    │   │   └── auth.service.js
    │   ├── interns/
    │   │   ├── intern.controller.js
    │   │   ├── intern.routes.js
    │   │   ├── intern.schemas.js
    │   │   └── intern.service.js
    │   └── contract/
    │       ├── contract.controller.js
    │       ├── contract.routes.js
    │       ├── contract.schemas.js
    │       └── contract.service.js
    ├── routes/
    │   └── index.js
    ├── services/
    │   └── email.service.js
    ├── utils/
    │   ├── apiResponse.js
    │   ├── appError.js
    │   ├── auth.utils.js
    │   ├── token.utils.js
    │   └── seed.js
    ├── app.js
    └── server.js
```

---

## Folder Responsibilities

| Directory / File | Description |
| :--- | :--- |
| `config` | Database connection and environment configurations |
| `middleware` | JWT authentication, RBAC role authorization, Zod validation, and global error handling |
| `models` | Centralized Mongoose schemas and database models |
| `modules/admin` | Administrative controls, user management, and portal oversight |
| `modules/auth` | Registration, login, token refresh rotation, and logout endpoints |
| `modules/users` | Intern and user profile operations |
| `modules/interns` | Internship track creation, listing, and management |
| `routes` | Central API router aggregator (`index.js`) mounted under `/api` |
| `services` | Shared cross-module services (e.g., transactional email notifications) |
| `utils` | Reusable helpers (custom error constructors, response formatters, token utilities, seed script) |
| `tests` | Unit and integration test suites |
| `app.js` | Express application initialization and global middleware registration |
| `server.js` | Application entry point and database startup |

Empty folders contain `.gitkeep` files to preserve the project structure in Git. Remove them when adding actual files.

---

## API Base Routes

All endpoints are prefixed with `/api`:

| Module | Base Endpoint | Description |
| :--- | :--- | :--- |
| **Auth** | `/api/auth` | User registration, login, refresh token rotation, and logout |
| **Users** | `/api/users` | User and intern profile management |
| **Internships** | `/api/internships` | Browse and manage internship tracks |
| **Admin** | `/api/admin` | Administrative endpoints and role management |

---

## Naming Conventions

| Item | Convention | Example |
| :--- | :--- | :--- |
| Mongoose Models | PascalCase | `User.js`, `RefreshToken.js` |
| Module Files | dot.separated | `auth.controller.js`, `auth.service.js` |
| Functions & Controllers | camelCase | `loginUser`, `refreshAccessToken` |
| Variables | camelCase | `existingUser`, `accessToken` |
| Constants | UPPER_SNAKE_CASE | `JWT_SECRET`, `REFRESH_EXPIRES_IN` |
| Feature Folders | kebab-case / lowercase | `auth`, `internships` |

---

## Recommended Git Workflow

### 1. Update your local `develop` branch

```bash
git switch develop
git pull origin develop
```

### 2. Create a working branch

```bash
git switch -c feature/login-endpoint
```

### 3. Make and review your changes

```bash
git status
git add .
git diff --cached
```

### 4. Commit your changes

```bash
git commit -m "feat: implement login, refresh, and logout endpoints"
```

### 5. Push your branch

```bash
git push -u origin feature/login-endpoint
```

### 6. Create a pull request

Open a pull request on GitHub targeting `develop` for peer review before merging. Never push directly to `main` or `develop`.

---

## Branch Naming Conventions

- `feature/login-endpoint`
- `feature/internship-tracks`
- `fix/token-expiration`
- `refactor/auth-middleware`
- `docs/update-readme`

---

## Commit Message Conventions

- `feat`: introduce new functionality
- `fix`: resolve a bug
- `docs`: update documentation
- `style`: update formatting
- `refactor`: improve existing code structure
- `chore`: maintain project configuration
- `test`: add or update tests

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start development server with hot-reload (`nodemon`) |
| `npm start` | Start production server |
| `npm test` | Run unit and integration test suites |

---

## Development Guidelines

- Follow the feature-based modular folder structure (`src/modules/<feature>`).
- Keep business logic inside `*.service.js` and HTTP request/response handling inside `*.controller.js`.
- Validate all incoming request payloads using Zod schemas before reaching controllers.
- Use standardized error classes (`appError`) so all errors pass cleanly through the global `errorHandler`.
- Protect restricted routes using `authenticate` and `authorize` RBAC middleware.
- Never commit `.env` files or sensitive credentials to the repository.
- Test endpoints thoroughly in Postman before opening a pull request.
- Use feature branches branched off `develop` for all development work.

---

## Current Project Status

The backend development environment, modular folder structure, and core authentication endpoints (registration, login, refresh token rotation, and logout) are established.

Additional modules (user profiles, internship tracks, and admin management) are actively being implemented according to project requirements.

---

## Development Team

StayMedia Internship Backend Development Team.
