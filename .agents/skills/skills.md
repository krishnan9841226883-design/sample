# 🚀 Antigravity: Team Collaboration & Coordination Platform
**Skill Requirements & Evaluation Blueprint**

## 📖 Overview
**Antigravity** is a next-generation team collaboration platform designed to eliminate friction in team coordination. By simplifying workflows and maximizing task visibility, Antigravity enables teams to communicate seamlessly in real-time. 

This document outlines the strict skill standards and architectural decisions required for developers to achieve a **100/100 score** across all core evaluation criteria.

---

## 🏆 Evaluation Criteria & Scoring Strategy

### 1. Code Quality (Target: 100/100)
To achieve maximum points, the codebase must be highly maintainable, strongly typed, and self-documenting.
*   **Strict Typing:** Master **TypeScript** across the entire stack (Frontend and Backend) with `strict: true` in the `tsconfig.json`.
*   **Linting & Formatting:** Enforce ESLint and Prettier rules via Git Pre-commit hooks (using Husky and lint-staged) to ensure zero linting errors enter the main branch.
*   **Architecture Pattern:** Implement a modular, feature-based directory structure. Adhere strictly to **SOLID principles** and Domain-Driven Design (DDD).
*   **Documentation:** 
    *   Generate API documentation automatically using **Swagger/OpenAPI**.
    *   Use **JSDoc** for all core utility functions and complex logic.
*   **Code Review:** Mandate PR reviews with a minimum of 1 approval and passing status checks before merging.

### 2. Security (Target: 100/100)
Security must be implemented at every layer, adhering to OWASP Top 10 standards.
*   **Authentication & Authorization:** 
    *   Implement secure, stateless authentication using **JSON Web Tokens (JWT)** with short expiration times and HTTP-only, secure refresh tokens.
    *   Implement **Role-Based Access Control (RBAC)** (e.g., Admin, Manager, Contributor, Viewer) verified at the middleware level.
*   **Data Protection:** 
    *   Encrypt data at rest using AES-256 (via database encryption).
    *   Encrypt data in transit using TLS 1.3 (HTTPS).
*   **Vulnerability Prevention:**
    *   **SQL/NoSQL Injection:** Use ORMs/ODMs (like Prisma or Mongoose) with parameterized queries.
    *   **XSS & CSRF:** Sanitize all user inputs (e.g., DOMPurify) and implement strict CORS policies and Anti-CSRF tokens.
    *   **Rate Limiting:** Implement rate limiting on API endpoints to prevent DDoS and Brute Force attacks.

### 3. Efficiency (Target: 100/100)
The platform must be highly responsive, optimized for low latency, and capable of scaling horizontally.
*   **Real-time Communication:** Use **WebSockets** (e.g., Socket.io) for live chat, task updates, and presence indicators, avoiding inefficient HTTP polling.
*   **Caching Strategy:** Implement **Redis** to cache frequently accessed data (like user profiles or high-level dashboard metrics) to reduce database load.
*   **Database Optimization:** Apply proper indexing on all frequently queried fields (e.g., `userId`, `teamId`, `status`).
*   **Frontend Performance:** 
    *   Implement **Lazy Loading** for React/Angular components.
    *   Serve static assets and uploaded files via a **CDN**.
    *   Keep the First Contentful Paint (FCP) under 1.5 seconds.

### 4. Testing (Target: 100/100)
Proof of reliability requires a rigorous, automated testing strategy.
*   **Code Coverage Requirement:** Minimum **95% coverage** for statements, branches, and functions.
*   **Unit Tests:** Test all isolated utilities, pure functions, and UI components using **Jest** and React Testing Library.
*   **Integration Tests:** Test database interactions and API routes using **Supertest** or similar tools.
*   **End-to-End (E2E) Tests:** Simulate real user flows (login, creating a task, leaving a comment) using **Cypress** or **Playwright**.
*   **CI/CD Pipeline:** Configure GitHub Actions to run the full test suite on every Push and Pull Request. PRs cannot be merged if tests fail or coverage drops.

### 5. Accessibility (Target: 100/100)
The platform must be usable by everyone, strictly adhering to **WCAG 2.1 AA/AAA** standards.
*   **Semantic HTML:** Use native HTML5 elements (`<nav>`, `<main>`, `<article>`, `<button>`) appropriately rather than generic `<div>` tags.
*   **Keyboard Navigation:** Ensure 100% of the application is navigable via the `Tab` key, with clear visible focus rings on all interactive elements.
*   **Screen Reader Support:** Liberally use **ARIA attributes** (roles, labels, live regions) for dynamic content (like real-time chat messages or task status changes).
*   **Visual Design:** 
    *   Ensure a minimum color contrast ratio of 4.5:1 for standard text.
    *   Support Dark Mode and respect the user's `prefers-reduced-motion` OS settings.
*   **Automated a11y Testing:** Integrate `axe-core` into your CI/CD pipeline to automatically catch accessibility violations.

### 6. Google Services Integration (Target: 100/100)
To maximize points here, leverage Google Cloud Platform (GCP) and Google APIs natively within the platform workflows.
*   **Authentication:** Implement **Google OAuth 2.0** for seamless one-click sign-in ("Sign in with Google").
*   **Infrastructure & Hosting:**
    *   Deploy frontend via **Firebase Hosting** for global CDN delivery.
    *   Deploy backend APIs to **Google Cloud Run** for serverless auto-scaling.
*   **Real-time Data:** Use **Firebase Cloud Messaging (FCM)** for push notifications and **Firestore** for real-time document collaboration.
*   **Productivity Integrations:**
    *   **Google Calendar API:** Automatically sync task deadlines to user calendars.
    *   **Google Drive API:** Allow users to attach files directly from their Drive to Antigravity tasks.
    *   **Google Meet API:** Generate video call links dynamically inside chat channels.
*   **Monitoring:** Use **Google Cloud Operations Suite (formerly Stackdriver)** for application logging, error tracking, and performance monitoring.