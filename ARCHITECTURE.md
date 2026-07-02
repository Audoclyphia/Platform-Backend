# System Architecture Overview

The Audoclyphia Platform Backend — a service layer for project management, authentication, repository synchronization, and notifications.

The Platform-Backend is a Node.js/Express application that serves as the central service layer for the Audoclyphia platform. It handles user authentication (including OAuth via GitHub and Google), project and repository management, invitation workflows, notifications, and real-time communication via WebSockets. The system integrates with external services through RabbitMQ message queues and the GitHub API, providing a robust foundation for collaborative documentation workflows.

---

## Architecture

The Platform-Backend follows a layered architecture with clear separation of concerns: routing, middleware, controllers, services, and data models. An Express HTTP server exposes RESTful API endpoints under the `/api` prefix, while RabbitMQ consumers handle asynchronous inter-service communication. WebSocket support enables real-time updates to connected clients.

### Core Architectural Layers

| Layer | Responsibility | Key Files |
|---|---|---|
| **Entry Point** | Server bootstrap, database connection, consumer initialization | `app/index.js` |
| **HTTP Server** | Express app setup, middleware chain, route mounting | `app/server.js` |
| **Routes** | URL-to-handler mapping, rate limiting, request validation | `app/routes/*.js` |
| **Middleware** | Authentication, CORS, error handling, request validation | `app/middleware/*.js` |
| **Controllers** | Request/response orchestration, business logic delegation | `app/controllers/*.js` |
| **Services** | Core business logic, external API interaction, message queuing | `app/service/*.js` |
| **Models** | Database interaction, data access patterns | `app/models/*.js` |
| **Consumers** | Asynchronous message processing from RabbitMQ queues | `app/consumers/*.js` |
| **Config** | Environment variables, constants, database connection, OAuth settings | `app/config/*.js` |
| **Utilities** | JWT handling, encryption, logging, response formatting, validation | `app/utils/*.js` |

### Request Flow

```
Client Request
      │
      ▼
┌──────────────┐
│  Express App │  (app/server.js)
│  - JSON body │
│  - CORS      │
│  - /api mount│
└──────┬───────┘
       │
       ▼
┌──────────────┐
│   Routes     │  (app/routes/index.js)
│  /oauth      │
│  /auth       │
│  /projects   │
│  /repos      │
│  /github     │
│  /internal   │
│  /invitations│
│  /notifications│
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  Middleware   │  Rate limiting, validation, auth
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ Controllers  │  (app/controllers/*.js)
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  Services    │  (app/service/*.js)
└──────┬───────┘
       │
       ▼
┌──────────────┐
│   Models     │  (app/models/*.js)
│  PostgreSQL  │
└──────────────┘
```

### Asynchronous Processing

The system uses RabbitMQ for inter-service communication. Two consumers run alongside the HTTP server:

- **Platform Sync Consumer** (`app/consumers/platformSyncConsumer.js`) — processes `PlatformSyncRequest` messages from the GitHub Integration Service.
- **Backend Queue Consumer** (`app/consumers/backendQueueConsumer.js`) — processes `RepositoryStateUpdate` messages from the indexing pipeline, tracking repository state transitions (`pending → indexing → generating → indexed`).

Both consumers are started during server initialization and are non-fatal if they fail to connect.

### WebSocket Layer

The `webSocketService` (`app/service/webSocketService.js`) is initialized on the HTTP server and manages real-time client connections, including ping/pong keepalive and OAuth-related events.

### System Architecture Diagrams

The following diagrams illustrate the system's structure, class relationships, and key interaction sequences.

#### System Architecture Overview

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

#### Authentication & Authorization Classes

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

#### Project & Repository Management Classes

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

#### User Authentication Sequence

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

#### Project Invitation Sequence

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

#### Repository Synchronization Sequence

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

#### Notification Handling Sequence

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

### Key Design Decisions

