# Platform-Backend

Audoclyphia Platform Backend — a comprehensive service layer for project management, authentication, repository synchronization, and notification handling.

![npm](https://img.shields.io/npm/v/Platform-Backend.svg?logo=npm)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-yellow.svg?logo=javascript)
![Node.js](https://img.shields.io/badge/Node.js-22-green.svg?logo=node.js)
![Express](https://img.shields.io/badge/Express-5.2.1-blue.svg?logo=express)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED.svg?logo=docker)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-336791.svg?logo=postgresql)
![RabbitMQ](https://img.shields.io/badge/RabbitMQ-Message--Queue-FF6600.svg?logo=rabbitmq)

The Platform-Backend is a Node.js service that provides the core API for the Audoclyphia platform. It handles user authentication and authorization (including OAuth with GitHub and Google), project and repository management, GitHub installation integration, invitation workflows, notifications, and real-time WebSocket communication. The service uses PostgreSQL for persistence, RabbitMQ for asynchronous messaging, and JWT for token-based authentication.

---

## Overview

The Platform-Backend serves as the central API service for the Audoclyphia platform. It exposes a RESTful API under the `/api` prefix and manages the lifecycle of users, projects, repositories, and integrations with external services like GitHub and Google.

The backend is structured as an Express.js application with a modular architecture organized into controllers, services, models, middleware, routes, utilities, and message queue consumers.

### Main Components

| Component | Location | Purpose |
|---|---|---|
| **Entry Point** | `app/index.js` | Bootstraps the server, connects to the database, and starts message queue consumers |
| **Server Setup** | `app/server.js` | Configures Express, middleware (CORS, JSON parsing), and route mounting |
| **Route Index** | `app/routes/index.js` | Central router that mounts all sub-routers under `/api` |
| **Controllers** | `app/controllers/` | Handle HTTP request/response logic for each domain |
| **Services** | `app/service/` | Business logic layer (auth, projects, repositories, OAuth, email, WebSocket, etc.) |
| **Models** | `app/models/` | Database interaction and data access for entities |
| **Middleware** | `app/middleware/` | Cross-cutting concerns: authentication, CORS, error handling, rate limiting, validation |
| **Utilities** | `app/utils/` | Shared helpers: JWT, encryption, logging, response formatting, validation |
| **Consumers** | `app/consumers/` | RabbitMQ message consumers for platform sync and repository state updates |
| **Config** | `app/config/` | Environment variables, database connection, OAuth settings, and constants |

### Route Prefixes

All API routes are mounted under `/api`:

- `/api/auth` — User authentication (signup, login, logout, profile, token refresh)
- `/api/oauth` — OAuth authentication with GitHub and Google
- `/api/projects` — Project CRUD, member management, and repository association
- `/api/repositories` — Repository retrieval and management
- `/api/github` — GitHub installation management
- `/api/internal` — Internal service communication (language validation notifications)
- `/api/invitations` — Project invitation management
- `/api/notifications` — User notification management
- `/api/health` — Health check endpoint

<!-- diagram_key: architecture_system_architecture_overview -->
```mermaid
flowchart TB
    user([End User]) -->|HTTPS| gateway{{API Gateway}}
    
    subgraph Backend_Services [Backend Services]
        gateway --> auth[Auth Service]
        gateway --> logic[Core Logic]
    end
    
    subgraph Storage_Tier [Storage Tier]
        auth --> session[(Redis)]
        logic --> db[(PostgreSQL)]
    end
```

---

## Features

- **User Authentication & Authorization** — Full signup/login/logout flow with JWT access and refresh tokens. Supports email/password and OAuth (GitHub, Google) authentication.
- **Project Management** — Create, update, delete, and retrieve projects with role-based member management (add, remove, update roles).
- **Repository Management** — Associate repositories with projects, retrieve repository metadata, manage documentation configurations, and sync repository state.
- **GitHub Integration** — Manage GitHub installations, link installations to users, and handle repository synchronization via message queues.
- **OAuth Support** — Built-in OAuth flows for GitHub and Google with token exchange and account creation.
- **Notification System** — Create, retrieve, and mark notifications as read. Supports internal language-validation notifications.
- **Project Invitations** — Generate, verify, and accept project invitations via unique tokens.
- **Real-time Communication** — WebSocket support for real-time messaging and connection management.
- **Message Queue Processing** — RabbitMQ consumers for platform synchronization requests and repository state updates (pending → indexing → generating → indexed).
- **Rate Limiting** — Configurable rate limiting middleware to prevent abuse and ensure service stability.
- **Request Validation** — Middleware-based request payload validation for data integrity and security.
- **Error Handling** — Centralized error handler and 404 handler with structured error responses.
- **Docker Support** — Multi-stage Docker build with health checks for production deployment.

---

## Requirements

- **Node.js** 22 or higher
- **npm** (Node package manager)
- **PostgreSQL** database (connection via `DATABASE_URL`)
- **RabbitMQ** instance (connection via `RABBITMQ_URL`, default `amqp://localhost:5672`)
- **Docker** (optional, for containerized deployment)

### Required Environment Variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret key for JWT token signing |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |
| `GITHUB_CLIENT_ID` | GitHub OAuth client ID |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth client secret |

### Optional Environment Variables

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | Server port |
| `NODE_ENV` | `development` | Environment mode |
| `FRONTEND_URL` | `http://localhost:5173` | Frontend URL for CORS |
| `RABBITMQ_URL` | `amqp://localhost:5672` | RabbitMQ connection URL |
| `MQ_INTEGRATION_QUEUE` | `audoc_integration` | Integration queue name |
| `MQ_INDEXING_QUEUE` | `audoc_indexing` | Indexing queue name |
| `MQ_PLATFORM_SYNC_QUEUE` | `audoc_platform_sync` | Platform sync queue name |
| `MQ_AUDOC_BACKEND_QUEUE` | `audoc_backend` | Backend queue name |
| `MQ_DEAD_LETTER_QUEUE` | `audoc_dead_letter` | Dead letter queue name |
| `INTERNAL_SERVICE_TOKEN` | `""` | Token for internal service authentication |
| `JWT_ACCESS_SECRET` | Falls back to `JWT_SECRET` | Access token secret |
| `JWT_REFRESH_SECRET` | Falls back to `JWT_SECRET` | Refresh token secret |
| `JWT_EXPIRES_IN` | `7d` | Access token expiration |
| `JWT_REFRESH_EXPIRES_IN` | `30d` | Refresh token expiration |

---

## Installation

### From Source

```bash
# Clone the repository
git clone https://github.com/Audoclyphia/Platform-Backend.git
cd Platform-Backend

# Install dependencies
npm ci

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration values
```

### Docker

```bash
# Build the Docker image
docker build -t platform-backend .

# Run the container
docker run -p 3001:3001 --env-file .env platform-backend
```

The Dockerfile uses a multi-stage build with `node:22-alpine` and exposes port `3001` by default. A health check is configured to poll `/api/health` every 30 seconds.

---

## Quick Start

1. **Install dependencies:**

```bash
npm ci
```

2. **Configure environment variables** — create a `.env` file with the required variables listed in the [Requirements](#requirements) section.

3. **Start the development server:**

```bash
npm run dev
```

4. **Verify the server is running:**

```bash
curl http://localhost:3000/api/health
```

Expected response:

```json
{
  "success": true,
  "message": "Server is healthy"
}
```

5. **Register a new user:**

```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "securepassword"}'
```

---

## Usage

### Authentication

The platform supports multiple authentication methods. All protected endpoints require a valid JWT access token in the `Authorization: Bearer <token>` header.

**Signup (email/password):**

```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "securepassword"}'
```

**Login:**

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "securepassword"}'
```

**Refresh Token:**

```bash
curl -X POST http://localhost:3000/api/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{"refreshToken": "<refresh_token>"}'
```

**Get User Profile:**

```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer <access_token>"
```

### OAuth Authentication

**GitHub Login:**

```bash
curl -X POST http://localhost:3000/api/oauth/github/login \
  -H "Content-Type: application/json" \
  -d '{"code": "<oauth_code>"}'
```

**Google Login:**

```bash
curl -X POST http://localhost:3000/api/oauth/google/login \
  -H "Content-Type: application/json" \
  -d '{"code": "<oauth_code>"}'
```

### Project Management

**Create a Project:**

```bash
curl -X POST http://localhost:3000/api/projects \
  -H "Authorization: Bearer <access_token>" \
  -H "Content-Type: application/json" \
  -d '{"name": "My Project", "description": "A test project"}'
```

**Get a Project:**

```bash
curl -X GET http://localhost:3000/api/projects/<projectId> \
  -H "Authorization: Bearer <access_token>"
```

**Add a Member to a Project:**

```bash
curl -X POST http://localhost:3000/api/projects/<projectId>/members \
  -H "Authorization: Bearer <access_token>" \
  -H "Content-Type: application/json" \
  -d '{"userId": "<user_id>", "role": "member"}'
```

### Repository Management

**List Repositories for a Project:**

```bash
curl -X GET http://localhost:3000/api/projects/<projectId>/repos \
  -H "Authorization: Bearer <access_token>"
```

**Get Repository Configuration:**

```bash
curl -X GET http://localhost:3000/api/projects/<projectId>/repos/<repoId>/config \
  -H "Authorization: Bearer <access_token>"
```

### GitHub Installations

**List User Installations:**

```bash
curl -X GET http://localhost:3000/api/github/installations \
  -H "Authorization: Bearer <access_token>"
```

**Link an Installation:**

```bash
curl -X POST http://localhost:3000/api/github/installations \
  -H "Authorization: Bearer <access_token>" \
  -H "Content-Type: application/json" \
  -d '{"installationId": "<installation_id>"}'
```

### Notifications

**Mark Notification as Read:**

```bash
curl -X PATCH http://localhost:3000/api/notifications/<notificationId>/read \
  -H "Authorization: Bearer <access_token>"
```

---

## Architecture

The application follows a layered architecture pattern:

<!-- diagram_key: class_authentication_authorization_classes -->
```mermaid
classDiagram
    %% Authentication & Authorization Classes
    direction TB

    namespace models {
        class User {
            %% Auth domain entity representing user accounts
        }
        class OAuthProvider {
            %% Stores OAuth provider tokens and linked accounts
        }
        class RefreshToken {
            %% Manages refresh tokens for session persistence
        }
    }

    namespace controllers {
        class AuthController {
            %% Handles signup, login, logout, token refresh
        }
        class OAuthController {
            %% Manages OAuth provider login and token exchange
        }
    }

    namespace services {
        class AuthService {
            %% Business logic for authentication flows
        }
        class OAuthService {
            %% Handles OAuth provider integration and token management
        }
    }

    namespace middleware {
        class AuthMiddleware {
            %% Validates JWT tokens and user access
        }
    }

    namespace utils {
        class JwtUtils {
            %% Creates and verifies JSON Web Tokens
        }
        class EncryptionUtils {
            %% Handles password hashing and verification
        }
    }

    %% Relationships based on typical auth flows
    AuthController --> AuthService : delegates auth logic
    AuthController --> AuthMiddleware : uses for validation
    AuthController --> JwtUtils : generates tokens
    AuthController --> EncryptionUtils : verifies passwords

    OAuthController --> OAuthService : delegates OAuth logic
    OAuthController --> AuthMiddleware : uses for validation
    OAuthController --> JwtUtils : generates tokens

    AuthService --> User : creates/authenticates users
    AuthService --> RefreshToken : manages token lifecycle
    AuthService --> JwtUtils : creates tokens
    AuthService --> EncryptionUtils : handles passwords

    OAuthService --> OAuthProvider : manages provider accounts
    OAuthService --> User : links OAuth accounts to users
    OAuthService --> JwtUtils : creates tokens
```

<!-- diagram_key: class_project_repository_management_classes -->
```mermaid
classDiagram
    direction TB
    
    %% Group: Domain models (from app/models/)
    namespace models {
        %% source: Context #1 - app/models/Project.js
        class Project
        
        %% source: Context #1 - app/models/ProjectMember.js
        class ProjectMember
        
        %% source: Context #1 - app/models/ProjectInvitation.js
        class ProjectInvitation
        
        %% source: Context #1 - app/models/Repository.js
        class Repository
        
        %% source: Context #1 - app/models/GitHubInstallation.js
        class GitHubInstallation
    }
    
    %% Group: Services (from app/service/)
    namespace services {
        %% source: Context #1 - app/service/projectService.js
        class ProjectService
        
        %% source: Context #1 - app/service/repositoryService.js
        class RepositoryService
        
        %% source: Context #5 - RabbitMQService class definition
        class RabbitMQService {
            +connect()$
            +publishProjectCreatedEvent(payload, options)$
            +publishRepositoryAddedEvent(payload, options)$
            +publishRepositoryRemovedEvent(payload, options)$
            +publishProjectDeletedEvent(payload, options)$
            +consumeBackendQueue(handler, options)$
            +consumePlatformSync(handler, options)$
            +decodeProtobufMessage(buffer, messageType)$
            +close()$
            +stopConsuming(queue)$
        }
    }
    
    %% Group: Controllers (from app/controllers/)
    namespace controllers {
        %% source: Context #1 - app/controllers/projectController.js
        class ProjectController
        
        %% source: Context #1 - app/controllers/repositoryController.js
        class RepositoryController
        
        %% source: Context #1 - app/controllers/invitationController.js
        class InvitationController
        
        %% source: Context #1 - app/controllers/githubController.js
        class GitHubController
    }
    
    %% Model relationships (inferred from cluster descriptions)
    %% source: Context #2 - Cluster_15, Cluster_24
    Project "1" -- "0..*" ProjectMember : has members
    
    %% source: Context #2 - Cluster_19
    Project "1" -- "0..*" ProjectInvitation : has invitations
    
    %% source: Context #2 - Cluster_10, Cluster_8
    Project "1" -- "0..*" Repository : has repositories
    
    %% source: Context #2 - Cluster_1, Cluster_13
    Repository "0..*" --> "0..1" GitHubInstallation : associated with
    
    %% Controller to Service dependencies
    %% source: Context #2 - Cluster_8, Cluster_5
    ProjectController ..> ProjectService : uses
    ProjectService ..> Project : manages
    RepositoryController ..> RepositoryService : uses
    RepositoryService ..> Repository : manages
    InvitationController ..> ProjectInvitation : manages
    GitHubController ..> GitHubInstallation : manages
    
    %% RabbitMQ message queue dependencies
    %% source: Context #5 - RabbitMQService methods
    %% source: Context #2 - Cluster_3
    RabbitMQService ..> Project : publishes events
    RabbitMQService ..> Repository : publishes events
```

### Request Flow

1. Incoming HTTP requests are processed by Express middleware (CORS, JSON parsing, rate limiting).
2. Routes are mounted under `/api` via `app/routes/index.js`.
3. Controllers handle request parsing and response formatting.
4. Services contain business logic and interact with models.
5. Models execute database queries against PostgreSQL.
6. The error handler middleware (`app/middleware/errorHandler.js`) catches unhandled errors and returns structured responses.

### Authentication Sequence

<!-- diagram_key: sequence_user_authentication_sequence -->
```mermaid
sequenceDiagram
    %% source: Context #1 (repository overview)
    %% source: Context #7 (Semantic Search Results)
    %% source: Context #8 (Code Graph Data)
    %% source: Context #1 (file list)
    %% source: Context #7 (OAuth endpoints)
    %% source: Context #1 (file list for controllers and services)
    %% source: Context #1 (file list for models)
    %% source: Context #1 (file list for utils)
    %% source: Context #7 (OAuthProvider model functions)
    %% source: Context #8 (auth routes endpoints)

    participant User as "User"
    participant OAuthRoutes as "OAuth Routes"
    participant AuthRoutes as "Auth Routes"
    participant OAuthController as "OAuth Controller"
    participant AuthController as "Auth Controller"
    participant OAuthService as "OAuth Service"
    participant AuthService as "Auth Service"
    participant Models as "Models (User#59; OAuthProvider#59; RefreshToken)"
    participant JWTUtil as "JWT Utility"

    %% OAuth Login Flow (GitHub/Google)
    note over User, JWTUtil: OAuth Login Flow (GitHub or Google)
    alt GitHub Login
        User->>OAuthRoutes: POST /github/login
        OAuthRoutes->>OAuthController: handleGitHubLogin
        OAuthController->>OAuthService: loginWithGitHub
        OAuthService->>Models: findOrCreateUser
        Models-->>OAuthService: user
        OAuthService->>Models: findOrCreateOAuthProvider
        Models-->>OAuthService: oauthProvider
        OAuthService->>JWTUtil: generateTokens
        JWTUtil-->>OAuthService: tokens
        OAuthService-->>OAuthController: tokens
        OAuthController-->>OAuthRoutes: tokens
        OAuthRoutes-->>User: tokens
    else Google Login
        User->>OAuthRoutes: POST /google/login
        OAuthRoutes->>OAuthController: handleGoogleLogin
        OAuthController->>OAuthService: loginWithGoogle
        OAuthService->>Models: findOrCreateUser
        Models-->>OAuthService: user
        OAuthService->>Models: findOrCreateOAuthProvider
        Models-->>OAuthService: oauthProvider
        OAuthService->>JWTUtil: generateTokens
        JWTUtil-->>OAuthService: tokens
        OAuthService-->>OAuthController: tokens
        OAuthController-->>OAuthRoutes: tokens
        OAuthRoutes-->>User: tokens
    end

    %% Token Refresh Flow
    note over User, JWTUtil: Token Refresh Flow
    User->>AuthRoutes: POST /auth/refresh
    AuthRoutes->>AuthController: handleRefreshToken
    AuthController->>AuthService: refreshToken
    AuthService->>Models: findRefreshToken
    Models-->>AuthService: refreshToken
    AuthService->>JWTUtil: generateAccessToken
    JWTUtil-->>AuthService: accessToken
    AuthService-->>AuthController: accessToken
    AuthController-->>AuthRoutes: accessToken
    AuthRoutes-->>User: accessToken

    %% Logout Flow
    note over User, JWTUtil: Logout Flow
    User->>AuthRoutes: POST /auth/logout
    AuthRoutes->>AuthController: handleLogout
    AuthController->>AuthService: logout
    AuthService->>Models: revokeRefreshToken
    Models-->>AuthService: success
    AuthService-->>AuthController: success
    AuthController-->>AuthRoutes: success
    AuthRoutes-->>User: success

    %% Note: The diagram covers OAuth login (GitHub/Google), token refresh, and logout
    %% Participants are grounded in repository context files
    %% Models include User, OAuthProvider, RefreshToken from context #1 file list
    %% JWT utility from context #1 file list (app/utils/jwt.js)
    %% Services: authService.js, oauthService.js from context #1 file list
    %% Controllers: authController.js, oauthController.js from context #1 file list
    %% Routes: oauth.routes.js, auth.routes.js from context #1 file list
```

### Project Invitation Sequence

<!-- diagram_key: sequence_project_invitation_sequence -->
```mermaid
sequenceDiagram
    %% Title: Project Invitation Sequence
    %% Source: Repository context - Platform-Backend
    %% Scope: Project invitation flow including creating invitations, sending notifications, and accepting invites

    autonumber

    %% Participants grounded in repository context
    participant Client as "Client"
    participant InvRoutes as "Invitation Routes"
    participant InvController as "Invitation Controller"
    participant InvModel as "ProjectInvitation Model"
    participant EmailService as "Email Service"
    participant ProjMember as "ProjectMember Model"

    %% Flow 1: Creating an Invitation
    Client->>InvRoutes: POST /invitations
    activate InvRoutes
    InvRoutes->>InvController: createInvitation()
    activate InvController

    %% InvController creates invitation in database
    InvController->>InvModel: create invitation
    activate InvModel
    InvModel-->>InvController: invitation created
    deactivate InvModel

    %% InvController sends notification via email
    InvController->>EmailService: sendInvitationEmail()
    activate EmailService
    EmailService-->>InvController: notification sent
    deactivate EmailService

    InvController-->>InvRoutes: invitation created
    deactivate InvController
    InvRoutes-->>Client: success response
    deactivate InvRoutes

    %% Flow 2: Accepting an Invitation
    Client->>InvRoutes: POST /invitations/accept
    activate InvRoutes
    InvRoutes->>InvController: acceptInvitation()
    activate InvController

    %% InvController validates invitation token
    InvController->>InvModel: find invitation by token
    activate InvModel
    InvModel-->>InvController: invitation found
    deactivate InvModel

    %% InvController adds user to project
    InvController->>ProjMember: addMember()
    activate ProjMember
    ProjMember-->>InvController: member added
    deactivate ProjMember

    %% InvController updates invitation status
    InvController->>InvModel: update invitation status
    activate InvModel
    InvModel-->>InvController: status updated
    deactivate InvModel

    InvController-->>InvRoutes: invitation accepted
    deactivate InvController
    InvRoutes-->>Client: success response
    deactivate InvRoutes

    %% Notes for key decisions
    note right of EmailService: Sends email notification to invited user
    note right of ProjMember: Adds user as project member
    note right of InvModel: Stores invitation with unique token
```

### Repository Synchronization Sequence

<!-- diagram_key: sequence_repository_synchronization_sequence -->
```mermaid
sequenceDiagram
    autonumber
    %% Diagram shows repository synchronization flow
    %% Source: context #1 (entry point), #5 (RabbitMQService), #8 (service functions) and cluster descriptions.
    
    %% Participants based on context:
    %% GitHubIntegrationService - external actor that sends sync requests (context #1, cluster #30)
    %% platformSyncConsumer - consumer for platform sync requests (context #1, cluster #30)
    %% backendQueueConsumer - consumer for repository state updates (context #1, cluster #28)
    %% RabbitMQService - message queue service (context #5)
    %% repositoryService - service for repository operations (context #8)
    
    participant GH_Integration as GitHub Integration Service
    participant Platform_Sync as platformSyncConsumer
    participant Backend_Queue as backendQueueConsumer
    participant MQ_Service as RabbitMQService
    participant Repo_Service as repositoryService
    
    %% Start of server initialization (context #1) - shown as note, not messages
    note over MQ_Service,Repo_Service: Server starts and initializes consumers (context #1)
    
    %% Flow 1: Platform Sync Request from GitHub Integration Service (context #1, cluster #30)
    GH_Integration->>MQ_Service: PlatformSyncRequest message
    MQ_Service->>Platform_Sync: deliver consumed message
    %% Processing the sync request (context #1: "This listens for PlatformSyncRequest messages")
    Platform_Sync->>Repo_Service: process sync request
    Repo_Service-->>Platform_Sync: sync result
    Platform_Sync->>MQ_Service: publish acknowledgement
    MQ_Service->>GH_Integration: deliver acknowledgement
    
    %% Flow 2: Repository State Updates (context #1, cluster #28)
    %% Note: The indexing pipeline/multi-agent system is not explicitly named as a participant
    %% but is referenced in comments and cluster descriptions.
    note over Backend_Queue: Receives RepositoryStateUpdate from indexing pipeline
    Backend_Queue->>MQ_Service: consume backend queue message
    MQ_Service->>Backend_Queue: deliver RepositoryStateUpdate
    Backend_Queue->>Repo_Service: update repository state
    Repo_Service-->>Backend_Queue: state updated
```

### Notification Handling Sequence

<!-- diagram_key: sequence_notification_handling_sequence -->
```mermaid
sequenceDiagram
    %% Participants
    actor User as "User"
    participant Routes as "notificationRoutes"
    participant Controller as "notificationController"
    participant Model as "Notifications"

    note over User, Model: Notification Handling Flow

    %% Flow 1: Mark notification as read
    User->>Routes: PATCH /notifications/:notificationId/read
    activate Routes
    Routes->>Controller: handleMarkRead(notificationId)
    activate Controller
    Controller->>Model: markNotificationAsRead(userId, notificationId)
    activate Model
    Model-->>Controller: success
    deactivate Model
    Controller-->>Routes: 200 OK
    deactivate Controller
    Routes-->>User: success response
    deactivate Routes

    %% Flow 2: Retrieve notifications for user
    User->>Routes: GET /notifications
    activate Routes
    Routes->>Controller: handleGetNotifications(userId)
    activate Controller
    Controller->>Model: getNotificationsForUser(userId)
    activate Model
    Model-->>Controller: notifications array
    deactivate Model
    Controller-->>Routes: 200 OK with notifications
    deactivate Controller
    Routes-->>User: notifications list
    deactivate Routes

    %% Flow 3: Create notification
    User->>Routes: POST /notifications
    activate Routes
    Routes->>Controller: handleCreateNotification(payload)
    activate Controller
    Controller->>Model: createNotification(userId, type, message, data)
    activate Model
    Model-->>Controller: created notification
    deactivate Model
    Controller-->>Routes: 201 Created
    deactivate Controller
    Routes-->>User: created notification
    deactivate Routes
```

### Message Queue Consumers

The backend starts two RabbitMQ consumers on startup:

- **Platform Sync Consumer** (`app/consumers/platformSyncConsumer.js`) — Listens for `PlatformSyncRequest` messages from the GitHub Integration Service.
- **Backend Queue Consumer** (`app/consumers/backendQueueConsumer.js`) — Listens for `RepositoryStateUpdate` messages from the indexing pipeline and multi-agent system (pending → indexing → generating → indexed).

Both consumers are non-fatal on failure — the server continues to run if they cannot start.

### WebSocket Service

The `app/service/webSocketService.js` module initializes WebSocket connections on the HTTP server, enabling real-time communication with clients.

---

## API Reference

For the complete API reference including all endpoints, request/response schemas, and authentication details, refer to the [`api_documentation.yaml`](api_documentation.yaml) file.

For high-level API patterns, authentication flow, request/response conventions, and integration examples, see the [API Design & Integration Guide](API.md).

---

## 📚 Additional Documentation

For more detailed information, see the following documentation:

- [System Architecture Overview](ARCHITECTURE.md) - Provides a high-level understanding of the backend's structure, components, and data flow. Essential for onboarding developers and system maintenance.
- [Development & Contribution Guidelines](CONTRIBUTING.md) - Guides developers on setup, coding standards, testing, and contribution workflow. Important for maintaining code quality and collaboration.
- [API Design & Integration Guide](API.md) - Describes high-level API patterns, authentication flow, request/response conventions, and integration examples. Helps frontend and third-party developers understand how to interact with the backend.
- [API Documentation](api_documentation.yaml) - Generated API reference file

---

## Diagrams

The following diagrams provide visual representations of the system architecture, class structures, and interaction sequences:

- [System Architecture Overview](docs/architecture_system_architecture_overview.mmd) — High-level system architecture showing components and data flow.
- [Authentication & Authorization Classes](docs/class_authentication_authorization_classes.mmd) — Class structure for authentication and authorization components.
- [Project & Repository Management Classes](docs/class_project_repository_management_classes.mmd) — Class structure for project and repository management components.
- [User Authentication Sequence](docs/sequence_user_authentication_sequence.mmd) — Sequence diagram for user authentication flow.
- [Project Invitation Sequence](docs/sequence_project_invitation_sequence.mmd) — Sequence diagram for project invitation flow.
- [Repository Synchronization Sequence](docs/sequence_repository_synchronization_sequence.mmd) — Sequence diagram for repository synchronization flow.
- [Notification Handling Sequence](docs/sequence_notification_handling_sequence.mmd) — Sequence diagram for notification handling flow.

openapi: 3.0.3
info:
  title: API Documentation
  description: Auto-generated API documentation
  version: 1.0.0
paths:
  /logout:
    post:
      summary: User logout endpoint
      description: Performs user logout by invalidating session tokens. Based on limited
        code snippets.
      operationId: logoutUser
      tags:
      - Authentication
      responses:
        '200':
          description: Success
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required:
              - refreshToken
              properties:
                refreshToken:
                  type: string
                  description: Refresh token for logout
            example:
              refreshToken: sample_refresh_token
  /me:
    get:
      summary: Retrieve authenticated user profile
      description: Returns the profile of the currently authenticated user.
      operationId: getMe
      tags:
      - User
      responses:
        '200':
          description: Success
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
    patch:
      summary: Update user profile
      description: Updates current user profile with payload validation. Requires
        authentication.
      operationId: updateMe
      tags:
      - User
      responses:
        '200':
          description: Profile updated successfully
        '400':
          description: Invalid request payload
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required:
              - profileUpdate
              properties:
                profileUpdate:
                  type: object
                  description: Placeholder for profile update data (schema not fully
                    defined due to limited context)
            example:
              profileUpdate: {}
  /refresh:
    post:
      summary: Handles user refresh token request.
      description: Endpoint to refresh user authentication token.
      operationId: refreshToken
      tags:
      - Auth
      responses:
        '200':
          description: Success
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required:
              - refreshToken
              properties:
                refreshToken:
                  type: string
                  description: Refresh token value
            example:
              refreshToken: example-refresh-token
  /login:
    post:
      summary: Handles user login
      description: Authenticates a user by validating credentials against the system.
      operationId: userLogin
      tags:
      - Authentication
      responses:
        '200':
          description: Login successful
        '400':
          description: Invalid request parameters
        '401':
          description: Authentication failed
        '500':
          description: Internal server error
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required:
              - email
              - password
              properties:
                email:
                  type: string
                  description: User email or username for authentication
                password:
                  type: string
                  description: User password for authentication
            example:
              email: user@example.com
              password: password123
  /signin:
    post:
      summary: Handles user signin
      description: Authenticates user with credentials via POST request. Schema inferred.
      operationId: signin
      tags:
      - Authentication
      responses:
        '200':
          description: Success
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required:
              - email
              - password
              properties:
                email:
                  type: string
                  description: User email address
                password:
                  type: string
                  description: User password
            example:
              email: user@example.com
              password: securepassword
  /register:
    post:
      summary: Register a new user
      description: Creates a new user account with provided credentials.
      operationId: registerUser
      tags:
      - Authentication
      responses:
        '200':
          description: User registered successfully
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required:
              - email
              - password
              properties:
                email:
                  type: string
                  description: User email address
                password:
                  type: string
                  description: User password
            example:
              email: user@example.com
              password: securepassword
  /signup:
    post:
      summary: Handles user signup via POST request
      description: User registration endpoint. Request body validation required. Schema
        not fully detailed in context.
      operationId: signupUser
      tags:
      - Authentication
      responses:
        '200':
          description: Signup successful
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: []
              properties: {}
  /installations:
    post:
      summary: Link or create GitHub installation
      description: Handles POST requests to /installations for linking installations.
      operationId: linkInstallation
      tags:
      - Installations
      responses:
        '200':
          description: Success
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: []
              properties: {}
    get:
      summary: List user installations
      description: Retrieves a list of installations for the authenticated user.
      operationId: listUserInstallations
      tags:
      - installations
      responses:
        '200':
          description: Success
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      parameters:
      - name: Authorization
        in: header
        required: true
        schema:
          type: string
        description: Bearer token for authentication
  /health:
    get:
      summary: Health check endpoint
      description: Checks and returns the server health status
      operationId: healthCheck
      tags:
      - Health
      responses:
        '200':
          description: Server health status returned
  /:token/accept:
    post:
      summary: Accept an invitation by token
      description: Accepts an invitation using the provided token. Requires authentication.
      operationId: acceptInvitation
      tags:
      - Invitations
      responses:
        '200':
          description: Invitation accepted successfully
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      parameters:
      - name: token
        in: path
        required: true
        schema:
          type: string
        description: Unique invitation token
      requestBody:
        required: false
        content:
          application/json:
            schema:
              type: object
              properties: {}
  /:token:
    get:
      summary: Handles GET requests to retrieve an invitation by its token.
      description: Retrieves an invitation using a unique token to identify it.
      operationId: getInvitationByToken
      tags:
      - Invitations
      responses:
        '200':
          description: Invitation retrieved successfully
        '400':
          description: Invalid token format
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      parameters:
      - name: token
        in: path
        required: true
        schema:
          type: string
        description: Unique invitation token
  /:notificationId/read:
    patch:
      summary: Marks a notification as read.
      description: Marks the specified notification as read for the authenticated
        user.
      operationId: markNotificationAsRead
      tags:
      - Notifications
      responses:
        '200':
          description: Notification marked as read successfully
        '400':
          description: Invalid notification ID or bad request
        '401':
          description: Unauthorized access
        '500':
          description: Internal server error
      parameters:
      - name: notificationId
        in: path
        required: true
        schema:
          type: integer
        description: Unique identifier of the notification
      requestBody:
        required: false
        content:
          application/json:
            schema:
              type: object
  /github/signup:
    post:
      summary: Create new GitHub account via OAuth
      description: Creates GitHub account via OAuth. Schema inferred from code.
      operationId: githubSignup
      tags:
      - OAuth
      responses:
        '200':
          description: Success
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required:
              - code
              properties:
                code:
                  type: string
                  description: OAuth authorization code from GitHub (inferred)
            example:
              code: example_code
  /github/token:
    post:
      summary: Retrieve GitHub access token via OAuth
      description: Exchanges GitHub authorization code for an access token to authenticate
        user login.
      operationId: githubTokenLogin
      tags:
      - OAuth
      responses:
        '200':
          description: Success, returns access token
        '400':
          description: Bad request, invalid or missing payload
        '401':
          description: Unauthorized, authentication failed
        '500':
          description: Internal server error
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
  /google/login:
    post:
      summary: Handles POST requests to log in using Google.
      description: Authenticates user via Google OAuth by validating an OAuth code
        payload.
      operationId: googleLogin
      tags:
      - Authentication
      responses:
        '200':
          description: Success
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required:
              - code
              properties:
                code:
                  type: string
                  description: OAuth code from Google
            example:
              code: example_oauth_code
  /google/signup:
    post:
      summary: Handles POST requests to create a new Google account.
      description: Creates a new user account using Google OAuth authorization code.
      operationId: googleSignup
      tags:
      - Authentication
      responses:
        '200':
          description: Account created successfully
        '400':
          description: Invalid OAuth code or request payload
        '401':
          description: Unauthorized or missing credentials
        '500':
          description: Internal server error during account creation
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required:
              - code
              properties:
                code:
                  type: string
                  description: OAuth authorization code from Google
            example:
              code: example_oauth_code
  /:projectId/members:
    post:
      summary: Adds a member to a project.
      description: Adds a member to the specified project.
      operationId: addProjectMember
      tags:
      - Projects
      responses:
        '200':
          description: Success
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      parameters:
      - name: projectId
        in: path
        required: true
        schema:
          type: string
        description: The unique identifier of the project.
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required:
              - userId
              properties:
                userId:
                  type: string
                  description: The ID of the user to add as a member.
            example:
              userId: user123
    get:
      summary: Lists project members.
      description: Retrieves a list of members associated with the specified project.
      operationId: listProjectMembers
      tags:
      - Projects
      responses:
        '200':
          description: Success
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      parameters:
      - name: projectId
        in: path
        required: true
        schema:
          type: string
        description: Project identifier.
  /:projectId/repos:
    post:
      summary: Adds a repository to a project.
      description: Adds a repository to the specified project. Requires authentication
        and payload validation.
      operationId: addProjectRepository
      tags:
      - projects
      responses:
        '201':
          description: Repository added successfully
        '400':
          description: Invalid request payload
        '401':
          description: Unauthorized
        '403':
          description: Forbidden
        '404':
          description: Project not found
        '500':
          description: Internal server error
      parameters:
      - name: projectId
        in: path
        required: true
        schema:
          type: string
        description: Project identifier
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required:
              - url
              properties:
                url:
                  type: string
                  description: Repository URL
                name:
                  type: string
                  description: Repository name
                description:
                  type: string
                  description: Repository description
            example:
              url: https://github.com/user/repo
              name: my-repo
    get:
      summary: Lists repositories for a project
      description: Returns a list of repositories belonging to the specified project.
      operationId: listProjectRepositories
      tags:
      - Projects
      responses:
        '200':
          description: List of repositories retrieved successfully
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      parameters:
      - name: projectId
        in: path
        required: true
        schema:
          type: string
        description: Unique project identifier
  /:projectId:
    delete:
      summary: Deletes a project
      description: Deletes a project by its ID. Requires authentication.
      operationId: deleteProject
      tags:
      - Projects
      responses:
        '200':
          description: Project deleted successfully
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      parameters:
      - name: projectId
        in: path
        required: true
        schema:
          type: string
        description: The ID of the project to delete
    get:
      summary: Get project by ID
      description: Retrieves project details using the provided project ID.
      operationId: getProjectById
      tags:
      - Projects
      responses:
        '200':
          description: Success
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      parameters:
      - name: projectId
        in: path
        required: true
        schema:
          type: string
        description: Project identifier
    patch:
      summary: Update a project by ID
      description: Handle PATCH requests to update project details for a given project
        ID.
      operationId: updateProjectById
      tags:
      - Projects
      responses:
        '200':
          description: Project updated successfully
        '400':
          description: Bad request
        '401':
          description: Unauthorized access
        '500':
          description: Internal server error
      parameters:
      - name: projectId
        in: path
        required: true
        schema:
          type: string
        description: Unique project identifier
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required:
              - unknown
              properties:
                unknown:
                  type: string
                  description: Field description
            example:
              unknown: example value
  /:projectId/repos/:repoId/documents/:documentId:
    get:
      summary: Gets a specific generated documentation document
      description: Retrieves a single documentation document by ID from the vector
        store for the specified project and repository.
      operationId: getGeneratedDocument
      tags:
      - Documents
      responses:
        '200':
          description: Successful response with document content and metadata
        '401':
          description: Unauthorized
        '404':
          description: Document not found
        '500':
          description: Internal server error
      parameters:
      - name: projectId
        in: path
        required: true
        schema:
          type: string
        description: Project identifier
      - name: repoId
        in: path
        required: true
        schema:
          type: string
        description: Repository identifier
      - name: documentId
        in: path
        required: true
        schema:
          type: string
        description: Document identifier
  /:projectId/repos/:repoId/config:
    get:
      summary: Gets the configuration of a repository.
      description: Retrieves the configuration details for a specific repository within
        a project.
      operationId: getRepositoryConfig
      tags:
      - Repositories
      responses:
        '200':
          description: Success
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      parameters:
      - name: projectId
        in: path
        required: true
        schema:
          type: string
        description: Project identifier
      - name: repoId
        in: path
        required: true
        schema:
          type: string
        description: Repository identifier
    put:
      summary: Updates the configuration of a repository.
      description: Updates the configuration settings for a specific repository within
        a project.
      operationId: updateRepositoryConfig
      tags:
      - Repository Configuration
      responses:
        '200':
          description: Configuration updated successfully
        '400':
          description: Invalid request payload
        '401':
          description: Unauthorized access
        '500':
          description: Internal server error
      parameters:
      - name: projectId
        in: path
        required: true
        schema:
          type: string
        description: Project identifier
      - name: repoId
        in: path
        required: true
        schema:
          type: string
        description: Repository identifier
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required:
              - config
              properties:
                config:
                  type: object
                  description: Repository configuration settings (schema based on
                    validation payload, see code context)
            example:
              config:
                key: value
  /:projectId/repos/:repoId:
    get:
      summary: Gets a specific repository for a project.
      description: Retrieves a specific repository within a project by its ID.
      operationId: getRepositoryForProject
      tags:
      - Repositories
      responses:
        '200':
          description: Success
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      parameters:
      - name: projectId
        in: path
        required: true
        schema:
          type: string
        description: Project identifier
      - name: repoId
        in: path
        required: true
        schema:
          type: string
        description: Repository identifier
    delete:
      summary: Deletes a repository from a project.
      description: Removes a repository associated with a project.
      operationId: deleteProjectRepository
      tags:
      - Projects
      responses:
        '200':
          description: Success
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      parameters:
      - name: projectId
        in: path
        required: true
        schema:
          type: string
        description: Project identifier
      - name: repoId
        in: path
        required: true
        schema:
          type: string
        description: Repository identifier
  /:projectId/repos/:repoId/documents:
    get:
      summary: Lists generated documentation documents for a repository.
      description: Retrieves a list of generated documentation documents for a specific
        repository, with optional filtering by document type and output format.
      operationId: listGeneratedDocuments
      tags:
      - Documents
      responses:
        '200':
          description: Success - list of generated documents
        '401':
          description: Unauthorized
        '429':
          description: Rate limit exceeded
        '500':
          description: Internal server error
      parameters:
      - name: projectId
        in: path
        required: true
        schema:
          type: string
        description: The project identifier
      - name: repoId
        in: path
        required: true
        schema:
          type: string
        description: The repository identifier
      - name: doc_type
        in: query
        required: false
        schema:
          type: string
        description: Filter by document type
      - name: output_format
        in: query
        required: false
        schema:
          type: string
        description: Filter by output format
      - name: limit
        in: query
        required: false
        schema:
          type: integer
          default: 100
        description: Maximum number of documents to return
  /:projectId/members/:userId:
    delete:
      summary: Deletes a member from a project.
      description: Removes a user from project membership.
      operationId: removeProjectMember
      tags:
      - Projects
      responses:
        '200':
          description: Success
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      parameters:
      - name: projectId
        in: path
        required: true
        schema:
          type: integer
        description: Project identifier
      - name: userId
        in: path
        required: true
        schema:
          type: integer
        description: User identifier
    patch:
      summary: Updates a member's role in a project.
      description: Updates the role of a member in the specified project.
      operationId: updateProjectMemberRole
      tags:
      - Projects
      responses:
        '200':
          description: Success
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      parameters:
      - name: projectId
        in: path
        required: true
        schema:
          type: string
        description: Project identifier
      - name: userId
        in: path
        required: true
        schema:
          type: string
        description: User identifier
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required:
              - role
              properties:
                role:
                  type: string
                  description: New role for the member
            example:
              role: admin
  /all:
    get:
      summary: Lists all repositories
      description: Returns a list of all repositories in the system. Requires authentication
        and is rate-limited.
      operationId: listAllRepositories
      tags:
      - Repositories
      responses:
        '200':
          description: Success
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
  /available:
    get:
      summary: Lists available repositories
      description: Retrieves a list of available repositories for the authenticated
        user.
      operationId: listAvailableRepositories
      tags:
      - Repositories
      responses:
        '200':
          description: Success
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
  /notifications/language-validation:
    post:
      summary: Handles language validation for notifications.
      description: Endpoint for language validation; schema based on limited context.
      operationId: postLanguageValidationNotification
      tags:
      - Notifications
      responses:
        '200':
          description: Success
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                language:
                  type: string
                  description: Language code for validation
            example:
              language: en
  /github/login:
    post:
      summary: Login using GitHub OAuth
      description: Handles GitHub OAuth login, validates code and manages account
        access.
      operationId: githubLogin
      tags:
      - Authentication
      responses:
        '200':
          description: Login successful
        '400':
          description: Invalid OAuth code or request
        '401':
          description: Authentication failed
        '500':
          description: Internal server error
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required:
              - code
              properties:
                code:
                  type: string
                  description: OAuth authorization code from GitHub
            example:
              code: github_oauth_code_example
  /google/token:
    post:
      summary: Retrieve Google login access token
      description: Handles POST requests to retrieve an access token for Google login.
        Request body schema is inferred.
      operationId: googleTokenLogin
      tags:
      - OAuth
      responses:
        '200':
          description: Success
        '400':
          description: Bad request
        '401':
          description: Unauthorized
        '500':
          description: Internal server error
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required:
              - code
              properties:
                code:
                  type: string
                  description: Google OAuth authorization code
            example:
              code: example_code
  /:repositoryId:
    get:
      summary: Retrieves a repository by its ID.
      description: Fetches and returns details for a specific repository identified
        by its unique ID.
      operationId: getRepositoryById
      tags:
      - repositories
      responses:
        '200':
          description: Successful retrieval of repository details.
        '401':
          description: User not authenticated. Requires valid authentication credentials.
        '404':
          description: Repository not found with the provided ID.
        '429':
          description: Rate limit exceeded for repository access.
        '500':
          description: Internal server error.
      parameters:
      - name: repositoryId
        in: path
        required: true
        schema:
          type: string
        description: The unique identifier of the repository to retrieve.
tags:
- name: Auth
- name: Authentication
- name: Documents
- name: Health
- name: Installations
- name: Invitations
- name: Notifications
- name: OAuth
- name: Projects
- name: Repositories
- name: Repository Configuration
- name: User
- name: installations
- name: projects
- name: repositories