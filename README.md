# Bluebell Secure AI Sales OS

Enterprise-grade CRM platform with AI automation, designed for builders and office space vendors.

## Security Features

### Two-Factor Authentication (2FA)
- **TOTP-based**: Compatible with Google Authenticator, Microsoft Authenticator, Authy
- **Backup recovery codes**: 10 one-time use codes generated on 2FA setup
- **Login flow**: Password → OTP Verification → Access Granted
- **Rate-limited**: OTP attempts are rate-limited to prevent brute force

### Role-Based Access Control (RBAC)
Six user roles with granular permissions:
- **Super Admin**: Full system control, export, audit logs
- **Admin**: User management, reports, security monitoring
- **Sales Manager**: Team performance, lead assignment, deal tracking
- **Sales Agent**: Assigned leads only, no export capability
- **Finance**: Invoices, payments, financial reports
- **Auditor**: Read-only access to reports and audit logs

### Security Monitoring
- Activity logging for all user actions
- Suspicious activity detection (rapid access, scraping patterns)
- Login alerts for new/unregistered devices
- IP change detection during active sessions
- Auto account lockout after 10 failed login attempts

### Session Security
- JWT-based sessions with configurable expiration
- Refresh token rotation
- Session invalidation on logout
- IP and device tracking per session

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL with Prisma ORM |
| Authentication | JWT, bcrypt, speakeasy (TOTP) |
| Frontend | React, TypeScript |
| Security | Helmet, CORS, Rate Limiting |

## Project Structure

```
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma      # Database schema
│   │   └── seed.ts             # Sample data seeder
│   └── src/
│       ├── config/             # App configuration
│       ├── controllers/        # Request handlers
│       ├── middleware/          # Auth, rate limiting
│       ├── routes/             # API route definitions
│       ├── services/           # Business logic
│       ├── types/              # TypeScript types
│       └── server.ts           # Express app entry
├── frontend/
│   └── src/
│       ├── contexts/           # React context (Auth)
│       ├── pages/              # Login, Dashboard, 2FA Setup
│       └── services/           # API client
```

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login (step 1: password) |
| POST | `/api/auth/verify-otp` | Login (step 2: OTP) |
| POST | `/api/auth/2fa/setup` | Initialize 2FA setup |
| POST | `/api/auth/2fa/verify-setup` | Confirm 2FA with code |
| POST | `/api/auth/2fa/disable` | Disable 2FA |
| POST | `/api/auth/refresh` | Refresh access token |
| POST | `/api/auth/logout` | Logout session |
| GET | `/api/auth/me` | Get current user |

### Security
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/security/logs` | Activity logs (admin) |
| GET | `/api/security/alerts` | Security alerts (admin) |
| POST | `/api/security/alerts/:id/resolve` | Resolve alert |
| GET | `/api/security/sessions` | Active sessions |
| DELETE | `/api/security/sessions/:id` | Terminate session |

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env  # Configure database URL and secrets
npx prisma migrate dev
npx prisma db seed
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

### Default Login
- Email: `admin@bluebell.com`
- Password: `Admin@123456`

## Login Flow

```
User enters email + password
        │
        ├── Invalid credentials → Error + increment failed attempts
        │                          └── 10 failures → Account locked (30 min)
        │
        ├── 2FA disabled → JWT tokens issued → Dashboard
        │
        └── 2FA enabled → Temp token issued
                │
                └── User enters OTP from authenticator app
                        │
                        ├── Valid → JWT tokens issued → Dashboard
                        ├── Invalid → Error (rate limited)
                        └── Backup code → JWT tokens (code consumed)
```