- **Express 5**: The application uses Express v5.2.1 with `express-async-handler` for streamlined async error handling.
- **JWT-based Authentication**: Access and refresh tokens are managed via `jsonwebtoken`, with separate secrets for access and refresh tokens configured through environment variables.
- **Rate Limiting**: Per-route rate limiters (`authRateLimiter`, `oauthRateLimiter`, `projectRateLimiter`, `githubRateLimiter`) are applied at the route level to prevent abuse.
- **Internal Service Authentication**: A dedicated `internalAuth` middleware (`app/middleware/internalAuth.js`) secures internal service-to-service communication, with optional signature validation and TTL-based replay protection.
- **Message Queue Integration**: RabbitMQ (via `amqplib`) provides decoupled communication with the GitHub Integration Service and the indexing pipeline. The `RabbitMQService` class in `app/service/mqService.js` manages connection, publishing, and consuming.
- **Protocol Buffers**: The project includes protobuf support (`protobufjs`, `google-protobuf`) for structured message serialization, particularly for documentation service communication.
- **Dockerized Deployment**: A multi-stage Dockerfile builds a production image based on `node:22-alpine`, with a health check endpoint at `/api/health`.

### Technology Stack

| Component | Technology |
|---|---|
| Runtime | Node.js 22 (Alpine) |
| Framework | Express 5 |
| Database | PostgreSQL (`pg`, `postgres`) |
| Message Queue | RabbitMQ (`amqplib`) |
| Authentication | JWT (`jsonwebtoken`), bcrypt (`bcryptjs`) |
| WebSocket | `ws` |
| Logging | Pino |
| Email | Nodemailer |
| Serialization | Protocol Buffers (`protobufjs`, `google-protobuf`) |
| UUID Generation | `uuid` |
| Environment | `dotenv` |

---

## Project Structure

