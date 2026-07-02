# API Design & Integration Guide

Reference for the Platform-Backend's REST API, authentication mechanisms, and integration patterns.

The Platform-Backend provides a comprehensive service layer for the Audoclyphia platform, covering user authentication, project management, repository synchronization, notifications, and OAuth integrations. This guide details the API architecture, authentication flows, and integration patterns for developers building on or extending the platform.

## Overview

The Platform-Backend is an Express.js application that exposes a RESTful API for managing users, projects, repositories, and integrations with external services like GitHub and Google. The API is organized into route groups mounted under the `/api` prefix.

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

For a detailed breakdown of the system architecture, components, and data flow, see [System Architecture Overview](ARCHITECTURE.md).

The application entry point (`app/index.js`) initializes the Express server, connects to the database, starts WebSocket services, and begins RabbitMQ consumers for platform synchronization and backend queue processing. The server is configured in `app/server.js`, which sets up JSON body parsing (1 MB limit), CORS middleware, route mounting, and centralized error handling.

## API

The Platform-Backend API is organized into the following route groups:

| Route Group | Purpose |
|---|---|
| `/api/auth` | User authentication (signup, login, logout, profile, token refresh) |
| `/api/oauth` | OAuth authentication via GitHub and Google |
| `/api/projects` | Project CRUD, member management, and repository associations |
| `/api/repositories` | Repository retrieval and management |
| `/api/github` | GitHub installation management |
| `/api/internal` | Internal service communication (authenticated via service tokens) |
| `/api/invitations` | Project invitation management |
| `/api/notifications` | User notification management |
| `/api/health` | Health check endpoint |

All API endpoints are protected by rate limiting middleware. Authentication endpoints use `authRateLimiter`, OAuth endpoints use `oauthRateLimiter`, project endpoints use `projectRateLimiter`, and GitHub endpoints use `githubRateLimiter`.

### Authentication

The API uses JWT-based authentication with access and refresh tokens. After successful authentication, clients receive an access token and a refresh token. The access token should be included in the `Authorization` header as a Bearer token.

```http
Authorization: Bearer <access_token>
```

Token configuration is managed through environment variables:

| Variable | Description |
|---|---|
| `JWT_SECRET` | Base secret for JWT signing |
| `JWT_ACCESS_SECRET` | Access token secret (defaults to `JWT_SECRET`) |
| `JWT_REFRESH_SECRET` | Refresh token secret (defaults to `JWT_SECRET`) |
| `JWT_EXPIRES_IN` | Access token expiration (default: `7d`) |
| `JWT_REFRESH_EXPIRES_IN` | Refresh token expiration (default: `30d`) |

For the complete API reference including all endpoints, request/response schemas, and error codes, refer to the `api_documentation.yaml` file.

### Request Validation

Incoming requests are validated using the `validateRequest` middleware (`app/middleware/validateRequest.js`). Validation functions are defined in `app/utils/validators.js` and cover payload validation for authentication, project management, and repository operations.

### Error Handling

The API uses a centralized error handler (`app/middleware/errorHandler.js`) that catches unhandled errors and returns structured error responses. A `notFoundHandler` middleware returns a 404 response for unmatched routes.

## Authentication & Authorization

The Platform-Backend supports multiple authentication methods:

- **Email/password authentication** — signup, login, and token refresh via `/api/auth`
- **OAuth authentication** — GitHub and Google sign-in via `/api/oauth`
- **Internal service authentication** — service-to-service authentication with signature validation via `/api/internal`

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

### Authentication Flow

The authentication flow involves signup/login, token issuance, and token refresh. The system uses JWT access tokens for API authorization and refresh tokens for token renewal.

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

### OAuth Integration

OAuth authentication is available for GitHub and Google. The OAuth flow supports both signup and login, with token exchange endpoints for retrieving access tokens.

OAuth configuration is managed in `app/config/oauth.js` and requires the following environment variables:

| Variable | Description |
|---|---|
| `GITHUB_CLIENT_ID` | GitHub OAuth client ID |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth client secret |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |

### Internal Service Authentication

Internal routes (`/api/internal`) are protected by the `requireInternalService` middleware (`app/middleware/internalAuth.js`). This middleware validates service tokens and optionally verifies request signatures. Signature validation is controlled by the `INTERNAL_SERVICE_REQUIRE_SIGNATURE` environment variable.

## Project & Repository Management

The API provides comprehensive project and repository management capabilities, including CRUD operations for projects, member management, and repository associations.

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

### Project Management

Projects can be created, updated, deleted, and retrieved. Project members can be added, removed, and their roles updated. Project routes are mounted at `/api/projects`.

### Repository Management

Repositories are associated with projects and can be added, removed, and configured. Repository documentation can be retrieved and managed. Repository routes are mounted at `/api/repositories`.

## Integration Flows

The Platform-Backend integrates with external services and internal systems through message queues and webhooks. The following sequence diagrams illustrate key integration flows.

### Project Invitation Flow

Project invitations allow users to be invited to projects. The invitation flow involves creating invitations, retrieving them by token, and accepting them.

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

### Repository Synchronization

Repository synchronization is handled through RabbitMQ message queues. The platform sync consumer processes `PlatformSyncRequest` messages from the GitHub Integration Service, while the backend queue consumer handles `RepositoryStateUpdate` messages from the indexing pipeline.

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

### Notification Handling

The notification system manages user notifications, including marking them as read and retrieving notification lists.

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

## Additional Documentation

- [System Architecture Overview](ARCHITECTURE.md) — High-level understanding of the backend's structure, components, and data flow.
- [Development & Contribution Guidelines](CONTRIBUTING.md) — Setup, coding standards, testing, and contribution workflow.