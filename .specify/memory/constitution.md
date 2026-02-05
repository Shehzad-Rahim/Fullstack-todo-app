<!--
SYNC IMPACT REPORT
==================
Version change: 0.0.0 → 1.0.0 (MAJOR - initial ratification)
Modified principles: N/A (initial creation)
Added sections:
  - 5 Core Non-Negotiable Principles (User Isolation, Stateless Auth, Single Source of Truth, API Stability, Spec-First)
  - Technology Standards (Hard Constraints)
  - Architecture Constraints
  - Security Requirements
  - Data Integrity Rules
  - Quality Standards
  - Explicit Non-Goals
  - Success Criteria
  - Constitution Stability Rule
  - Governance
Removed sections: N/A (initial creation)
Templates requiring updates:
  ✅ plan-template.md - Constitution Check section aligns with principles
  ✅ spec-template.md - Requirements/Success Criteria sections align
  ✅ tasks-template.md - Phase structure supports user story isolation
Follow-up TODOs: None
-->

# Fullstack Todo Application Constitution

## Core Principles

### I. User Isolation

A user MUST only access their own tasks. Task ownership MUST be enforced on every request, without exception.

**Rationale**: Multi-tenant data isolation is a fundamental security requirement. Leaking tasks between users would constitute a critical security vulnerability.

**Enforcement**:
- Every database query MUST be scoped by authenticated user ID
- Cross-user access attempts MUST return 403 Forbidden
- No API endpoint may return data belonging to another user

### II. Stateless Authentication

The backend MUST NOT maintain user sessions. Authentication MUST rely exclusively on JWT verification.

**Rationale**: Stateless design enables horizontal scaling, simplifies deployment, and eliminates session storage dependencies.

**Enforcement**:
- No server-side session storage
- All authentication state derived from JWT tokens
- Token validation performed on every request

### III. Single Source of Truth for Identity

User identity MUST be derived only from the verified JWT payload. URL path parameters MUST be validated against JWT claims.

**Rationale**: Prevents identity spoofing attacks where a user might manipulate URL parameters to access another user's resources.

**Enforcement**:
- Backend MUST reject requests where route user ID does not match JWT user ID
- No secondary identity sources (cookies, headers, query params) may override JWT claims

### IV. API Contract Stability

Defined REST endpoints MUST NOT change across specs. Authentication MUST NOT alter endpoint shapes.

**Rationale**: API stability enables independent frontend/backend development and prevents integration breakage.

**Enforcement**:
- Endpoint paths, methods, request/response shapes are immutable once defined in spec
- Adding authentication adds headers, not body parameters
- Breaking changes require new version (v2) endpoints

### V. Spec-First Development

No implementation work MUST occur without an approved spec. Specs MUST be sufficient for independent AI agents to generate correct code.

**Rationale**: Specifications serve as the authoritative contract between design and implementation. Insufficient specs lead to ambiguous implementations and rework.

**Enforcement**:
- Implementation PRs MUST reference approved spec document
- Specs MUST include testable acceptance criteria
- Unclear requirements MUST be resolved before implementation begins

## Technology Standards (Hard Constraints)

### Frontend
| Constraint | Value |
|------------|-------|
| Framework | Next.js 16+ (App Router) |
| Language | TypeScript (strict mode) |
| Authentication | Better Auth |
| Database Access | PROHIBITED - frontend MUST NOT access database |
| Backend Logic | PROHIBITED - frontend MUST NOT contain business logic |

### Backend
| Constraint | Value |
|------------|-------|
| Framework | Python FastAPI |
| ORM | SQLModel |
| Database | Neon Serverless PostgreSQL |
| Architecture | Stateless REST API |

### Authentication
| Constraint | Value |
|------------|-------|
| Provider | Better Auth |
| Token Format | JWT |
| Shared Secret | Environment variable `BETTER_AUTH_SECRET` |

## Architecture Constraints

1. **Service Separation**: Frontend and backend are separate services
2. **Communication Protocol**: Communication occurs only via HTTP REST
3. **Unidirectional Calls**: Backend MUST NOT call frontend
4. **Data Access**: Frontend MUST NOT access database directly
5. **Secret Management**: Secrets MUST be injected via environment variables only

## Security Requirements

| Requirement | Implementation |
|-------------|----------------|
| Authentication | Every API endpoint requires a valid JWT |
| Missing Token | Requests without JWT return 401 Unauthorized |
| Cross-User Access | Attempts return 403 Forbidden |
| Token Expiration | JWT expiration MUST be enforced |
| Secret Storage | No hardcoded secrets in source code |

## Data Integrity Rules

1. **Task Ownership**: Every task record MUST be associated with exactly one user
2. **Query Scoping**: All database queries MUST be scoped by authenticated user ID
3. **ID Validation**: Backend MUST reject mismatched user IDs between token and route

## Quality Standards

### Code Quality
- Clear separation of concerns between layers
- Predictable, consistent error handling
- No unused endpoints, functions, or dead code
- Type safety enforced (TypeScript strict, Python type hints)

### Spec Quality
- Requirements MUST be testable
- In-scope and out-of-scope MUST be explicit
- Acceptance criteria MUST be verifiable
- Edge cases MUST be documented

## Explicit Non-Goals

The following features are explicitly OUT OF SCOPE for this project:

| Non-Goal | Rationale |
|----------|-----------|
| Role-based access control | Single-user task isolation sufficient |
| Collaborative/shared tasks | Violates user isolation principle |
| Real-time updates | Not required for MVP; adds complexity |
| Offline-first support | Server-authoritative model simpler |
| Background jobs/queues | Stateless architecture; no async processing |

## Success Criteria (Project-Level)

The project is considered successful when ALL of the following are true:

- [ ] All task operations are user-isolated (verified by integration tests)
- [ ] Authentication works across frontend and backend independently
- [ ] Backend remains stateless (no session storage)
- [ ] API behavior matches specs exactly (contract tests pass)
- [ ] Specs can drive code generation without clarification

## Constitution Stability Rule

This constitution MUST NOT change unless explicitly renegotiated with documented justification.

All `/sp.specify`, `/sp.plan`, and `/sp.tasks` documents MUST conform to this constitution. Any deviation requires amendment via the governance process below.

## Governance

### Amendment Process
1. Proposed changes MUST be documented with rationale
2. Impact analysis MUST identify affected specs and implementations
3. Approval requires explicit user consent
4. Migration plan required for breaking changes

### Compliance
- All PRs MUST verify compliance with constitution principles
- Code reviews MUST check for principle violations
- Complexity beyond constitution limits MUST be justified in Complexity Tracking table

### Versioning Policy
- MAJOR: Backward-incompatible principle changes or removals
- MINOR: New principles or sections added
- PATCH: Clarifications, wording fixes, non-semantic refinements

**Version**: 1.0.0 | **Ratified**: 2026-02-05 | **Last Amended**: 2026-02-05
