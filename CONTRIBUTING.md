# Development & Contribution Guidelines

Guidelines for developing, testing, and contributing to the Audoclyphia Platform Backend.

The Platform-Backend is a Node.js service layer that powers project management, user authentication, repository synchronization, and notification handling for the Audoclyphia platform. It provides a comprehensive REST API with middleware for authentication, authorization, error handling, and request validation. Developers working on or extending this service should use this document as the primary reference for setup, testing, and contribution workflows.

## Development

### Prerequisites

- **Node.js** version 22 (as specified in the Dockerfile)
- **npm** package manager
- A running PostgreSQL database instance (configured via `app/config/database.js`)
- OAuth credentials for GitHub and Google (configured via `app/config/oauth.js`)
- RabbitMQ instance for message queue consumers (configured via `app/config/constants.js`)

### Setting Up the Development Environment

```bash
# Clone the repository
git clone https://github.com/Audoclyphia/Platform-Backend.git
cd Platform-Backend

# Install dependencies
npm install

# Configure environment variables
# Ensure app/config/database.js and app/config/oauth.js are configured
# with appropriate credentials for your development environment
```

### Project Structure

The application follows a modular structure under the `app/` directory:

| Directory | Purpose |
|---|---|
| `app/config/` | Configuration files for constants, database, and OAuth |
| `app/controllers/` | Request handlers for each feature area |
| `app/middleware/` | Auth, CORS, error handling, rate limiting, and request validation |
| `app/models/` | Data models for users, projects, repositories, tokens, and more |
| `app/routes/` | Route definitions mapping endpoints to controllers |
| `app/service/` | Business logic layer for each feature |
| `app/utils/` | Shared utilities (JWT, encryption, logging, validation, response formatting) |
| `app/consumers/` | Message queue consumers for backend and platform sync |

### Key Entry Points

- **`app/index.js`** — Application initialization, database connection, server startup, and consumer initialization.
- **`app/server.js`** — Express application setup with middleware and route mounting.
- **`app/routes/index.js`** — Central route registration that mounts all sub-routers.

### Available Scripts

The project includes the following npm scripts defined in `package.json`:

```bash
# Run the application in development mode (with nodemon)
npm run dev

# Run the application in production mode
npm start

# Run tests with Jest
npm test

# Compile Protocol Buffers (for documentation service)
npm run proto:compile
```

### Code Style and Linting

No linting or formatting configuration was detected in the repository context. When contributing, maintain consistent JavaScript style with the existing codebase:

- Use consistent indentation (the project uses JavaScript).
- Follow the existing naming conventions in controllers, services, and models.
- Use `asyncHandler` (from `app/utils/asyncHandler.js`) for wrapping asynchronous route handlers.
- Use `responseFormatter` (from `app/utils/responseFormatter.js`) for consistent API responses.

### Pre-commit Hooks

No pre-commit hooks were detected in the repository context.

### Architecture Diagrams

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

## Testing

The project includes Jest as a test framework (configured in `package.json` as a devDependency) with the following script:

```bash
# Run all tests
npm test
```

### Adding Tests

When adding tests, the recommended approach for this Node.js project is:

```bash
# Run all tests
npx jest

# Run a specific test file
npx jest tests/auth.test.js

# Run with coverage
npx jest --coverage
```

### Test Structure

When adding tests, follow this convention:

```
tests/
├── controllers/     # Unit tests for controllers
├── services/        # Unit tests for services
├── middleware/       # Unit tests for middleware
└── integration/     # Integration tests for route chains
```

### Writing New Tests

- Place test files adjacent to the code they test or in a dedicated `tests/` directory.
- Mock external dependencies (database, OAuth providers, message queues) in unit tests.
- Use `supertest` or equivalent for HTTP endpoint testing.
- Aim for coverage of critical paths: authentication flows, project CRUD, and repository synchronization.

## Contributing

Contributions to the Platform-Backend are accepted via pull requests. The following guidelines ensure consistency and quality.

### Workflow

1. **Fork** the repository and create a feature branch from `main`.
2. **Develop** the feature or fix, following the existing code structure and conventions.
3. **Test** changes locally (if test infrastructure exists) or verify manually against the API.
4. **Submit** a pull request with a clear description of the changes and their purpose.

### Branch Naming

Use descriptive branch names:

- `feature/add-webhook-endpoint`
- `fix/refresh-token-expiry`
- `refactor/repository-sync-logic`

### Commit Messages

Write clear, concise commit messages that describe the change:

- `feat: add project invitation acceptance endpoint`
- `fix: handle expired refresh tokens gracefully`
- `refactor: extract GitHub service into separate module`

### Code Style Guidelines

- **Controllers** should handle request/response formatting and delegate business logic to services.
- **Services** should contain the core business logic and interact with models and external APIs.
- **Middleware** should be reusable and focused on a single concern (auth, validation, error handling).
- **Models** should define the data schema and any static methods for database interaction.
- Use `app/utils/validators.js` for input validation.
- Use `app/utils/encryption.js` for sensitive data handling.
- Use `app/utils/jwt.js` for token generation and verification.

### Pull Request Guidelines

- Include a summary of changes and the motivation behind them.
- Reference any related issues or discussions.
- Ensure the application starts and functions correctly with the proposed changes.
- Keep pull requests focused — one feature or fix per PR.

### Reporting Issues

Report issues through the project's issue tracker. Include:

- A clear description of the problem.
- Steps to reproduce the issue.
- Expected vs. actual behavior.
- Relevant logs or error messages (without exposing sensitive data).

### Architecture Notes

The application uses middleware for cross-cutting concerns:

- **`app/middleware/auth.js`** — User authentication via tokens.
- **`app/middleware/internalAuth.js`** — Internal service authentication.
- **`app/middleware/cors.js`** — Cross-origin resource sharing configuration.
- **`app/middleware/errorHandler.js`** — Global error handling and 404 responses.
- **`app/middleware/rateLimiter.js`** — Request rate limiting.
- **`app/middleware/validateRequest.js`** — Request validation.
- **`app/middleware/languageValidationMiddleware.js`** — Language validation for notifications.

The `app/consumers/` directory contains message queue consumers (`backendQueueConsumer.js`, `platformSyncConsumer.js`) that handle asynchronous processing for backend tasks and platform synchronization.