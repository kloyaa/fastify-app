# Fastify + TypeScript Boilerplate

A production-ready boilerplate for building scalable APIs with Fastify, TypeScript, MongoDB, JWT authentication, and Role-Based Access Control (RBAC).

---

## Features

* **Framework**: Fastify with TypeScript (strict mode)
* **Database**: MongoDB with Mongoose ODM
* **Authentication**: JWT with access/refresh token strategy
* **Authorization**: RBAC with `basic` and `admin` roles (easily extensible)
* **API Documentation**: Swagger / OpenAPI integration
* **Containerization**: Docker and Docker Compose
* **Code Quality**: ESLint, Prettier, and TypeScript strict mode
* **Testing**: Jest with unit and integration tests
* **Security**: Helmet, CORS, rate limiting
* **Logging**: Pino with pretty printing in development

---

## Project structure

```
src/
├── config/       # Configuration files
├── controllers/  # Request handlers
├── middleware/   # Request middleware and guards
├── models/       # Mongoose models
├── routes/       # API routes
├── services/     # Business logic
├── types/        # TypeScript type definitions and enums
└── utils/        # Utility functions
```

---

## Getting started

### Prerequisites

* Node.js >= 18.x
* Yarn
* MongoDB (or Docker)
* Docker & Docker Compose (optional)

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd fastify-boilerplate
```

2. Install dependencies:

```bash
yarn install
```

3. Create environment file:

```bash
cp .env.example .env
# then edit .env with your configuration
```

---

## Development

Start the development server (uses `ts-node` / `ts-node-dev` or similar):

```bash
yarn dev
```

The API will be available at `http://localhost:3000` (or the port you set in `.env`).

---

## Docker

Build and run with Docker Compose:

```bash
yarn docker:build
yarn docker:up
```

Stop containers:

```bash
yarn docker:down
```

---

## Production

Build the TypeScript code and start the production server:

```bash
yarn build
yarn start:prod
```

---

## API documentation

When running in development, Swagger documentation is available at:

```
http://localhost:3000/documentation
```

---

## Authentication endpoints

```
POST   /api/auth/register   - Register new user
POST   /api/auth/login      - Login user
POST   /api/auth/refresh    - Refresh access token
POST   /api/auth/logout     - Logout user
GET    /api/auth/me         - Get current user (requires auth)
```

## User management endpoints

```
GET    /api/users           - Get all users (admin only)
GET    /api/users/:id       - Get user by ID
PUT    /api/users/:id       - Update user
DELETE /api/users/:id       - Delete user (admin only)
```

---

## Testing

Run tests:

```bash
yarn test
```

Run tests with coverage:

```bash
yarn test:coverage
```

---

## Scripts (example `package.json` scripts)

```json
{
  "scripts": {
    "dev": "ts-node-dev --respawn --transpile-only src/index.ts",
    "build": "tsc -p tsconfig.build.json",
    "start:prod": "node dist/index.js",
    "start": "node dist/index.js",
    "test": "jest",
    "test:coverage": "jest --coverage",
    "lint": "eslint . --ext .ts",
    "format": "prettier --write .",
    "docker:build": "docker-compose build",
    "docker:up": "docker-compose up -d",
    "docker:down": "docker-compose down"
  }
}
```

---

## Role-Based Access Control (RBAC)

The boilerplate includes two default roles:

* `basic` — standard user permissions
* `admin` — full administrative access

To add a new role:

1. Add the role to the `UserRole` enum in `src/types/user.types.ts`.
2. Update the role hierarchy in `src/middleware/rbac.middleware.ts` (or equivalent).
3. Apply role requirements to routes using `requireRole()`.

Example:

```ts
fastify.get('/admin-only',
  { preHandler: requireRole(UserRole.ADMIN) },
  controller.adminOnly
);
```

---

## Environment variables

See `.env.example` for all available configuration options. Key variables include:

* `JWT_ACCESS_SECRET` - Secret for access tokens
* `JWT_REFRESH_SECRET` - Secret for refresh tokens
* `MONGODB_URI` - MongoDB connection string
* `PORT` - Server port
* `NODE_ENV` - Environment (development/production)

**Security recommendations**:

* JWT secrets should be at least 32 characters long.
* Passwords must be hashed with `bcrypt` (or bcryptjs) and salted.
* Enable rate limiting in production.
* Restrict CORS to allowed origins.
* Validate environment variables at startup.

---

## Security & Best practices

* Keep secrets out of source control and use a secret manager for production.
* Use HTTPS in production.
* Regularly update dependencies and run `yarn audit`.
* Add monitoring and logging for production (e.g., Sentry, Logflare).

---

## License

MIT

---

## Next steps / Project initialization checklist

1. Initialize the project (example):

```bash
mkdir fastify-boilerplate
cd fastify-boilerplate
yarn init -y
```

2. Copy file contents into their respective locations.
3. Install dependencies:

```bash
yarn install
```

4. Set up environment variables:

```bash
cp .env.example .env
# Edit .env with your configuration
```

5. Start MongoDB (if not using Docker):

```bash
mongod --dbpath /path/to/data
```

6. Run the development server:

```bash
yarn dev
```

---

If you'd like, I can also generate:

* a complete `package.json` and `tsconfig.json` setup,
* example `src/index.ts`, auth controller, user model, and RBAC middleware,
* Dockerfile and docker-compose.yml.

Tell me which files you'd like next.
