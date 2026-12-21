# Flight Management System (FMS) — Full Stack

Angular frontend + Spring Boot backend for managing flights, airports, schedules and bookings, with JWT login and admin/user roles.

| Part | Where | URL |
|---|---|---|
| Frontend (Angular 16) | `client/fms` in this repo | http://localhost:4200 |
| Backend (canonical, maintained) | [Rajashekar-582/FMS](https://github.com/Rajashekar-582/FMS) | http://localhost:8081 |
| Backend (original training copy) | `server/FMS-2` in this repo | — (see note below) |

> **Canonical backend:** use the **FMS** repository backend (JWT auth, CORS for the Angular dev server, Swagger UI, tests, Docker Compose). `server/FMS-2` is the older training copy kept for reference; the frontend is aligned to the FMS backend API. The frontend base URL lives in one place: `client/fms/src/environments/environment.ts` (`apiUrl: 'http://localhost:8081'`).

## Demo

🎬 [Watch the demo video](docs/fms-demo-v2.mp4) (39s walkthrough: home → login → flights → booking → admin)

| Home | Login |
|---|---|
| ![Home](docs/screenshots/home.png) | ![Login](docs/screenshots/login.png) |

| Flights | Admin panel |
|---|---|
| ![Flights](docs/screenshots/flights.png) | ![Admin panel](docs/screenshots/admin.png) |


## Run full stack

### 1. Backend (FMS repo)

```bash
git clone https://github.com/Rajashekar-582/FMS.git
cd FMS/FMS
cp .env.example .env        # set DB_PASSWORD, JWT_SECRET (openssl rand -base64 48)
                            # optional: FMS_ADMIN_EMAIL / FMS_ADMIN_PASSWORD to create an admin
docker compose up --build   # MySQL + API on http://localhost:8081
# or, with local MySQL + JDK 17:  export $(grep -v '^#' .env | xargs) && ./mvnw spring-boot:run
```

Swagger UI: http://localhost:8081/swagger-ui.html

### 2. Frontend (this repo)

```bash
cd client/fms
npm install
npx ng serve                # http://localhost:4200
```

### 3. Test the login flow

1. Open http://localhost:4200 → **Sign up** → register with name, email, phone, password (≥6 chars).
2. **Log in** with the same email/password. The app stores the JWT and sends it as `Authorization: Bearer <token>` on every API call.
3. Regular users land on the user panel (bookings); the admin account (created via `FMS_ADMIN_PASSWORD`) lands on the admin panel (flights, airports, users).

## How frontend and backend connect

- `POST /sign-up` `{name, email, password}` · `POST /authenticate` `{email, password}` → `{jwtToken, email, userRole}`
- `/api/admin/**` — airports, flights, schedules, users · `/api/user/**` — bookings, scheduled flights (all JWT-authenticated)
- Backend CORS allows the Angular dev origin `http://localhost:4200`.

## Tech stack

Angular 16 · TypeScript · Bootstrap 5 · Spring Boot 3.2 · Spring Security + JWT · MySQL 8

## Author

**Rajashekar Nerella** — Data Engineer, Hyderabad

- Portfolio: https://rajashekar-582.github.io/nerella/
- LinkedIn: https://www.linkedin.com/in/nerellarajashekar/
- GitHub: https://github.com/Rajashekar-582