```
Platform-Backend/
├── Dockerfile                        # Multi-stage Docker build for production
├── package.json                      # Dependencies and scripts (npm)
├── app/
│   ├── index.js                      # Entry point: server bootstrap, DB connect, consumer start
│   ├── server.js                     # Express app setup, middleware chain, route mounting
│   ├── config/
│   │   ├── constants.js              # Environment variables, JWT secrets, MQ queue names, URL configs
│   │   ├── database.js               # PostgreSQL connection management
│   │   └── oauth.js                  # OAuth callback URLs, JWT secrets, env validation
│   ├── consumers/
│   │   ├── backendQueueConsumer.js   # RabbitMQ consumer for repository state updates
│   │   └── platformSyncConsumer.js   # RabbitMQ consumer for platform sync requests
│   ├── controllers/
│   │   ├── authController.js         # Authentication (signup, login, logout, profile, refresh)
│   │   ├── chatbotController.js      # Chatbot interaction handling
│   │   ├── documentationController.js# Documentation config and generated document management
│   │   ├── githubController.js       # GitHub integration (installations, API interaction)
│   │   ├── internalNotificationController.js # Internal notification handling
│   │   ├── invitationController.js   # Project invitation CRUD
│   │   ├── notificationController.js # User notification management
│   │   ├── oauthController.js        # OAuth login/signup/token exchange
│   │   ├── projectController.js      # Project CRUD, member management, repo management
│   │   ├── repositoryController.js   # Repository CRUD and synchronization
│   │   └── userController.js         # User profile management
│   ├── middleware/
│   │   ├── auth.js                   # JWT authentication middleware
│   │   ├── cors.js                   # CORS configuration
│   │   ├── errorHandler.js           # Global error handler and 404 handler
│   │   ├── internalAuth.js           # Internal service authentication (signature validation)
│   │   ├── languageValidationMiddleware.js # Language validation for notifications
│   │   ├── rateLimiter.js            # Rate limiting middleware
│   │   └── validateRequest.js        # Request payload validation middleware
│   ├── models/
│   │   ├── DocumentationConfig.js    # Documentation configuration records
│   │   ├── GeneratedDocument.js      # Generated documentation documents
│   │   ├── GitHubInstallation.js     # GitHub installation records
│   │   ├── Notifications.js          # Notification model
│   │   ├── OAuthProvider.js          # OAuth provider tokens and info
│   │   ├── Project.js                # Project data model
│   │   ├── ProjectInvitation.js      # Project invitation tokens
│   │   ├── ProjectMember.js          # Project membership (add, find, list, update, remove)
│   │   ├── RefreshToken.js           # Refresh token storage and revocation
│   │   ├── Repository.js             # Repository data model (per installation)
│   │   └── User.js                   # User data model
│   ├── routes/
│   │   ├── index.js                  # Main router: mounts all sub-routers under /api
│   │   ├── auth.routes.js            # Auth routes: /signup, /register, /login, /signin, /refresh, /logout, /me
│   │   ├── chatbot.routes.js         # Chatbot routes
│   │   ├── github.routes.js          # GitHub routes: /installations (GET, POST)
│   │   ├── internal.routes.js        # Internal routes: /notifications/language-validation
│   │   ├── invitation.routes.js      # Invitation routes: /:token, /:token/accept
│   │   ├── notification.routes.js    # Notification routes: /:notificationId/read
│   │   ├── oauth.routes.js           # OAuth routes: /github/login, /google/login, token exchange
│   │   ├── project.routes.js         # Project routes: CRUD, members, repos, config, documents
│   │   ├── repository.routes.js      # Repository routes: /:repositoryId, /all
│   │   └── user.routes.js            # User routes
│   ├── service/
│   │   ├── authService.js            # Authentication business logic
│   │   ├── chatbotService.js         # Chatbot service logic
│   │   ├── documentationService.js   # Documentation service logic
│   │   ├── emailService.js           # Email sending (Nodemailer)
│   │   ├── githubService.js          # GitHub API interaction, installation retrieval
│   │   ├── mqService.js              # RabbitMQService class (connect, publish, consume)
│   │   ├── oauthService.js           # OAuth provider logic
│   │   ├── projectService.js         # Project business logic
│   │   ├── repositoryService.js      # Repository business logic and state management
│   │   ├── webSocketService.js       # WebSocket connection management
│   │   └── webhookService.js         # Webhook handling
│   └── utils/
│       ├── asyncHandler.js           # Async error wrapper
│       ├── encryption.js             # Password hashing and verification
│       ├── jwt.js                    # JWT generation and verification
│       ├── logger.js                 # Pino logger setup
│       ├── responseFormatter.js      # Standardized API response formatting
│       └── validators.js             # Input validation functions
```

### Key Directories

- **`app/config/`** — Centralizes all environment-dependent configuration, including database connection strings, JWT secrets, RabbitMQ URLs, and OAuth credentials. Required environment variables are defined in `constants.js` and validated at startup via `oauth.js`.

- **`app/routes/`** — Each file defines a sub-router mounted on the main Express router. The main router (`index.js`) mounts all sub-routers under `/api` and exposes a `/health` endpoint. Route-level middleware (rate limiting, validation, authentication) is applied per-route.

- **`app/controllers/`** — Orchestrate request handling by delegating to services and formatting responses. Controllers do not contain business logic directly; they bridge routes and services.

- **`app/service/`** — Contain the core business logic. Services interact with models for data access and with external APIs (GitHub, email, RabbitMQ). The `mqService.js` defines the `RabbitMQService` class for message queue operations.

- **`app/models/`** — Define data access patterns for PostgreSQL. Each model corresponds to a database table and provides CRUD operations.

- **`app/middleware/`** — Cross-cutting concerns: authentication (`auth.js`, `internalAuth.js`), CORS (`cors.js`), error handling (`errorHandler.js`), rate limiting (`rateLimiter.js`), and request validation (`validateRequest.js`).

- **`app/consumers/`** — Run as background processes alongside the HTTP server, consuming messages from RabbitMQ queues for asynchronous inter-service communication.

- **`app/utils/`** — Shared utilities for JWT operations, encryption, logging, response formatting, and input validation.